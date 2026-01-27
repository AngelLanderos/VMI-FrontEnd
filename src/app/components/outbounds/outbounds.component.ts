import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { catchError, forkJoin, of } from 'rxjs';
import * as XLSX from 'xlsx';

import { OutboundService } from '../../services/Outbound.service';
import { CustomerService } from '../../services/Customer.service';

import { CustomerResponse, GeneralOutbound } from '../../interface/Interfaces';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-outbounds',
  standalone: true,
  imports: [DatePipe, RouterLink],
  templateUrl: './outbounds.html',
})
export class Outbounds {

  private router = inject(Router);
  private outboundService = inject(OutboundService);
  private customerService = inject(CustomerService);

  allGeneralOutbounds = signal<GeneralOutbound[]>([]);
  userCustomers = signal<string[]>([]);
  allCustomers = signal<CustomerResponse[]>([]);
  selectCustomer = signal<string>('')
  isVantecUser = computed(() => this.userCustomers().includes('VANTEC'));
  isLoading = signal<boolean>(false);

  filteredOutbounds = computed(() => {
  const outbounds = this.allGeneralOutbounds();
  const customer = this.selectCustomer();

    if(!outbounds){
      return []
    }

  return outbounds.filter(outbound =>
    !customer || outbound._id.Customer === customer
  );
});

  ngOnInit() {
    //TODO Obtener token de acceso a API
    this.loadData();
  }

  private loadData() {

  const storedCustomers = localStorage.getItem('customer');
  const customers = storedCustomers ? JSON.parse(storedCustomers) : [];
  this.userCustomers.set(customers);

  this.isLoading.set(true);

  const VMIToken = localStorage.getItem('VMIToken') ?? '';

  const outbounds$ = customers.length
    ? this.outboundService
        .getOutbounds(customers, VMIToken)
        .pipe(catchError(() => of([])))
    : of([]);

  const customers$ = this.customerService
    .getCustomers()
    .pipe(catchError(() => of([])));

  forkJoin({
    outbounds: outbounds$,
    customers: customers$,
  }).subscribe({
    next: ({ outbounds, customers }) => {
      this.isLoading.set(false);

      this.allGeneralOutbounds.set(outbounds.data as GeneralOutbound[]);
      this.allCustomers.set(customers as CustomerResponse[]);
    },
    error: err => {
        this.isLoading.set(false);

        console.error('Error loading data', err)
      },
  });
};

  showOutboundList(outboundFolio: string, customer: string, isPartNumber: boolean) {
    this.router.navigate(['/dashboard/outboundList', outboundFolio, customer,isPartNumber]);
  };

   exportData() {
      // const outbounds = this.allGeneralOutbounds() ?? [];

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

          this.outboundService.getOutboundsWithDetail(customers,VMIToken,false).subscribe({
            next: (res) => {
                  const result = res.data;
                  console.log(result);

                  const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(result);

                  const workbook: XLSX.WorkBook = XLSX.utils.book_new();

                  XLSX.utils.book_append_sheet(workbook, worksheet, 'Outbounds');

                  XLSX.writeFile(
                    workbook,
                    `Outbounds_${new Date().toISOString().slice(0, 10)}.xlsx`
                  );
            },
            error: (error) => {
              console.log(error);
            }
          })

        }
      });
    }

}
