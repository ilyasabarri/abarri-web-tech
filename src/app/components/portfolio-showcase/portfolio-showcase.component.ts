import { Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-portfolio-showcase',
  standalone: true,
  templateUrl: './portfolio-showcase.component.html',
  styleUrl: './portfolio-showcase.component.scss',
})
export class PortfolioShowcaseComponent {
  private readonly langService = inject(LanguageService);
  readonly copy = computed(() => this.langService.content().portfolio);
}
