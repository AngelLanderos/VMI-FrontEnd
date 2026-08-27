import {
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import {
  CatalogItems,
  Invoice,
  SelectedPartNumber,
} from '../../../interface/landing.interface';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { CatalogService } from '../../../services/Catalog.service';

@Component({
  selector: 'new-invoice',
  imports: [ReactiveFormsModule, CurrencyPipe],
  templateUrl: './new-invoice.html',
})
export class NewInvoice {
  private fb = inject(FormBuilder);
  private catalogService = inject(CatalogService);

  selectedPartNumber = signal<CatalogItems | null>(null);
  partNumberList = signal<SelectedPartNumber[]>([]);
  customerCatalog = signal<CatalogItems[]>([]);
  VMIToken = signal<string>('');

  selectedCustomer = input.required<string>();
  invoiceFinished = output<Invoice>();

  catalogEffect = effect(() => this.getCustomerCatalog());

  get f() {
    return this.invoiceForm.controls;
  }
  invoiceForm = this.fb.group({
    order: ['', Validators.required],
    // startDocument ahora usa Validators.required si quieres obligarlo:
    partNumber: [0],
    totalQuantity: [0],
    unitPrice: [0],
  });

  ngOnInit() {
    let tokenVMI = localStorage.getItem('tokenVMI') ?? '';
    this.VMIToken.set(JSON.parse(tokenVMI));
    this.getCustomerCatalog();
  }

  addPartNumber(totalQuantity: number, unitPrice: number) {
    const selected = this.selectedPartNumber();

    if (!selected) return;
    if (totalQuantity <= 0 || unitPrice <= 0) return;

    this.partNumberList.update((list) => {
      const index = list.findIndex(
        (item) => item.PartNumber === selected.PartNumber,
      );

      // 🔁 Ya existe → sumar cantidad (manteniendo precio)
      if (index !== -1) {
        const updated = [...list];

        updated[index] = {
          ...updated[index],
          TotalQuantity: updated[index].TotalQuantity + totalQuantity,
          UnitPrice: unitPrice, //  sobrescribes o no
        };

        return updated;
      }

      // ➕ Nuevo
      return [
        ...list,
        {
          ...selected,
          TotalQuantity: totalQuantity,
          UnitPrice: unitPrice,
        },
      ];
    });

    // Clear
    this.invoiceForm.controls['partNumber'].reset();
    this.invoiceForm.controls['totalQuantity'].reset();
    this.invoiceForm.controls['unitPrice'].reset();
    this.selectedPartNumber.set(null);
  }

  onPartNumberChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;

    if (!value) {
      this.selectedPartNumber.set(null);
      return;
    }

    const part = this.customerCatalog().find(
      (item) => item.PartNumber === value,
    );

    this.selectedPartNumber.set(part ?? null);
  }

  getCustomerCatalog() {
    const customer = this.selectedCustomer();
    if (!customer) {
      this.customerCatalog.set([]);
      return;
    }

    this.catalogService
      .GetSimplifiedCustomerCatalog(customer, this.VMIToken())
      .subscribe({
        next: (res) => {
          this.customerCatalog.set(res?.data ?? []);
          console.log(this.customerCatalog());
        },
        error: (error) => {
          console.log(error);
          this.customerCatalog.set([]);
        },
      });
  }

  deletePartNumber(partNumber: string) {
    this.partNumberList.update((partList) =>
      partList.filter(
        (partNumberList) => partNumberList.PartNumber !== partNumber,
      ),
    );
  }

  finishInvoice() {
    this.invoiceFinished.emit({
      order: this.invoiceForm.controls.order.value!,
      partNumbers: this.partNumberList(),
    });

    this.invoiceForm.reset();
    this.partNumberList.set([]);

    (document.getElementById('my_modal_8') as HTMLDialogElement)?.close();
  }
}
