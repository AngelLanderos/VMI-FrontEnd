import { Component, effect, inject, input, signal } from '@angular/core';
import { LandingService } from '../../../services/Landing.service';
import {
  LandingInterface,
  LandingStage,
  LandingPartNumberResponse,
} from '../../../interface/landing.interface';
import { CatalogService } from '../../../services/Catalog.service';
import * as XLSX from 'xlsx';
import Swal from 'sweetalert2';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'part-number-list',
  imports: [CurrencyPipe],
  templateUrl: './partNumberList.html',
})
export class PartNumberList {
  private landingService = inject(LandingService);

  currentLanding = input.required<LandingInterface | null>();

  landingPartNumbers = signal<LandingPartNumberResponse[]>([]);
  isLoading = signal(false);

  landingPartNumberEffect = effect(() => {
    const id = this.currentLanding()?.ID;

    if (!id) return;

    this.isLoading.set(true);

    this.landingService.getLandingPartNumberInformation(id).subscribe({
      next: (res) => {
        this.landingPartNumbers.set(res);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error(error);
        this.isLoading.set(false);
      },
    });
  });

  getLastConfirmedStageName(stages: LandingStage[]): {
    stageName: string | null;
    confirmationDate: Date | undefined;
  } {
    let lastConfirmed: LandingStage | null = null;

    for (const stage of stages) {
      if (!stage.confirmationDate) continue;

      if (
        !lastConfirmed ||
        new Date(stage.confirmationDate) >
          new Date(lastConfirmed.confirmationDate!)
      ) {
        lastConfirmed = stage;
      }
    }

    return {
      stageName: lastConfirmed?.stageName ?? null,
      confirmationDate: lastConfirmed?.confirmationDate,
    };
  }

  exportData() {
    Swal.fire({
      title: 'Confirmation',
      icon: 'question',
      text: 'Download information',
      showConfirmButton: true,
      showCancelButton: true,
      cancelButtonColor: '#a42a2a',
      confirmButtonColor: '#166534',
      confirmButtonText: 'Confirm',
      target: document.getElementById('my_modal_5'),
    }).then((res) => {
      if (res.isConfirmed) {
        const landing = this.currentLanding()!;

        console.log(landing.invoices);
        const stage = this.getLastConfirmedStageName(landing.stages);

        const dataToExport = landing.invoices.flatMap((invoice) =>
          invoice.partNumbers.flatMap((partNumber) => ({
            ID: landing.ID,
            LandingType: landing.landingType,
            Customer: landing.customer,
            CurrentStage: stage.stageName,
            ConfirmationDate: stage.confirmationDate,
            PartNumber: partNumber.partNumber,
            SNP: partNumber.SNP,
            Boxes: partNumber.boxQuantity,
            TotalQuantity: partNumber.totalParts,
            UnitPrice: partNumber.unitPrice,
            Total: partNumber.totalParts * partNumber.unitPrice,
            Invoice: invoice.order,
          })),
        );

        console.log(dataToExport);

        if (!dataToExport.length) {
          console.warn('No data to export');
          return;
        }

        const worksheet: XLSX.WorkSheet =
          XLSX.utils.json_to_sheet(dataToExport);

        const workbook: XLSX.WorkBook = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(workbook, worksheet, 'Landing');

        XLSX.writeFile(
          workbook,
          `Landing_${new Date().toISOString().slice(0, 10)}.xlsx`,
        );
      }
    });
  }
}
