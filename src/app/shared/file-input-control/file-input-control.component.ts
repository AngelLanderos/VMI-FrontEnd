import { Component, forwardRef, Input } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';

@Component({
  selector: 'file-input-control',
  templateUrl: './file-input-control.component.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FileInputControlComponent),
      multi: true,
    },
  ],
  standalone: true,
})
export class FileInputControlComponent implements ControlValueAccessor {
  @Input() accept = ''; // ex: ".pdf,.xls,.xlsx,application/pdf,..."
  @Input() multiple = false;

  // internal value is File | File[] | null
  fileValue: File | File[] | null = null;

  // ControlValueAccessor callbacks
  private onChange: (val: any) => void = () => {};
  private onTouched: () => void = () => {};
  private onDisabled: (isDisabled: boolean) => void = () => {};

  writeValue(obj: any): void {
    // When form.patchValue/setValue called from outside
    this.fileValue = obj ?? null;
    // if you want to clear the native input, do it in template via template ref and value=''
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
  setDisabledState(isDisabled: boolean): void {
    this.onDisabled(isDisabled);
  }

  // Handler for native input change
  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input || !input.files) {
      this.fileValue = null;
      this.onChange(null);
      return;
    }

    if (this.multiple) {
      const files = Array.from(input.files);
      this.fileValue = files;
      this.onChange(files);
    } else {
      const file = input.files[0] ?? null;
      this.fileValue = file;
      this.onChange(file);
    }

    this.onTouched();
  }

  // expose method to clear value (useful after submit)
  clear() {
    this.fileValue = null;
    this.onChange(null);
    // native input cleared via template reference in parent if needed
  }

  // dentro de la clase FileInputControlComponent

  // helper expuesto para templates (puedes usar directamente Array.isArray, pero es más claro)
  isArray = Array.isArray;

  // devuelve File[] si fileValue es array, o [] si no
  get filesArray(): File[] {
    return Array.isArray(this.fileValue) ? (this.fileValue as File[]) : [];
  }

  // devuelve File | null cuando se selecciona 1 archivo
  get singleFile(): File | null {
    return !Array.isArray(this.fileValue) && this.fileValue
      ? (this.fileValue as File)
      : null;
  }

}
