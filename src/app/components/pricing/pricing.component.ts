import { Component, computed, inject, output } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { RegionService } from '../../core/services/region.service';

export type PlanTierId = 'simple' | 'standard' | 'complex';

@Component({
  selector: 'app-pricing',
  standalone: true,
  templateUrl: './pricing.component.html',
  styleUrl: './pricing.component.scss',
})
export class PricingComponent {
  private readonly langService = inject(LanguageService);
  private readonly regionService = inject(RegionService);

  readonly copy = computed(() => this.langService.content().pricing);
  readonly locale = this.langService.locale;
  readonly region = this.regionService.region;
  readonly claimSlot = output<PlanTierId>();

  setRegion(next: 'intl' | 'ma'): void {
    this.regionService.setRegion(next);
  }

  onSelectTier(tierId: PlanTierId): void {
    this.claimSlot.emit(tierId);
  }
}
