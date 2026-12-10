import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITE_CONTENT } from '../i18n/content.data';
import { Locale, SiteContent } from '../i18n/content.model';
import { getUpcomingBusinessDays } from '../utils/schedule-dates';
import { RegionService } from './region.service';

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);
  private readonly regionService = inject(RegionService);

  readonly locale = signal<Locale>('en');

  readonly content = computed<SiteContent>(() => {
    const lang = this.locale();
    const region = this.regionService.region();
    const base = SITE_CONTENT[lang];
    const liveDays = getUpcomingBusinessDays(lang);

    if (region !== 'ma') {
      return {
        ...base,
        booking: {
          ...base.booking,
          scheduler: {
            ...base.booking.scheduler,
            days: liveDays,
          },
        },
      };
    }

    const maTierPrices: Record<'simple' | 'standard' | 'complex', string> =
      lang === 'fr'
        ? {
            simple: 'À partir de 2 500 DH',
            standard: 'À partir de 5 000 DH',
            complex: 'À partir de 8 000+ DH',
          }
        : {
            simple: 'Starting from 2,500 DH',
            standard: 'Starting from 5,000 DH',
            complex: 'Starting from 8,000+ DH',
          };

    const maSubtitle =
      lang === 'fr'
        ? 'Tarification transparente selon le projet • Zéro frais récurrents d’agence'
        : 'Transparent project-based pricing • Zero monthly charges';

    const maGoalOption =
      lang === 'fr'
        ? 'Réserver le Forfait Clé en Main (dès 2 500 DH • dès 7 Jours)'
        : 'Claim Turnkey Build Slot (Starting from 2,500 DH • 7+ Days)';

    return {
      ...base,
      pricing: {
        ...base.pricing,
        tiers: base.pricing.tiers.map((tier) => ({
          ...tier,
          price: maTierPrices[tier.id],
          priceSubtitle: maSubtitle,
        })),
      },
      booking: {
        ...base.booking,
        form: {
          ...base.booking.form,
          goalOptions: [maGoalOption, ...base.booking.form.goalOptions.slice(1)],
        },
        scheduler: {
          ...base.booking.scheduler,
          days: liveDays,
        },
      },
    };
  });

  constructor() {
    effect(() => {
      const current = this.locale();
      const copy = this.content();
      this.document.documentElement.lang = current;
      this.titleService.setTitle(copy.meta.title);
      this.metaService.updateTag({ name: 'description', content: copy.meta.description });
    });
  }

  toggle(): void {
    this.locale.update((lang) => (lang === 'en' ? 'fr' : 'en'));
  }

  setLocale(lang: Locale): void {
    this.locale.set(lang);
  }
}
