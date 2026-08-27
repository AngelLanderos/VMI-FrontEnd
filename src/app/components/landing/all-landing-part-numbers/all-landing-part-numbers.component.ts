import { Component, computed, inject, signal } from '@angular/core';
import { LandingService } from '../../../services/Landing.service';
import { CustomerService } from '../../../services/Customer.service';
import { CustomerResponse } from '../../../interface/Interfaces';
import { LandingInterface } from '../../../interface/landing.interface';
import { RouterLink } from '@angular/router';
import { UserStoreService } from '../../../services/user-store.service';

@Component({
  selector: 'app-all-landing-part-numbers',
  imports: [RouterLink],
  templateUrl: './all-landing-part-numbers.component.html',
})
export class AllLandingPartNumbers {
  private userStore = inject(UserStoreService);
  landingService = inject(LandingService);
  customerService = inject(CustomerService);
  userCustomers = signal<string[]>([]);
  filterText = signal<string>('');
  landings = signal<LandingInterface[]>([]);
  allCustomers = signal<CustomerResponse[]>([]);
  storedCustomer = computed(() => this.userStore.user()?.customer!);

  allLandingsPartNumbers = computed(() =>
    this.landings().flatMap((landing) =>
      landing.invoices.flatMap((invoice) =>
        invoice.partNumbers.map((partNumber) => ({
          ...partNumber,
        landingId: landing.ID,
        customer: landing.customer,
        })),
      ),
    ),
  );

  isVantecUser = computed(() => this.userCustomers().includes('VANTEC'));
  filteredPartNumber = computed(() => {
    const partNumbers = this.allLandingsPartNumbers();
    const text = this.filterText().toLowerCase();

    return partNumbers.filter((partNumber) => {
      const matchesText =
        !text || partNumber.partNumber.toLowerCase().includes(text);

      return matchesText;
    });
  });

  ngOnInit() {
    this.userCustomers.set(this.storedCustomer() ?? []);

    this.landingService.getLandings(this.userCustomers()).subscribe({
      next: (res: any) => {
        this.landings.set(res);
      },
      error: (err) => console.error(err),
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
}
