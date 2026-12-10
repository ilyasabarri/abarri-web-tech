import { Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  templateUrl: './theme-toggle.component.html',
  styleUrl: './theme-toggle.component.scss',
})
export class ThemeToggleComponent {
  private readonly themeService = inject(ThemeService);
  private readonly langService = inject(LanguageService);

  readonly isLight = computed(() => this.themeService.theme() === 'light');

  readonly ariaLabel = computed(() => {
    const fr = this.langService.locale() === 'fr';
    if (this.isLight()) {
      return fr ? 'Passer au mode sombre' : 'Switch to dark mode';
    }
    return fr ? 'Passer au mode clair' : 'Switch to light mode';
  });

  onToggle(event: MouseEvent): void {
    this.themeService.toggle(event);
  }
}
