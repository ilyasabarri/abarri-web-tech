import { Component, signal } from '@angular/core';
import { BookingContactComponent } from '../../components/booking-contact/booking-contact.component';
import { ComparisonComponent } from '../../components/comparison/comparison.component';
import { DemoModalComponent } from '../../components/demo-modal/demo-modal.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { HeroComponent } from '../../components/hero/hero.component';
import { LiveDemosComponent } from '../../components/live-demos/live-demos.component';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { ParentCompanyComponent } from '../../components/parent-company/parent-company.component';
import { PortfolioShowcaseComponent } from '../../components/portfolio-showcase/portfolio-showcase.component';
import { PricingComponent } from '../../components/pricing/pricing.component';
import { SprintProcessComponent } from '../../components/sprint-process/sprint-process.component';
import { DemoIndustryId } from '../../core/i18n/content.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    ComparisonComponent,
    LiveDemosComponent,
    PortfolioShowcaseComponent,
    ParentCompanyComponent,
    SprintProcessComponent,
    PricingComponent,
    BookingContactComponent,
    FooterComponent,
    DemoModalComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  readonly activeDemo = signal<DemoIndustryId | null>(null);
  readonly claimTrigger = signal<number>(0);

  openDemoModal(id: DemoIndustryId): void {
    this.activeDemo.set(id);
  }

  closeDemoModal(): void {
    this.activeDemo.set(null);
  }

  onClaimSlot(): void {
    this.claimTrigger.update((n) => n + 1);
  }
}
