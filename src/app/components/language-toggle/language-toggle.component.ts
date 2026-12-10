import { Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-language-toggle',
  standalone: true,
  templateUrl: './language-toggle.component.html',
  styleUrl: './language-toggle.component.scss',
})
export class LanguageToggleComponent {
  private readonly langService = inject(LanguageService);

  readonly locale = this.langService.locale;
  readonly isFr = computed(() => this.locale() === 'fr');
  readonly ariaLabel = computed(() => this.langService.content().nav.toggleLabel);

  onToggle(): void {
    this.langService.toggle();
  }
}
