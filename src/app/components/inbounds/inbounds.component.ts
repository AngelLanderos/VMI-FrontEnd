import { Component, computed, inject, signal } from '@angular/core';
import { InboundService } from '../../services/Inbound.service';
import { CustomerResponse, GeneralInbound } from '../../interface/Interfaces';
import { DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CustomerService } from '../../services/Customer.service';
import { catchError, forkJoin, of } from 'rxjs';
import * as XLSX from 'xlsx';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-inbounds',
  imports: [DatePipe, RouterLink],
  templateUrl: './inbounds.html',
})
export class Inbounds {
  private router = inject(Router);
  private inboundService = inject(InboundService);
  private customerService = inject(CustomerService);

  allGeneralInbounds = signal<GeneralInbound[]>([]);
  userCustomers = signal<string[]>([]);
  allCustomers = signal<CustomerResponse[]>([]);
  selectCustomer = signal<string>('');
  isPartNumberView = signal<boolean>(false);
  isLoading = signal<boolean>(false);

  isVantecUser = computed(() => this.userCustomers().includes('VANTEC'));

  filteredInbounds = computed(() => {
  const inbounds = this.allGeneralInbounds();
  const customer = this.selectCustomer();

    if(!inbounds){
      return []
    }

  return inbounds.filter(inbound =>
    !customer || inbound._id.Customer === customer
  );
});


 ngOnInit() {
  this.loadData();
}

private loadData() {
  const storedCustomers = localStorage.getItem('customer');
  const VMIToken = localStorage.getItem('VMIToken') ?? '';

  const customers = storedCustomers ? JSON.parse(storedCustomers) : [];
  this.userCustomers.set(customers);

  this.isLoading.set(true);

  const inbounds$ = customers.length
    ? this.inboundService
    .getGeneralInbounds(customers, VMIToken)
    .pipe(
      catchError(() => of([])))
    : of([]);

  const customers$ = this.customerService
    .getCustomers()
    .pipe(catchError(() => of([])));

  forkJoin({
    inbounds: inbounds$,
    customers: customers$,
  }).subscribe({
    next: ({ inbounds, customers }) => {

      this.isLoading.set(false);
      this.allGeneralInbounds.set(inbounds.data);

      this.allCustomers.set(customers);
    },
    error: (error) => {
      this.isLoading.set(false);
      console.error('Error loading data', error);
    },
  });
}

  showInboundList(inboundFolio: string, customer: string, isPartNumber:boolean) {
    this.router.navigate(['/dashboard/inboundList', inboundFolio,customer,isPartNumber]);
  };

   exportData() {

      // const inbounds = this.allGeneralInbounds() ?? [];

      Swal.fire({
        title: 'Confirmation',
        icon: 'question',
        text: 'Download information',
        showConfirmButton: true,
        showCancelButton: true,
        cancelButtonColor: '#a42a2a',
        confirmButtonColor: '#166534',
        confirmButtonText: 'Confirm',
      }).then((res) => {
        if (res.isConfirmed) {

          const VMIToken = localStorage.getItem('VMIToken') ?? '';
          const customers = this.userCustomers();

          this.inboundService.getInboundsWithDetail(customers,VMIToken,false).subscribe({
            next: (res) => {

                const result = res.data;

                const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(result);

                const workbook: XLSX.WorkBook = XLSX.utils.book_new();

                XLSX.utils.book_append_sheet(workbook, worksheet, 'Inbounds');

                XLSX.writeFile(
                  workbook,
                  `Inbounds_${new Date().toISOString().slice(0, 10)}.xlsx`
                );

            },
            error: (error) => {
              console.log(error);
            }
          });



        }
      });
    }
}
