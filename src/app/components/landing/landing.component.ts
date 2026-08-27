import { Component, computed, inject, signal } from '@angular/core';
import { UpdateLanding } from './updateLanding/updateLanding';
import { CreateLanding } from './createLanding/createLanding';
import { LandingService } from '../../services/Landing.service';
import { DatePipe, NgClass } from '@angular/common';
import { PartNumberList } from './partNumberList/partNumberList';
import { CustomerService } from '../../services/Customer.service';
import { CustomerResponse } from '../../interface/Interfaces';
import {
  LandingInterface,
  LandingStage,
} from '../../interface/landing.interface';
import * as XLSX from 'xlsx';
import Swal from 'sweetalert2';
import { RouterLink } from '@angular/router';
import { UserStoreService } from '../../services/user-store.service';
import { ShowFileComponent } from './show-file/show-file.component';

@Component({
  selector: 'landing',
  standalone: true,
  imports: [
    UpdateLanding,
    CreateLanding,
    DatePipe,
    NgClass,
    PartNumberList,
    RouterLink,
    ShowFileComponent,
  ],
  templateUrl: './landing.component.html',
})
export class Landing {
  private landingService = inject(LandingService);
  private customerService = inject(CustomerService);
  private userStore = inject(UserStoreService);

  landings = signal<LandingInterface[]>([]);

  isLoading = signal<boolean>(false);
  selectedLandingId = signal<string | null>(null);
  selectedStageIndex = signal<number | null>(null);
  currentLanding = signal<LandingInterface | null>(null);
  userCustomers = signal<string[]>([]);
  currentStageId = signal<string>('');
  currentLandingId = signal<string>('');
  allCustomers = signal<CustomerResponse[]>([]);
  filterText = signal<string>('');
  selectedCustomer = signal<string | null>(null);
  selectedStage = signal<string>('');
  allStages = [
    'Collection',
    'Overland travel',
    'Origin customs crossing',
    'Oversea travel',
    'On customs agent warehouse',
    'Custom crossing',
    'On nacional transit to LML',
    'On LML warehouse',
    'On reception proccess',
    'Reception completed',
  ];

  storedCustomer = computed(() => this.userStore.user()?.customer!);

  isVantecUser = computed(() => this.userCustomers().includes('VANTEC'));
  isHOVOUser = computed(() => this.userCustomers().includes('HOVO'));
  allLandingsPartNumbers = computed(() =>
    this.landings().flatMap((landing) =>
      landing.invoices.flatMap((invoice) =>
        invoice.partNumbers.map((partNumber) => ({
          ...partNumber,
          order: invoice.order,
          landingID: landing.ID,
        })),
      ),
    ),
  );
  // isVantecUser = signal<boolean>(false);

  filteredLandings = computed(() => {
    const landings = this.landings();
    const text = this.filterText().toLowerCase();
    const customer = this.selectedCustomer();
    const stage = this.selectedStage();

    return landings.filter((landing) => {
      const matchesText = !text || landing.ID.toLowerCase().includes(text);

      const matchesCustomer = !customer || landing.customer === customer;

      const lastConfirmedStage = this.getLastConfirmedStageName(landing.stages);

      const matchesStage = !stage || lastConfirmedStage.stageName === stage;

      return matchesText && matchesCustomer && matchesStage;
    });
  });

  stageName = signal<string>('');

  ngOnInit() {
    let customer = localStorage.getItem('customer') ?? '';

    this.userCustomers.set(JSON.parse(customer) ?? []);

    this.isLoading.set(true);

    this.landingService.getLandings(this.userCustomers()).subscribe({
      next: (res: any) => {
        this.isLoading.set(false);

        this.landings.set(res);
      },
      error: (err) => {
        this.isLoading.set(false);

        console.error(err);
      },
    });

    if (this.isVantecUser()) {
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
    }
  }

  openUpdateStageModal(landing: any, stageIndex: number) {
    const stages = landing.stages;
    const stage = stages[stageIndex];

    if (!stage) return;

    if (stage.confirmationDate) {
      this.currentStageId.set(stage._id);
      this.currentLandingId.set(landing.ID);

      (document.getElementById('my_modal_7') as HTMLDialogElement)?.showModal();

      return;
    }

    if (!this.isVantecUser() && !this.isHOVOUser()) return;

    const nextAllowedIndex = this.getNextStageIndex(stages);

    if (stageIndex !== nextAllowedIndex) {
      return;
    }

    this.selectedLandingId.set(landing.ID);
    this.selectedStageIndex.set(stageIndex);
    this.stageName.set(stage.stageName);

    (document.getElementById('my_modal_1') as HTMLDialogElement)?.showModal();
  }

  getNextStageIndex(stages: any[]): number {
    const lastConfirmedIndex = stages
      .map((stage) => stage.confirmationDate !== null)
      .lastIndexOf(true);

    return lastConfirmedIndex + 1;
  }

  openPartNumberDetailModal(landing: LandingInterface) {
    this.currentLanding.set(landing);

    (document.getElementById('my_modal_5') as HTMLDialogElement)?.showModal();
  }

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
    const landings = this.landings() ?? [];

    Swal.fire({
      title: 'Confirmation',
      icon: 'question',
      text: 'Download information',
      showConfirmButton: true,
      showCancelButton: true,
      cancelButtonColor: '#a42a2a',
      confirmButtonColor: '#166534',
      confirmButtonText: 'Confirm',
    }).then((res) => {
      if (res.isConfirmed) {
        const result = landings.flatMap((landing) => {
          if (!landing.invoices?.length) return [];

          const stage = this.getLastConfirmedStageName(landing.stages);

          return this.allLandingsPartNumbers().map((pn) => ({
            ID: landing.ID,
            LandingType: landing.landingType,
            Customer: landing.customer,
            CurrentStage: stage.stageName,
            ConfirmationDate: stage.confirmationDate,
            PartNumber: pn.partNumber,
            SNP: pn.SNP,
            Boxes: pn.boxQuantity,
            TotalQuantity: pn.totalParts,
          }));
        });

        if (!result.length) {
          console.warn('No data to export');
          return;
        }

        const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(result);

        const workbook: XLSX.WorkBook = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(workbook, worksheet, 'Landings');

        XLSX.writeFile(
          workbook,
          `Landings_${new Date().toISOString().slice(0, 10)}.xlsx`,
        );
      }
    });
  }
}
