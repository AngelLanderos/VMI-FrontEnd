import { Component, computed, effect, inject, signal } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';
import { FileInputControlComponent } from '../../../shared/file-input-control/file-input-control.component'; // ajusta la ruta
import { CatalogItems, CustomerResponse } from '../../../interface/Interfaces';
import {
  CreateJourney,
  Invoice,
  PartNumberInfo,
  SelectedPartNumber,
} from '../../../interface/landing.interface';
import { LandingService } from '../../../services/Landing.service';
import Swal from 'sweetalert2';
import { AlertHelper } from '../../../helpers/alert.helper';
import { CustomerService } from '../../../services/Customer.service';
import { CatalogService } from '../../../services/Catalog.service';
import { UserStoreService } from '../../../services/user-store.service';
import { CurrencyPipe } from '@angular/common';
import { NewInvoice } from '../new-invoice/new-invoice';

@Component({
  selector: 'create-landing',
  imports: [
    ReactiveFormsModule,
    FileInputControlComponent,
    CurrencyPipe,
    NewInvoice,
  ],
  templateUrl: './createLanding.html',
})
export class CreateLanding {
  private fb = inject(FormBuilder);
  private journeyService = inject(LandingService);
  private userStore = inject(UserStoreService);
  private customerService = inject(CustomerService);
  private catalogService = inject(CatalogService);

  private readonly maxFileSize = 5 * 1024 * 1024; // 5 MB

  selectedCustomer = signal<string>('');
  partNumberList = signal<SelectedPartNumber[]>([]);
  allCustomers = signal<CustomerResponse[]>([]);
  customerCatalog = signal<CatalogItems[]>([]);
  selectedPartNumber = signal<CatalogItems | null>(null);
  currentUser = computed(() => this.userStore.user()?.username);
  invoices = signal<Invoice[]>([]);
  VMIToken = signal<string>('');

  landingForm = this.fb.group({
    landingType: ['', Validators.required],
    order: ['', Validators.required],
    // startDocument ahora usa Validators.required si quieres obligarlo:
    startDocument: [null, [this.fileTypeValidator.bind(this)]],
    partNumber: [0],
    landingDate: [],
    totalQuantity: [0],
    unitPrice: [0],
    customer: ['', Validators.required],
  });

  fileTypeValidator(control: AbstractControl): ValidationErrors | null {
    const file = control.value as File | null;
    if (!file) return null; // no requerido aquí; si quieres requerido, añade Validators.required

    const allowedMimeTypes = [
      'application/pdf',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    ];
    const allowedExtensions = ['.pdf', '.xls', '.xlsx'];

    const fileTypeOk = allowedMimeTypes.includes(file.type);
    const fileName = (file.name || '').toLowerCase();
    const extOk = allowedExtensions.some((ext) => fileName.endsWith(ext));

    if (!(fileTypeOk || extOk)) {
      return { invalidFileType: true };
    }

    // Opcional: validar tamaño máximo
    // if (file.size > this.maxFileSize) {
    //   return { fileTooLarge: { max: this.maxFileSize } };
    // }

    return null;
  }

  get f() {
    return this.landingForm.controls;
  }

  ngOnInit() {
    let tokenVMI = localStorage.getItem('tokenVMI') ?? '';
    this.VMIToken.set(JSON.parse(tokenVMI));

    this.customerService.getCustomers().subscribe({
      next: (res) => {
        this.allCustomers.set(
          res.filter((customer) => customer.customerName !== 'VANTEC'),
        );
      },
      error: (error) => {
        console.log(error);
      },
    });

    this.landingForm.controls['customer'].valueChanges.subscribe((customer) => {
      if (!customer) {
        this.customerCatalog.set([]);
        return;
      }

      this.selectedCustomer.set(customer);
      this.getCustomerCatalog();
    });
  }

  buildFormData(value: any) {
    const formData = new FormData();
    formData.append('landingType', value.landingType);
    formData.append('order', value.order);

    if (value.startDocument) {
      formData.append(
        'startDocument',
        value.startDocument,
        value.startDocument.name,
      );
    }
    return formData;
  }

  createLanding() {
    if (this.landingForm.invalid) {
      this.landingForm.markAllAsTouched();
      return;
    }

    const journeyArgs: CreateJourney = {
      customer: this.landingForm.controls['customer'].value!,
      landingType: this.landingForm.controls['landingType'].value!,
      order: this.landingForm.controls['order'].value!,
      landingDate: this.landingForm.controls['landingDate'].value!,
      createdBy: this.currentUser()!,
      invoices: this.invoices(),
    };

    const formData = new FormData();

    formData.append('journeyData', JSON.stringify(journeyArgs));

    const file = this.landingForm.controls['startDocument'].value;

    if (file) {
      formData.append('startDocument', file);
    }

    Swal.fire({
      title: 'Confirmation',
      icon: 'question',
      text: 'Create new landing',
      showConfirmButton: true,
      showCancelButton: true,
      cancelButtonColor: '#a42a2a',
      confirmButtonColor: '#166534',
      confirmButtonText: 'Confirm',
      target: document.getElementById('my_modal_2'),
    }).then((res) => {
      if (!res.isConfirmed) return;

      this.journeyService.createNewLanding(formData).subscribe({
        next: () => {
          Swal.fire({
            icon: 'success',
            title: 'Landing Created',
            text: 'New landing created',
            timer: 1500,
            showConfirmButton: false,
            target: document.getElementById('my_modal_2'),
          }).then((res) => {
            if (res.dismiss || res.isDismissed || res.isDenied) {
              this.landingForm.reset();
              this.partNumberList.set([]);
              window.location.reload();
            }
          });
        },
        error: (error) => {
          Swal.fire({
            icon: 'error',
            title: 'Error creating landing',
            timer: 1500,
            showConfirmButton: false,
            target: document.getElementById('my_modal_2'),
          });
          console.log(error);
        },
      });
    });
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
    this.landingForm.controls['partNumber'].reset();
    this.landingForm.controls['totalQuantity'].reset();
    this.landingForm.controls['unitPrice'].reset();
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

  deleteInvoice(order: string) {
    this.invoices.update((invoices) =>
      invoices.filter((invoices) => invoices.order !== order),
    );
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
        },
        error: (error) => {
          console.log(error);
          this.customerCatalog.set([]);
        },
      });
  }

  addInvoice(invoice: Invoice) {
    this.invoices.update((list) => [...list, invoice]);
  }
}
