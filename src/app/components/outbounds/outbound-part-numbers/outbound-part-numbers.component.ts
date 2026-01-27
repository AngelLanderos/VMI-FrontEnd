import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { catchError, forkJoin, of } from 'rxjs';
import * as XLSX from 'xlsx';

import { OutboundService } from '../../../services/Outbound.service';
import { CustomerService } from '../../../services/Customer.service';

import { CustomerResponse, GeneralOutbound, MovementPartNumber } from '../../../interface/Interfaces';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-outbound-part-numbers',
  imports: [RouterLink],
  templateUrl: './outbound-part-numbers.component.html',
})
export class OutboundPartNumbersComponent {
  private router = inject(Router);
  private outboundService = inject(OutboundService);
  private customerService = inject(CustomerService);

  allGeneralOutbounds = signal<MovementPartNumber[]>([]);
  userCustomers = signal<string[]>([]);
  allCustomers = signal<CustomerResponse[]>([]);
  selectCustomer = signal<string>('')
  isVantecUser = computed(() => this.userCustomers().includes('VANTEC'));
  filterText = signal<string>('');
  isLoading = signal<boolean>(false);

  filteredOutbounds = computed(() => {
  const outbounds = this.allGeneralOutbounds();
  const customer = this.selectCustomer();
  const text = this.filterText().toLowerCase();

    if(!outbounds){
      return []
    }

  return outbounds.filter(outbound =>{

    const matchCustomer = !customer || outbound._id.Customer === customer;

      const matchText = !text || outbound._id.PartNumber.toLowerCase().includes(text);

      return matchCustomer && matchText;
  });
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
        .getOutboundsPartNumber(customers, VMIToken)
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

      this.allGeneralOutbounds.set(outbounds.data);
      this.allCustomers.set(customers as CustomerResponse[]);
    },
    error: err => {
      this.isLoading.set(false);

      console.error('Error loading data', err)
    },
  });
};

  showOutboundList(outboundFolio: string, customer: string) {
    this.router.navigate(['/dashboard/outboundList', outboundFolio, customer]);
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

          this.outboundService.getOutboundsWithDetail(customers,VMIToken, true).subscribe({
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
    };

    showPartNumberDetails(customer: string, partNumber:string, isPartNumber: boolean){

      this.router.navigate(['/dashboard/outboundList', partNumber, customer, isPartNumber])

    }
}
