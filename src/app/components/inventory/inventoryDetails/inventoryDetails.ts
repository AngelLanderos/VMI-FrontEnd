import { Component, effect, input } from '@angular/core';
import { DetailInventory } from '../../../interface/inventory.interface';

@Component({
  selector: 'inventory-details',
  imports: [],
  templateUrl: './inventoryDetails.html',
})
export class InventoryDetails {
  currentInventory = input.required<DetailInventory>();

  keyValueArray: { key: string; value: any }[] = [];

  constructor() {
    effect(() => {
      const inventory = this.currentInventory();
      if (!inventory) return;

      this.keyValueArray = Object.entries(inventory).map(([key, value]) => ({
        key,
        value,
        isDate: value instanceof Date || !isNaN(Date.parse(value)),
      }));
    });
  }
}
