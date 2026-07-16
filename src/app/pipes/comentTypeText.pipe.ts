import { Pipe, type PipeTransform } from '@angular/core';

@Pipe({
  name: 'ComentTypeText',
})
export class ComentTypeTextPipe implements PipeTransform {
  transform(commentType: string): unknown {
    switch (commentType.toLowerCase()) {
      case 'asignation':
        return 'Asignación';
      case 'resolution':
        return 'Resolución';
      case 'confirmation':
        return 'Confirmación';
      case 'correction':
        return 'Correción';
      default:
        return 'Informativo';
    }
  }
}
