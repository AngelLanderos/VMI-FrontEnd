import { Pipe, type PipeTransform } from '@angular/core';
import { ColorMap, Color } from '../interface/TicketInterfaces';

@Pipe({
  name: 'ColorStatus',
})
export class ColorStatusPipe implements PipeTransform {
  transform(status: string): string {
    const color = this.getColorByStatus(status);
    return ColorMap[color];
  }

  private getColorByStatus(status: string): Color {
    switch (status.toLowerCase()) {
      case 'open':
        return Color.blue;
      case 'in progress':
        return Color.orange;
      case 'resolved':
        return Color.green;
      case 'closed':
        return Color.purple;
      case 'rejected':
        return Color.red;
      case 'canceled':
        return Color.red;
      case 'on rework':
        return Color.yellow;
      default:
        return Color.grey;
    }
  }
}
