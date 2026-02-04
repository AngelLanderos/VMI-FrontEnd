import {
  Component,
  computed,
  effect,
  inject,
  signal
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { catchError, forkJoin, of } from 'rxjs';
import * as XLSX from 'xlsx';
import Swal from 'sweetalert2';

import { InventoryService } from '../../services/Inventory.service';
import { CustomerService } from '../../services/Customer.service';
import { UserStoreService } from '../../services/user-store.service';

import {
  CustomerResponse,
  GeneralInventory
} from '../../interface/Interfaces';

@Component({
  selector: 'app-inventory',
  templateUrl: './inventory.html',
})
export class Inventory {

  /* ──────────────────────
   * DEPENDENCIES
   * ────────────────────── */
  private inventoryService = inject(InventoryService);
  private customerService = inject(CustomerService);
  private userStore = inject(UserStoreService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  /* ──────────────────────
   * STATE
   * ────────────────────── */
  allGeneralInventoryLogs = signal<GeneralInventory[]>([]);
  allCustomers = signal<CustomerResponse[]>([]);
  userCustomers = signal<string[]>([]);

  selectedCustomer = signal<string>('');
  filterText = signal<string>('');
  isLoading = signal<boolean>(false);

  /* ──────────────────────
   * PAGINATION
   * ────────────────────── */
  pageSize = 12;
  currentPage = signal<number>(1);

  /* ──────────────────────
   * USER DATA
   * ────────────────────── */
  VMIToken = computed(() => this.userStore.user()?.VMIToken ?? '');
  storedCustomers = computed(() => this.userStore.user()?.customer ?? []);
  isVantecUser = computed(() =>
    this.userCustomers().includes('VANTEC')
  );

  /* ──────────────────────
   * FILTERED DATA
   * ────────────────────── */
  filteredInventoryLogs = computed(() => {
    const logs = this.allGeneralInventoryLogs();
    const customer = this.selectedCustomer();
    const text = this.filterText().toLowerCase();

    if (!logs?.length) return [];

    return logs.filter(log => {
      const matchCustomer =
        !customer || log._id.Customer === customer;

      const matchText =
        !text ||
        log._id.PartNumber.toLowerCase().includes(text);

      return matchCustomer && matchText;
    });
  });

  /* ──────────────────────
   * PAGED DATA
   * ────────────────────── */
  totalPages = computed(() =>
    Math.ceil(this.filteredInventoryLogs().length / this.pageSize)
  );

  pagedInventoryLogs = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    return this.filteredInventoryLogs().slice(
      start,
      start + this.pageSize
    );
  });

  showPagination = computed(() =>
    this.filteredInventoryLogs().length > this.pageSize
  );

  /* ──────────────────────
   * EFFECTS
   * ────────────────────── */
  constructor() {
    // Reset pagination when filters change
    effect(() => {
      this.selectedCustomer();
      this.filterText();
      this.currentPage.set(1);
    });
  }

  /* ──────────────────────
   * LIFECYCLE
   * ────────────────────── */
  ngOnInit() {
    this.loadData();
  }

  /* ──────────────────────
   * DATA LOAD
   * ────────────────────── */
  private loadData() {
    this.isLoading.set(true);
    this.userCustomers.set(this.storedCustomers());

    const inventory$ = this.inventoryService
      .getGeneralInventory(
        this.userCustomers(),
        this.VMIToken()
      )
      .pipe(
        catchError(() =>
          of({
            status: 500,
            message: 'Error',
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
        inventory! ? this.allGeneralInventoryLogs.set(inventory.data ?? []) : [];
        customers! ? this.allCustomers.set(customers) : [];

        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false),
    });
  }

  /* ──────────────────────
   * PAGINATION ACTIONS
   * ────────────────────── */
  goToPage(page: number) {
    if (page < 1 || page > this.totalPages()) return;
    this.currentPage.set(page);
  }

  prevPage() {
    this.goToPage(this.currentPage() - 1);
  }

  nextPage() {
    this.goToPage(this.currentPage() + 1);
  }

  /* ──────────────────────
   * NAVIGATION
   * ────────────────────── */
  showInventoryList(partNumber: string, customer: string) {
    this.router.navigate(
      [partNumber],
      {
        relativeTo: this.route,
        queryParams: customer ? { customer } : undefined,
      }
    );
  }

  /* ──────────────────────
   * EXPORT
   * ────────────────────── */
  exportData() {
    Swal.fire({
      title: 'Confirmation',
      icon: 'question',
      text: 'Download information',
      showConfirmButton: true,
      showCancelButton: true,
      cancelButtonColor: '#a42a2a',
      confirmButtonColor: '#166534',
      confirmButtonText: 'Confirm',
    }).then(res => {
      if (!res.isConfirmed) return;

      this.inventoryService
        .getInventoryWithDetail(
          this.userCustomers(),
          this.VMIToken()
        )
        .subscribe(res => {
          const worksheet = XLSX.utils.json_to_sheet(res.data);
          const workbook = XLSX.utils.book_new();
          XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            'Inventory'
          );

          XLSX.writeFile(
            workbook,
            `Inventory_${new Date()
              .toISOString()
              .slice(0, 10)}.xlsx`
          );
        });
    });
  }
}
