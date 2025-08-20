import { Pipe, type PipeTransform } from '@angular/core';
import { Color, ColorMap } from '../interface/TicketInterfaces';

@Pipe({
  name: 'ColorTextPriority',
})
export class ColorTextPriorityPipe implements PipeTransform {

  transform(priority: string): unknown {

    return ColorMap[this.getColorByPriority(priority)];

  }

  private getColorByPriority(priority: string): Color {
    switch(priority.toLowerCase()){
      case 'low':
        return Color.green;
      case 'medium':
        return Color.orange;
      case 'high':
        return Color.red;
      default:
        return Color.grey;
    }
  }

}
