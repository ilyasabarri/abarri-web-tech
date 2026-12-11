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
            simple: 'À partir de 2 500 DH HT',
            standard: 'À partir de 5 000 DH HT',
            complex: 'À partir de 8 000 DH HT',
          }
        : {
            simple: 'Starting from 2,500 DH before tax',
            standard: 'Starting from 5,000 DH before tax',
            complex: 'Starting from 8,000 DH before tax',
          };

    const maSubtitle =
      lang === 'fr'
        ? 'Tarification selon le projet • 30 % d’acompte • Zéro frais récurrents d’agence'
        : 'Transparent project-based pricing • 30% advance • Zero monthly charges';

    const maPaymentNote =
      lang === 'fr'
        ? '30 % d’acompte au démarrage du projet, 70 % à la livraison • Virement bancaire ou règlement en Dirhams Marocains (DH).'
        : '30% advance to start your build, remaining 70% upon delivery • Local bank transfer or invoicing in Moroccan Dirhams (DH).';

    return {
      ...base,
      pricing: {
        ...base.pricing,
        paymentNote: maPaymentNote,
        tiers: base.pricing.tiers.map((tier) => ({
          ...tier,
          price: maTierPrices[tier.id],
          priceSubtitle: maSubtitle,
        })),
      },
      booking: {
        ...base.booking,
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
