import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
export class TicketUtilites {
  static switchTicketFilter(role: string, userName: string, area: string) {
    switch (role) {
      case 'user':
        return {
          createdBy: userName,
        };

      case 'manager':
        return {
          area: area,
        };

      default:
        return {};
    }
  }
}

export function passwordMatchValidator(
  passwordField: string,
  confirmPasswordField: string,
): ValidatorFn {
  return (formGroup: AbstractControl): ValidationErrors | null => {
    const password = formGroup.get(passwordField)?.value;
    const confirmPassword = formGroup.get(confirmPasswordField)?.value;

    if (password && confirmPassword && password !== confirmPassword) {
      return { passwordMismatch: true };
    }
    return null;
  };
}
