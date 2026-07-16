import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DatePipe } from '@angular/common';

import { OutboundService } from '../../../services/Outbound.service';
import { UserStoreService } from '../../../services/user-store.service';
import {
  DetailOutbound,
  ListOutbound,
} from '../../../interface/outbounds.interface';
import { OutboundDetails } from '../outboundDetails/outboundDetails';

@Component({
  selector: 'app-outbound-list',
  standalone: true,
  imports: [OutboundDetails, DatePipe],
  templateUrl: './outboundList.html',
})
export class OutboundList {
  /* -------------------- DEPENDENCIES -------------------- */
  private outboundService = inject(OutboundService);
  private route = inject(ActivatedRoute);
  private userStore = inject(UserStoreService);

  /* -------------------- STATE -------------------- */
  outboundList = signal<ListOutbound[]>([]);
  outboundDetails = signal<ListOutbound[]>([]);

  outbound = signal<DetailOutbound>({
    OutboundDate: new Date(),
    OutboundFolio: '',
    Container: '',
    PalletFolio: '',
    Location: '',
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
    Math.ceil(this.outboundList().length / this.pageSize()),
  );

  paginatedOutbounds = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize();
    const end = start + this.pageSize();
    return this.outboundList().slice(start, end);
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
      ? this.outboundService.getOutboundPartNumberDetails(
          id,
          customer,
          this.VMIToken(),
        )
      : this.outboundService.getOutboundDetails(id, customer, this.VMIToken());

    request$.subscribe({
      next: (res) => {
        console.log(res);
        this.outboundList.set(res.data ?? []);
        this.outboundDetails.set(res.data ?? []);
        this.currentPage.set(1); // reset al cargar
      },
      error: (err) => console.error(err),
    });
  }

  /* -------------------- ACTIONS -------------------- */
  setOutbound(palletFolio: string) {
    const found = this.outboundDetails().find(
      (o) => o.PalletFolio === palletFolio,
    );
    if (found) this.outbound.set(found as DetailOutbound);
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
