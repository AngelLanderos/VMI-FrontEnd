import { Component, computed, inject, signal } from '@angular/core';
import { InventoryService } from '../../../services/Inventory.service';
import { ActivatedRoute } from '@angular/router';
import { DetailInventory, ListInventory } from '../../../interface/Interfaces';
import { InventoryDetails } from "../inventoryDetails/inventoryDetails";
import { UserStoreService } from '../../../services/user-store.service';

@Component({
  selector: 'app-inventory-list',
  imports: [InventoryDetails],
  templateUrl: './inventoryList.html',
})
export class InventoryList {

  constructor(private route: ActivatedRoute){};

  private inventoryService = inject(InventoryService);
  private activatedRoute = inject(ActivatedRoute);
  private userStore = inject(UserStoreService);

  inventoryList = signal<ListInventory[]>([]);
  inventoryDetails = signal<DetailInventory[]>([]);
  VMIToken = computed(() => this.userStore.user()?.VMIToken! );

  inventory = signal<DetailInventory>({
    ItemCode: 0,
    SKU: 0,
    EAN: '',
    RAN: '',
    PartNumber: '',
    Equivalent: '',
    Description: '',
    SNP: 0,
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
    ExpirationDate: new Date(),
    ManufatureDate: new Date(),
    ExpirationDateAlert: new Date(),
    ItemBlockingByExpiration: new Date(),
    PurchaseOrder: '',
    Stock: 0,
    Warehouse: '',
    Customer: '',
    Location: '',
    IMMEX: false,
    JOB: '',
    CDN: '',
    Status: ''
  });

   ngOnInit(){

    let Customer : string | null = '';

    this.route.queryParamMap.subscribe(params => {
      Customer = params.get('customer');
    });

    const PartNumber = this.activatedRoute.snapshot.paramMap.get('partNumber') ?? '';

    this.inventoryService.getInventoryDetails(PartNumber, Customer, this.VMIToken()).subscribe({
      next: (res) => {
        this.inventoryList.set(res.data);
        this.inventoryDetails.set(res.data);
      },
      error: (error) => {

      }
    })
  };

  setInventory(PartNumber: string){
    this.inventory.set(this.inventoryDetails().find(log => log.PartNumber == PartNumber)!);
  };

}
