import { Component, computed, inject, output } from '@angular/core';
import { DemoIndustryId } from '../../core/i18n/content.model';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-live-demos',
  standalone: true,
  templateUrl: './live-demos.component.html',
  styleUrl: './live-demos.component.scss',
})
export class LiveDemosComponent {
  private readonly langService = inject(LanguageService);
  readonly copy = computed(() => this.langService.content().demos);
  readonly isFr = computed(() => this.langService.locale() === 'fr');
  readonly openDemo = output<DemoIndustryId>();
}
