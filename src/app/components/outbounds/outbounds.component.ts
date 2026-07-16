import { Component, computed, effect, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { catchError, forkJoin, of } from 'rxjs';
import * as XLSX from 'xlsx';
import Swal from 'sweetalert2';

import { OutboundService } from '../../services/Outbound.service';
import { CustomerService } from '../../services/Customer.service';
import { UserStoreService } from '../../services/user-store.service';

import { CustomerResponse } from '../../interface/Interfaces';
import { GeneralOutbound } from '../../interface/outbounds.interface';

@Component({
  selector: 'app-outbounds',
  standalone: true,
  imports: [DatePipe, RouterLink],
  templateUrl: './outbounds.html',
})
export class Outbounds {
  /* ──────────────────────
   * DEPENDENCIES
   * ────────────────────── */
  private outboundService = inject(OutboundService);
  private customerService = inject(CustomerService);
  private userStore = inject(UserStoreService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  /* ──────────────────────
   * STATE
   * ────────────────────── */
  allGeneralOutbounds = signal<GeneralOutbound[]>([]);
  allCustomers = signal<CustomerResponse[]>([]);
  userCustomers = signal<string[]>([]);
  selectedCustomer = signal<string>('');
  isLoading = signal<boolean>(false);

  /* ──────────────────────
   * PAGINATION
   * ────────────────────── */
  pageSize = 12;
  currentPage = signal<number>(1);

  /* ──────────────────────
   * USER DATA
   * ────────────────────── */
  VMIToken = signal<string>('');
  // storedCustomers = computed(() => this.userStore.user()?.customer ?? []);
  isVantecUser = computed(() => this.userCustomers().includes('VANTEC'));

  /* ──────────────────────
   * FILTERED DATA
   * ────────────────────── */
  filteredOutbounds = computed(() => {
    const outbounds = this.allGeneralOutbounds();
    const customer = this.selectedCustomer();

    if (!outbounds?.length) return [];

    return customer
      ? outbounds.filter((o) => o._id.Customer === customer)
      : outbounds;
  });

  /* ──────────────────────
   * PAGED DATA
   * ────────────────────── */
  totalPages = computed(() =>
    Math.ceil(this.filteredOutbounds().length / this.pageSize),
  );

  pagedOutbounds = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    return this.filteredOutbounds().slice(start, start + this.pageSize);
  });

  showPagination = computed(
    () => this.filteredOutbounds().length > this.pageSize,
  );

  /* ──────────────────────
   * EFFECTS
   * ────────────────────── */
  constructor() {
    // Reset page when filter changes
    effect(() => {
      this.selectedCustomer();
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

    let tokenVMI = localStorage.getItem('tokenVMI') ?? '';
    this.VMIToken.set(JSON.parse(tokenVMI));

    let customer = localStorage.getItem('customer') ?? '';
    this.userCustomers.set(JSON.parse(customer) ?? []);

    const outbounds$ = this.userCustomers().length
      ? this.outboundService
          .getOutbounds(this.userCustomers(), this.VMIToken())
          .pipe(catchError(() => of({ data: [] })))
      : of({ data: [] });

    const customers$ = this.customerService
      .getCustomers()
      .pipe(catchError(() => of([])));

    forkJoin({
      outbounds: outbounds$,
      customers: customers$,
    }).subscribe({
      next: ({ outbounds, customers }) => {
        outbounds! ? this.allGeneralOutbounds.set(outbounds.data ?? []) : [];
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
  showOutboundList(folio: string, customer: string) {
    this.router.navigate([folio], {
      relativeTo: this.route,
      queryParams: customer ? { customer } : undefined,
    });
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
      confirmButtonText: 'Confirm',
      cancelButtonColor: '#a42a2a',
      confirmButtonColor: '#166534',
    }).then((res) => {
      if (!res.isConfirmed) return;

      this.outboundService
        .getOutboundsWithDetail(this.userCustomers(), this.VMIToken(), false)
        .subscribe((res) => {
          const worksheet = XLSX.utils.json_to_sheet(res.data);
          const workbook = XLSX.utils.book_new();
          XLSX.utils.book_append_sheet(workbook, worksheet, 'Outbounds');
          XLSX.writeFile(
            workbook,
            `Outbounds_${new Date().toISOString().slice(0, 10)}.xlsx`,
          );
        });
    });
  }
}
