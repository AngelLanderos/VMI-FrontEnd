import { Component, effect, input } from '@angular/core';
import { DetailInbound } from '../../../interface/inbounds.interface';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'inbound-details',
  imports: [],
  templateUrl: './inboundDetails.html',
})
export class InboundDetails {
  currentInbound = input.required<DetailInbound>();

  keyValueArray: { key: string; value: any }[] = [];

  constructor() {
    effect(() => {
      const inbound = this.currentInbound();
      if (!inbound) return;

      this.keyValueArray = Object.entries(inbound).map(([key, value]) => ({
        key,
        value,
        isDate: value instanceof Date || !isNaN(Date.parse(value)),
      }));
    });
  }
}
