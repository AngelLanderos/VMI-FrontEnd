import { Component, inject, signal } from '@angular/core';
import { InboundDetails } from '../inboundDetails/inboundDetails';
import { DetailInbound, ListInbound } from '../../../interface/Interfaces';
import { InboundService } from '../../../services/Inbound.service';
import { ActivatedRoute } from '@angular/router';
import { DatePipe, JsonPipe } from '@angular/common';

@Component({
  selector: 'app-inbound-list',
  imports: [InboundDetails, DatePipe],
  templateUrl: './inbound-list.component.html'
})
export class InboundList {
 private inboundService = inject(InboundService);
  private activatedRoute = inject(ActivatedRoute);

  inboundList = signal<ListInbound[]>([]);
  inboundDetails = signal<any[]>([]); //TODO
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
    CDN: ''
  });

  ngOnInit(){

    // this.route.paramMap.subscribe(params => {
    //   this.inboundFolio = params.get('invoice')!;
    //   this.customer = params.get('customer')!;
    // })
    const VMIToken = localStorage.getItem('VMIToken') ?? '';

    const queryIdentificator = this.activatedRoute.snapshot.paramMap.get('id') ?? '';
    const InboundCustomer = this.activatedRoute.snapshot.paramMap.get('customer') ?? '';
    const isPartNumber = this.activatedRoute.snapshot.paramMap.get('isPartNumber') ?? 'false';

    if(JSON.parse(isPartNumber)){

      this.inboundService.getInboundPartNumberDetails(queryIdentificator, InboundCustomer,VMIToken).subscribe({
        next: (res) => {

        this.inboundList.set(res.data);
        this.inboundDetails.set(res.data);
      },
      error: (error) => {
        console.log(error);
        throw new Error(error);
      }
      });

    } else {

        this.inboundService.getInboundDetails(queryIdentificator,InboundCustomer,VMIToken).subscribe({
        next: (res) => {

          this.inboundList.set(res.data);
          this.inboundDetails.set(res.data);
        },
        error: (error) => {
          console.log(error);
          throw new Error(error);
        }
      })
    }

  };

  setInbound(InboundFolio: string){
    this.inbound.set(this.inboundDetails().find(inbound => inbound.InboundFolio == InboundFolio)!);
  };

}
