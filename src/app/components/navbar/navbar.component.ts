import { isPlatformBrowser } from '@angular/common';
import { Component, HostListener, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';
import { LanguageToggleComponent } from '../language-toggle/language-toggle.component';
import { ThemeToggleComponent } from '../theme-toggle/theme-toggle.component';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, ThemeToggleComponent, LanguageToggleComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  private readonly platformId = inject(PLATFORM_ID);
  readonly langService = inject(LanguageService);
  readonly content = computed(() => this.langService.content().nav);
  readonly mobileMenuOpen = signal(false);
  readonly headerHidden = signal(false);
  readonly isScrolled = signal(false);

  private lastScrollY = 0;

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const currentY = Math.max(0, window.scrollY || document.documentElement.scrollTop || 0);
    this.isScrolled.set(currentY > 24);

    if (this.mobileMenuOpen() || currentY <= 80) {
      this.headerHidden.set(false);
      this.lastScrollY = currentY;
      return;
    }

    const delta = currentY - this.lastScrollY;
    if (delta > 6) {
      // Scrolling down -> tuck floating header out of the way
      this.headerHidden.set(true);
    } else if (delta < -6) {
      // Scrolling upwards -> pop header back into view
      this.headerHidden.set(false);
    }

    this.lastScrollY = currentY;
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
    if (this.mobileMenuOpen()) {
      this.headerHidden.set(false);
    }
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
