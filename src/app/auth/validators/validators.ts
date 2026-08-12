import { AbstractControl, ValidationErrors } from '@angular/forms';

export function CheckPassword(
  control: AbstractControl,
): ValidationErrors | null {
  const password = control.get('Password')?.value;
  const ConfirmPassword = control.get('ConfirmPassword')?.value;
  if (ConfirmPassword !== password) {
    return { NotConfirm: true };
  } else {
    return null;
  }
}
export function CheckName(control: AbstractControl): ValidationErrors | null {
  if (control.value.match(/[0-9]/)) {
    return { HasNumber: true };
  } else {
    return null;
  }
}
