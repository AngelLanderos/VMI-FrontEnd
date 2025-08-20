import { Pipe, type PipeTransform } from '@angular/core';

@Pipe({
  name: 'TextStatus',
})

export class TextStatusPipe implements PipeTransform {

  transform(status: string): string {
    switch (status) {
      case 'Open':
        return 'Abierto';

      case 'In Progress':
        return 'Progreso';

      case 'Resolved':
        return 'Resuelto';

      case 'Closed':
        return 'Cerrado';

      case 'Rejected':
        return 'Rechazado';

      case 'Canceled':
        return 'Cancelado';

      case 'On rework':
        return 'Retrabrajando';

      default:
        return 'Sin asignar';

    }
  }

}
