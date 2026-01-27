import { Component, computed, inject, signal } from '@angular/core';
import { InventoryService } from '../../services/Inventory.service';
import { CustomerResponse, GeneralInventory } from '../../interface/Interfaces';
import { Router } from '@angular/router';
import { CustomerService } from '../../services/Customer.service';
import { catchError, forkJoin, of } from 'rxjs';
import * as XLSX from 'xlsx';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-inventory',
  templateUrl: './inventory.html',
})
export class Inventory {

  private router = inject(Router);
  private inventoryService = inject(InventoryService);
  private customerService = inject(CustomerService);

  allGeneralInventoryLogs = signal<GeneralInventory[]>([]);
  userCustomers = signal<string[]>([]);
  allCustomers = signal<CustomerResponse[]>([]);
  selectCustomer = signal<string>('')
  isVantecUser = computed(() => this.userCustomers().includes('VANTEC'));
  filterText = signal<string>('');
  isLoading = signal<boolean>(false);

  filteredInventoryLogs = computed(() => {
    const inventoryLogs = this.allGeneralInventoryLogs();
    const customer = this.selectCustomer();
    const text = this.filterText().toLowerCase()

      if(!inventoryLogs){
        return []
      };

    return inventoryLogs.filter(inventoryLog =>{
      const matchCustomer = !customer || inventoryLog._id.Customer === customer;
      const matchText = !text || inventoryLog._id.PartNumber.toLowerCase().includes(text);

      return matchCustomer && matchText;
    });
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

    const inventory$ = this.inventoryService
    .getGeneralInventory(customers, VMIToken)
    .pipe(
    catchError(() =>
      of({
        message: 'Error',
        status: 500,
        data: [] as GeneralInventory[],
      })
    )
  );


    const customers$ = this.customerService
      .getCustomers()
      .pipe(catchError(() => of([])));

    forkJoin({
      inventory: inventory$,
      customers: customers$,
    }).subscribe({
      next: ({ inventory, customers }) => {
        this.isLoading.set(false);


        this.allGeneralInventoryLogs.set(inventory.data as GeneralInventory[]);
        this.allCustomers.set(customers as CustomerResponse[]);
      },
      error: error => {
        this.isLoading.set(false);
        console.error('Error loading data', error)
      },
    });
  }

  showInventoryList(partNumber: string, customer: string) {
    this.router.navigate(['/dashboard/inventoryList', partNumber, customer]);
  }


   exportData() {
      const inventoryLogs = this.allGeneralInventoryLogs() ?? [];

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

             this.inventoryService.getInventoryWithDetail(customers,VMIToken).subscribe({
                      next: (res) => {
                            const result = res.data;

                            const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(result);

                            const workbook: XLSX.WorkBook = XLSX.utils.book_new();

                            XLSX.utils.book_append_sheet(workbook, worksheet, 'Inventory');

                            XLSX.writeFile(
                              workbook,
                              `Inventory_${new Date().toISOString().slice(0, 10)}.xlsx`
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
