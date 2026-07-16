import { Component, computed, effect, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { catchError, forkJoin, of } from 'rxjs';
import * as XLSX from 'xlsx';
import Swal from 'sweetalert2';

import { InboundService } from '../../services/Inbound.service';
import { CustomerService } from '../../services/Customer.service';
import { UserStoreService } from '../../services/user-store.service';

import { CustomerResponse } from '../../interface/Interfaces';
import { GeneralInbound } from '../../interface/inbounds.interface';

@Component({
  selector: 'app-inbounds',
  standalone: true,
  imports: [DatePipe, RouterLink],
  templateUrl: './inbounds.html',
})
export class Inbounds {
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
  allGeneralInbounds = signal<GeneralInbound[]>([]);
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
  isVantecUser = computed(() => this.userCustomers().includes('VANTEC'));

  /* ──────────────────────
   * FILTERED DATA
   * ────────────────────── */
  filteredInbounds = computed(() => {
    const inbounds = this.allGeneralInbounds();
    const customer = this.selectedCustomer();

    if (!inbounds?.length) return [];

    return customer
      ? inbounds.filter((i) => i._id.Customer === customer)
      : inbounds;
  });

  /* ──────────────────────
   * PAGED DATA
   * ────────────────────── */
  totalPages = computed(() =>
    Math.ceil(this.filteredInbounds().length / this.pageSize),
  );

  pagedInbounds = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    return this.filteredInbounds().slice(start, start + this.pageSize);
  });

  showPagination = computed(
    () => this.filteredInbounds().length > this.pageSize,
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

    const inbounds$ = this.userCustomers().length
      ? this.inboundService
          .getGeneralInbounds(this.userCustomers(), this.VMIToken())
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
  showInboundList(folio: string, customer: string, isPartNumber: boolean) {
    this.router.navigate([folio], {
      relativeTo: this.route,
      queryParams: {
        customer,
        isPartNumber,
      },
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

      this.inboundService
        .getInboundsWithDetail(this.userCustomers(), this.VMIToken(), false)
        .subscribe((res) => {
          const worksheet = XLSX.utils.json_to_sheet(res.data);
          const workbook = XLSX.utils.book_new();
          XLSX.utils.book_append_sheet(workbook, worksheet, 'Inbounds');
          XLSX.writeFile(
            workbook,
            `Inbounds_${new Date().toISOString().slice(0, 10)}.xlsx`,
          );
        });
    });
  }
}
