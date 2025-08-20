import { Pipe, type PipeTransform } from '@angular/core';

@Pipe({
  name: 'TextPriority',
})
export class TextPriorityPipe implements PipeTransform {

  transform(status: string): string {

    switch (status) {
      case 'low':
        return 'Baja';
      case 'medium':
        return 'Media';
      case 'high':
        return 'Alta';
      default:
        return 'Sin asignar';
    }

  }
}
