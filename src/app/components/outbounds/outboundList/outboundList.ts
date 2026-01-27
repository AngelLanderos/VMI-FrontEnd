import { Component, inject, signal } from '@angular/core';
import { OutboundService } from '../../../services/Outbound.service';
import { ActivatedRoute } from '@angular/router';
import { DetailOutbound, ListOutbound } from '../../../interface/Interfaces';
import { OutboundDetails } from '../outboundDetails/outboundDetails';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-outbound-list',
  imports: [OutboundDetails, DatePipe],
  templateUrl: './outboundList.html',
})
export class OutboundList {


  private outboundService = inject(OutboundService);
  private activatedRoute = inject(ActivatedRoute);

  outboundList = signal<ListOutbound[]>([]);
  outboundDetails = signal<any[]>([]);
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
    CDN: ''
  });

  ngOnInit(){

    const VMIToken = localStorage.getItem('VMIToken') ?? '';

    const queryIdentifier = this.activatedRoute.snapshot.paramMap.get('id') ?? '';
    const OutboundCustomer = this.activatedRoute.snapshot.paramMap.get('customer') ?? '';
    const isPartNumber = this.activatedRoute.snapshot.paramMap.get('isPartNumber') ?? 'false';

    if(JSON.parse(isPartNumber)){
      this.outboundService.getOutboundPartNumberDetails(queryIdentifier,OutboundCustomer, VMIToken).subscribe({
        next: (res) => {

          this.outboundList.set(res.data);
          this.outboundDetails.set(res.data);
        },
        error: (error) => {
          console.log(error);
          throw new Error(error);
        }
      });
    } else {
      this.outboundService.getOutboundDetails(queryIdentifier,OutboundCustomer, VMIToken).subscribe({
        next: (res) => {

          this.outboundList.set(res.data);
          this.outboundDetails.set(res.data);
        },
        error: (error) => {
          console.log(error);
          throw new Error(error);
        }
      });
    }

  };

  setOutbound(OutboundFolio: string){
    this.outbound.set(this.outboundDetails().find(out => out.OutboundFolio == OutboundFolio)!);
  };

}
