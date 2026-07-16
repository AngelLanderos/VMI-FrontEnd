import { Component, computed, effect, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { catchError, forkJoin, of } from 'rxjs';
import * as XLSX from 'xlsx';
import Swal from 'sweetalert2';
import moment from 'moment';

import { InventoryService } from '../../services/Inventory.service';
import { CustomerService } from '../../services/Customer.service';
import { UserStoreService } from '../../services/user-store.service';
import { AsnService } from '../../services/asn.service';

import { ASNForHovo, SpecialReporHOVO } from '../../interface/HOVO.interface';
import { GeneralInventory } from '../../interface/inventory.interface';
import { CustomerResponse } from '../../interface/Interfaces';
import { InventoryForHovo } from '../../interface/inventory.interface';
import { DatePipe } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-inventory',
  templateUrl: './inventory.html',
  styleUrl: './inventory.css',
  imports: [DatePipe, NgxPaginationModule],
})
export class Inventory {
  /* ──────────────────────
   * DEPENDENCIES
   * ────────────────────── */
  private inventoryService = inject(InventoryService);
  private asnService = inject(AsnService);
  private customerService = inject(CustomerService);
  private userStore = inject(UserStoreService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  /* ──────────────────────
   * STATE
   * ────────────────────── */
  allGeneralInventoryLogs = signal<any[]>([]);
  reservedInventoryHOVO = signal<any[]>([]);
  allCustomers = signal<CustomerResponse[]>([]);
  asnHOVO: ASNForHovo[] = [];
  userCustomers = signal<string[]>([]);

  selectedCustomer = signal<string>('');
  filterText = signal<string>('');
  isLoading = signal<boolean>(false);
  reportReady = signal<boolean>(false);

  /* ──────────────────────
   * PAGINATION
   * ────────────────────── */
  pages: number = 1;
  pageSize: number = 20;
  currentPage = signal<number>(1);

  /* ──────────────────────
   * USER DATA
   * ────────────────────── */
  VMIToken = signal<string>('');
  // storedCustomers = computed(() => this.userStore.user()?.customer ?? []);
  isVantecUser = computed(() => this.userCustomers().includes('VANTEC'));
  isHOVOUser = computed(() => this.userCustomers().includes('HOVO'));
  isDONALDSONUser = computed(() => this.userCustomers().includes('DONALDSON'));
  SpecialReporHOVO: SpecialReporHOVO[] = [];

  /* ──────────────────────
   * FILTERED DATA
   * ────────────────────── */
  filteredInventoryLogs = computed(() => {
    const logs = this.allGeneralInventoryLogs();
    const customer = this.selectedCustomer();
    const text = this.filterText().toLowerCase();

    if (!logs?.length) return [];

    return logs.filter((log) => {
      const matchCustomer = !customer || log._id.Customer === customer;

      const matchText =
        !text || log._id.PartNumber.toLowerCase().includes(text);

      return matchCustomer && matchText;
    });
  });

  /* ──────────────────────
   * PAGED DATA
   * ────────────────────── */
  totalPages = computed(() =>
    Math.ceil(this.filteredInventoryLogs().length / this.pageSize),
  );

  pagedInventoryLogs = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    return this.filteredInventoryLogs().slice(start, start + this.pageSize);
  });

  showPagination = computed(
    () => this.filteredInventoryLogs().length > this.pageSize,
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

    let tokenVMI = localStorage.getItem('tokenVMI') ?? '';
    this.VMIToken.set(JSON.parse(tokenVMI));

    let customer = localStorage.getItem('customer') ?? '';
    this.userCustomers.set(JSON.parse(customer) ?? []);

    let inventory$;

    const customers$ = this.customerService
      .getCustomers()
      .pipe(catchError(() => of([])));

    if (this.isHOVOUser() || this.isDONALDSONUser()) {
      this.asnService.GetASNForHOVO(this.VMIToken()).subscribe({
        next: (res) => {
          if (res !== null) {
            this.SpecialReporHOVO = res.data;
          }
        },
        error: (error) => {},
      });

      //
      this.inventoryService.GetInventoryForHOVO(this.VMIToken()).subscribe({
        next: (res) => {
          this.SpecialReporHOVO = [...this.SpecialReporHOVO, ...res.data];
        },
        error: (error) => {},
      });

      this.inventoryService
        .GetReservedInventoryForHOVO(this.VMIToken())
        .subscribe({
          next: (res) => {
            this.SpecialReporHOVO = [...this.SpecialReporHOVO, ...res.data];
            //Habilitar botón
            this.reportReady.set(true);
          },
        });
    }

    inventory$ = this.inventoryService
      .getGeneralInventory(this.userCustomers(), this.VMIToken())
      .pipe(
        catchError(() =>
          of({
            status: 500,
            message: 'Error',
            data: [] as GeneralInventory[],
          }),
        ),
      );

    forkJoin({
      inventory: inventory$,
      customers: customers$,
    }).subscribe({
      next: ({ inventory, customers }) => {
        if (inventory!) {
          console.log({ inventory });
          this.allGeneralInventoryLogs.set(inventory.data ?? []);
        } else {
          [];
        }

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
    this.router.navigate([partNumber], {
      relativeTo: this.route,
      queryParams: customer ? { customer } : undefined,
    });
  }

  GetInventoryAging(Date: String) {
    let result;
    if (Date !== undefined && Date !== null) {
      let Today = moment().format('YYYY-MM-DD'),
        DateAux = Date.split(/T/)[0];
      result = moment(Today).diff(moment(DateAux), 'days') + 1;
    } else {
      result = 'N/A';
    }
    return result;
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
    }).then((res) => {
      if (!res.isConfirmed) return;

      if (this.isHOVOUser() || this.isDONALDSONUser()) {
        const hovoDataForReport = this.SpecialReporHOVO.map((item) => ({
          PurchaseOrder: item._id.PurchaseOrder,
          Container: item._id.Container,
          Folio: item._id.Folio,
          Load: item._id.Load,
          Carrier: 'TRANSMIXA',
          Date: item._id.Date,
          Status: item.Status,
          PalletNumber: item._id.PalletNumber,
          Equivalent: item._id.Equivalent,
          PartNumber: item._id.PartNumber,
          Description: item._id.Description,
          Grade: item._id.Grade,
          SlitWidth: item._id.SlitWidth,
          SlitWidthUnit: item._id.SlitWidthUnit,
          TotalLB: item.TotalLB,
          WeightUnit: item._id.WeightUnit,
          RollsQty: item.Serials.length,
          Rolls: this.ConcatText(item.Serials),
          TotalKG: item.TotalKG,
          Unit: 'kg',
          Lot: item._id.Lot,
          RequirementFolio:
            item.Status === 'PENDINGOUT' ? item._id.RequirementFolio : 'N/A',
          DonaldsonPO:
            item.Status === 'PENDINGOUT' ? item._id.CustomerPO : 'N/A',
          ShipDate:
            item.Status === 'PENDINGOUT' ? item._id.DeliveryDate : 'N/A',
          ShippingTo: item.Status === 'PENDINGOUT' ? item._id.ShipTo : 'N/A',
          Ant: this.GetInventoryAging(String(item._id.Date)),
        }));

        CreateExcelForHovo(
          [
            ['Company:', 'Logisteed Mexico Logistics'],
            ['Type:', 'Inventory Report'],
            ['Consult_Date:', moment().format('DD/MM/YYYY HH:mm.ss')],
            ['WHS:', 'RPK-2'],
          ],
          hovoDataForReport,
          `Inventory_Report_HOVO`,
        );
      }

      this.inventoryService
        .getInventoryWithDetail(this.userCustomers(), this.VMIToken())
        .subscribe((res) => {
          const dataWithAnt = res.data.map((item: any) => ({
            ...item,
            Ant: this.GetInventoryAging(item.InboundDate),
          }));

          const worksheet = XLSX.utils.json_to_sheet(dataWithAnt);
          const workbook = XLSX.utils.book_new();
          XLSX.utils.book_append_sheet(workbook, worksheet, 'Inventory');

          XLSX.writeFile(
            workbook,
            `Inventory_${new Date().toISOString().slice(0, 10)}.xlsx`,
          );

          this.reportReady.set(false);
        });
    });
  }

  ConcatText(Aux: String[]) {
    let result = Aux[0];

    for (let i = 1; i < Aux.length; i++) {
      result += '_' + Aux[i];
    }

    return result;
  }

  StatusColor(Status: String): string {
    let result = '#FFFFFF';

    switch (Status) {
      case 'INPENDING':
        result = '#4DA3FF';
        break;
      case 'INVENTORY':
        result = '#4CAF50';
        break;
      case 'PENDINGOUT':
        result = '#FFD54F';
        break;
      default:
        result = '#FFFFFF';
        break;
    }

    return result;
  }
}

function CreateExcelForHovo(headers: any[], data: any[], title: string) {
  const workbook: XLSX.WorkBook = XLSX.utils.book_new();
  const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet([]);

  XLSX.utils.sheet_add_aoa(worksheet, headers, { origin: 'A1' });

  XLSX.utils.sheet_add_json(worksheet, data, {
    origin: 'A6',
    skipHeader: false,
  });

  XLSX.utils.book_append_sheet(workbook, worksheet, 'Report');
  XLSX.writeFile(
    workbook,
    `${title}_${new Date().toISOString().slice(0, 10)}.xlsx`,
  );
}
