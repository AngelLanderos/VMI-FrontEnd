// src/app/helpers/alert.helper.ts
import Swal, { SweetAlertIcon } from 'sweetalert2';

export class AlertHelper {
  static confirm(
    title: string,
    text: string = '',
    icon: SweetAlertIcon = 'question',
    confirmButtonColor: string = 'green',
    cancelButtonColor: string = 'red',
  ) {
    return Swal.fire({
      title,
      text,
      icon,
      // target: document.getElementById('my_modal_2'),
      confirmButtonColor,
      confirmButtonText: 'Confirmar',
      showCancelButton: true,
      cancelButtonText: 'Cancelar',
      cancelButtonColor,
    });
  }

  static success(
    title: string,
    text: string,
    timer: number = 2000,
    icon: SweetAlertIcon = 'success',
    confirmButtonColor: string = 'green'
  ) {
    return Swal.fire({
    
      title,
      text,
      icon,
      // target: document.getElementById('my_modal_2'),
      timer,
      confirmButtonColor,
    });
  }

  static error(
    title: string,
    text: string,
    icon: SweetAlertIcon = 'error',
    confirmButtonColor: string = 'red'
  ) {
    return Swal.fire({
      title,
      text,
      icon,
      // target: document.getElementById('my_modal_2'),
      confirmButtonColor,
    });
  }
}
