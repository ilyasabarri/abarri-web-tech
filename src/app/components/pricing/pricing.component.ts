import { Component, computed, inject, output } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';

export type PlanTierId = 'simple' | 'standard' | 'complex';

@Component({
  selector: 'app-pricing',
  standalone: true,
  templateUrl: './pricing.component.html',
  styleUrl: './pricing.component.scss',
})
export class PricingComponent {
  private readonly langService = inject(LanguageService);

  readonly copy = computed(() => this.langService.content().pricing);
  readonly claimSlot = output<PlanTierId>();

  onSelectTier(tierId: PlanTierId): void {
    this.claimSlot.emit(tierId);
  }
}
