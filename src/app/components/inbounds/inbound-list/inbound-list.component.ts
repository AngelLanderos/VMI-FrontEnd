import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DatePipe } from '@angular/common';

import { InboundService } from '../../../services/Inbound.service';
import { UserStoreService } from '../../../services/user-store.service';
import {
  DetailInbound,
  ListInbound,
} from '../../../interface/inbounds.interface';
import { InboundDetails } from '../inboundDetails/inboundDetails';

@Component({
  selector: 'app-inbound-list',
  standalone: true,
  imports: [InboundDetails, DatePipe],
  templateUrl: './inbound-list.component.html',
})
export class InboundList {
  /* -------------------- DEPENDENCIES -------------------- */
  private inboundService = inject(InboundService);
  private route = inject(ActivatedRoute);
  private userStore = inject(UserStoreService);

  /* -------------------- STATE -------------------- */
  inboundList = signal<ListInbound[]>([]);
  inboundDetails = signal<ListInbound[]>([]);

  inbound = signal<DetailInbound>({
    InboundDate: new Date(),
    InboundFolio: '',
    Container: '',
    PalletFolio: '',
    ItemCode: 0,
    SKU: 0,
    EAN: '',
    RAN: '',
    PartNumber: '',
    Equivalent: '',
    Description: '',
    SNP: 0,
    PalletNumber: 0,
    UserPalletNumber: '',
    Invoice: '',
    Lot: '',
    PackingList: '',
    SerialNumber: '',
    Origin: '',
    Destination: '',
    InitWeight: 0,
    InitWeightUnit: '',
    FinalWeight: 0,
    FinalWeightUnit: '',
    TareWeight: 0,
    ExpirationDate: new Date(),
    ManufatureDate: new Date(),
    ExpirationDateAlert: 0,
    ItemBlockingByExpiration: 0,
    PurchaseOrder: '',
    Status: '',
    BoxesQuantity: 0,
    PartsQuantity: 0,
    TotalQuantity: 0,
    CustomerReference: '',
    Warehouse: '',
    Customer: '',
    UserEmployee_ID: 0,
    RegistrationDateAndTime: new Date(),
    IMMEX: false,
    JOB: '',
    CDN: '',
  });

  /* -------------------- TOKEN -------------------- */
  VMIToken = signal<string>('');

  /* -------------------- PAGINATION -------------------- */
  pageSize = signal(15);
  currentPage = signal(1);

  totalPages = computed(() =>
    Math.ceil(this.inboundList().length / this.pageSize()),
  );

  paginatedInbounds = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize();
    const end = start + this.pageSize();
    return this.inboundList().slice(start, end);
  });

  /* -------------------- LIFECYCLE -------------------- */
  ngOnInit() {
    let customer: string | null = '';
    let isPartNumber = false;

    this.route.queryParamMap.subscribe((params) => {
      customer = params.get('customer');
      isPartNumber = params.get('isPartNumber') === 'true';
    });

    const id = this.route.snapshot.paramMap.get('id') ?? '';

    let tokenVMI = localStorage.getItem('tokenVMI') ?? '';
    this.VMIToken.set(JSON.parse(tokenVMI));

    const request$ = isPartNumber
      ? this.inboundService.getInboundPartNumberDetails(
          id,
          customer,
          this.VMIToken(),
        )
      : this.inboundService.getInboundDetails(id, customer, this.VMIToken());

    request$.subscribe({
      next: (res) => {
        this.inboundList.set(res.data ?? []);
        this.inboundDetails.set(res.data ?? []);
        this.currentPage.set(1); // reset al cargar
      },
      error: (err) => console.error(err),
    });
  }

  /* -------------------- ACTIONS -------------------- */
  setInbound(palletFolio: string) {
    const found = this.inboundDetails().find(
      (i) => i.PalletFolio === palletFolio,
    );

    if (found) this.inbound.set(found as DetailInbound);
  }

  nextPage() {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update((p) => p + 1);
    }
  }

  prevPage() {
    if (this.currentPage() > 1) {
      this.currentPage.update((p) => p - 1);
    }
  }
}
