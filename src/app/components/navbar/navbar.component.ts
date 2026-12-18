import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  Component,
  HostListener,
  PLATFORM_ID,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';
import { LanguageToggleComponent } from '../language-toggle/language-toggle.component';
import { ThemeToggleComponent } from '../theme-toggle/theme-toggle.component';

interface StudioMenuItem {
  num: string;
  fragment?: string;
  route?: string;
  label: string;
  tag: string;
  summary: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, ThemeToggleComponent, LanguageToggleComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  readonly langService = inject(LanguageService);

  readonly content = computed(() => this.langService.content().nav);
  readonly isFr = computed(() => this.langService.locale() === 'fr');
  readonly mobileMenuOpen = signal(false);
  readonly headerHidden = signal(false);
  readonly isScrolled = signal(false);
  readonly hoveredIndex = signal(0);

  readonly menuItems = computed<StudioMenuItem[]>(() => {
    const links = this.content().links;
    const fr = this.isFr();
    return [
      {
        num: '01',
        fragment: 'top',
        label: fr ? 'Accueil' : 'Home',
        tag: fr ? 'VUE SYSTÈME' : 'SYSTEM OVERVIEW',
        summary: fr
          ? 'Plateformes sur mesure haute conversion et systèmes de réservation livrés dès 7 jours.'
          : 'Custom conversion platforms, live telemetry dashboards, and 7+ day sprint delivery.',
      },
      {
        num: '02',
        fragment: 'architecture',
        label: fr ? 'Architecture' : 'Architecture',
        tag: fr ? 'ANALYSE DE CONVERSION' : 'REVENUE ARCHITECTURE',
        summary: fr
          ? 'Pourquoi les sites vitrines classiques perdent des clients face à notre stack Angular.'
          : 'Side-by-side comparison: static brochure leaks vs. the ABARRI automated conversion stack.',
      },
      {
        num: '03',
        fragment: 'live-systems',
        label: links.liveSystems,
        tag: fr ? 'PROTOTYPES INTERACTIFS' : 'INTERACTIVE PROTOTYPES',
        summary: fr
          ? 'Testez en direct nos tunnels de réservation, calculateurs de devis et workflows CRM.'
          : 'Test live booking engines, instant quote calculators, and automated SMS/CRM flows firsthand.',
      },
      {
        num: '04',
        fragment: 'work',
        label: links.work,
        tag: fr ? 'ARCHIVE SÉLECTIONNÉE' : 'SELECTED ARCHIVE',
        summary: fr
          ? 'Études de cas en production : Taha El Maanaoui Studio, BelleVoeu, Medade Travel & North.'
          : 'Production client builds across creative studios, luxury e-commerce, and global services.',
      },
      {
        num: '05',
        fragment: 'process',
        label: links.process,
        labelShort: links.process,
        tag: fr ? 'EXÉCUTION SPRINT' : '7+ DAY EXECUTION',
        summary: fr
          ? 'Du prototype interactif Jour 1 au déploiement cloud complet avec 100 % du code source.'
          : 'From Day-1 interactive prototype to full production handover and 100% code ownership.',
      },
      {
        num: '06',
        fragment: 'pricing',
        label: links.pricing,
        tag: fr ? 'TARIFICATION TRANSPARENTE' : 'FLAT-FEE PACKAGES',
        summary: fr
          ? 'Tarifs uniques clairs sans abonnement mensuel d’agence — Simple, Standard ou Complexe.'
          : 'Transparent one-time investments with zero monthly retainers — Simple, Standard, or Complex.',
      },
      {
        num: '07',
        route: '/start-a-project',
        label: fr ? 'Démarrer un Projet' : 'Start a Project',
        tag: fr ? 'CRÉNEAU DÉCOUVERTE' : 'DIRECT BOOKING',
        summary: fr
          ? 'Configurez votre architecture, estimez votre sprint et réservez votre appel de 15 minutes.'
          : 'Configure your architecture, estimate your sprint scope, and book a 15-minute discovery call.',
      },
    ] as StudioMenuItem[];
  });

  readonly activeMenuItem = computed(
    () => this.menuItems()[this.hoveredIndex()] ?? this.menuItems()[0]
  );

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
    if (delta > 8) {
      this.headerHidden.set(true);
    } else if (delta < -6) {
      this.headerHidden.set(false);
    }

    this.lastScrollY = currentY;
  }

  @HostListener('window:keydown.escape')
  onEscape(): void {
    if (this.mobileMenuOpen()) {
      this.closeMobileMenu();
    }
  }

  toggleMobileMenu(): void {
    const next = !this.mobileMenuOpen();
    this.mobileMenuOpen.set(next);
    this.hoveredIndex.set(0);
    if (next) {
      this.headerHidden.set(false);
    }
    this.syncBodyLock(next);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
    this.syncBodyLock(false);
  }

  private syncBodyLock(locked: boolean): void {
    if (isPlatformBrowser(this.platformId)) {
      this.document.body.style.overflow = locked ? 'hidden' : '';
    }
  }
}
