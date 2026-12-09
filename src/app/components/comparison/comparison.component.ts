import { Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-comparison',
  standalone: true,
  templateUrl: './comparison.component.html',
  styleUrl: './comparison.component.scss',
})
export class ComparisonComponent {
  private readonly langService = inject(LanguageService);
  readonly copy = computed(() => this.langService.content().comparison);
}
