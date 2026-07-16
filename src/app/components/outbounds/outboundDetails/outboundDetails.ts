import { Component, input, effect } from '@angular/core';
import { DetailOutbound } from '../../../interface/outbounds.interface';

@Component({
  selector: 'outbound-details',
  imports: [],
  templateUrl: './outboundDetails.html',
})
export class OutboundDetails {
  currentOutbound = input.required<DetailOutbound>();

  keyValueArray: { key: string; value: any }[] = [];

  constructor() {
    effect(() => {
      const outbound = this.currentOutbound();
      if (!outbound) return;

      this.keyValueArray = Object.entries(outbound).map(([key, value]) => ({
        key,
        value,
        isDate: value instanceof Date || !isNaN(Date.parse(value)),
      }));
    });
  }
}
