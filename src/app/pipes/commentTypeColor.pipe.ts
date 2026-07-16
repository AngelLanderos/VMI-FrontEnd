import { Pipe, type PipeTransform } from '@angular/core';
import { Color, ColorMap } from '../interface/TicketInterfaces';
import { defaultUrlMatcher } from '@angular/router';

@Pipe({
  name: 'CommentTypeColor',
})
export class CommentTypeColorPipe implements PipeTransform {
  transform(comment: string): unknown {
    return ColorMap[this.getColor(comment)];
  }

  private getColor(comment: string): Color {
    switch (comment.toLowerCase()) {
      case 'asignation':
        return Color.blue;
      case 'resolution':
        return Color.purple;
      case 'confirmation':
        return Color.green;
      case 'correction':
        return Color.orange;
      default:
        return Color.grey;
    }
  }
}
