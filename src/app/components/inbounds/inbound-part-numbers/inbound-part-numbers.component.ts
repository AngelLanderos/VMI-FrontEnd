import {
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { catchError, forkJoin, of } from 'rxjs';
import * as XLSX from 'xlsx';
import Swal from 'sweetalert2';

import { InboundService } from '../../../services/Inbound.service';
import { CustomerService } from '../../../services/Customer.service';
import { UserStoreService } from '../../../services/user-store.service';

import {
  CustomerResponse,
  MovementPartNumber,
} from '../../../interface/Interfaces';

@Component({
  selector: 'app-inbound-part-numbers',
  imports: [RouterLink],
  templateUrl: './inbound-part-numbers.component.html',
})
export class InboundPartNumbersComponent {

  /* ──────────────────────
   * DEPENDENCIES
   * ────────────────────── */
  private inboundService = inject(InboundService);
  private customerService = inject(CustomerService);
  private userStore = inject(UserStoreService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  /* ──────────────────────
   * STATE
   * ────────────────────── */
  allGeneralInbounds = signal<MovementPartNumber[]>([]);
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
  filteredInbounds = computed(() => {
    const inbounds = this.allGeneralInbounds();
    const customer = this.selectedCustomer();
    const text = this.filterText().toLowerCase();

    if (!inbounds?.length) return [];

    return inbounds.filter(inbound => {
      const matchCustomer =
        !customer || inbound._id.Customer === customer;

      const matchText =
        !text ||
        inbound._id.PartNumber.toLowerCase().includes(text);

      return matchCustomer && matchText;
    });
  });

  /* ──────────────────────
   * PAGED DATA
   * ────────────────────── */
  totalPages = computed(() =>
    Math.ceil(this.filteredInbounds().length / this.pageSize)
  );

  pagedInbounds = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    return this.filteredInbounds().slice(
      start,
      start + this.pageSize
    );
  });

  showPagination = computed(() =>
    this.filteredInbounds().length > this.pageSize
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

    const customers = this.storedCustomers();
    this.userCustomers.set(customers);

    const inbounds$ = customers.length
      ? this.inboundService
          .getInboundsPartNumber(customers, this.VMIToken())
          .pipe(catchError(() => of({ data: [] })))
      : of({ data: [] });

    const customers$ = this.customerService
      .getCustomers()
      .pipe(catchError(() => of([])));

    forkJoin({
      inbounds: inbounds$,
      customers: customers$,
    }).subscribe({
      next: ({ inbounds, customers }) => {
        inbounds! ? this.allGeneralInbounds.set(inbounds.data ?? []) : [];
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
  showPartNumberDetails(customer: string,partNumber: string, isPartNumber: boolean) {

    this.router.navigate(
      ['../', partNumber],
      {
        relativeTo: this.route,
        queryParams: {
          customer,
          isPartNumber
        }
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

      this.inboundService
        .getInboundsWithDetail(
          this.storedCustomers(),
          this.VMIToken(),
          true
        )
        .subscribe(res => {
          const worksheet = XLSX.utils.json_to_sheet(res.data);
          const workbook = XLSX.utils.book_new();

          XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            'Inbounds'
          );

          XLSX.writeFile(
            workbook,
            `Inbounds_${new Date()
              .toISOString()
              .slice(0, 10)}.xlsx`
          );
        });
    });
  }
}
