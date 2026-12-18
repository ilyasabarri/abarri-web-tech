import { isPlatformBrowser } from '@angular/common';
import { Injectable, NgZone, PLATFORM_ID, afterNextRender, computed, inject, signal } from '@angular/core';
import { getDialCodeForCountry } from '../utils/phone-dial-codes';

export type PricingRegion = 'intl' | 'ma';

const MOROCCO_TIMEZONES = new Set(['Africa/Casablanca', 'Africa/El_Aaiun']);

@Injectable({
  providedIn: 'root',
})
export class RegionService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly ngZone = inject(NgZone);

  readonly region = signal<PricingRegion>('intl');
  readonly countryCode = signal<string>('');
  readonly isAutoDetectedMa = signal<boolean>(false);

  readonly defaultDialCode = computed(() => {
    const region = this.region();
    const country = this.countryCode();
    if (region === 'ma') {
      return '+212';
    }
    if (country && country !== 'MA') {
      return getDialCodeForCountry(country, 'intl');
    }
    return '+1';
  });

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.initRegion();
    }
  }

  setRegion(next: PricingRegion): void {
    this.region.set(next);
    this.isAutoDetectedMa.set(next === 'ma');
  }

  setCountryCode(code: string): void {
    this.countryCode.set(code.trim().toUpperCase());
  }

  private initRegion(): void {
    try {
      const params = new URLSearchParams(window.location.search);
      const queryCountry = (params.get('country') ?? params.get('region') ?? '').trim().toUpperCase();
      if (queryCountry === 'MA') {
        this.setCountryCode('MA');
        this.setRegion('ma');
        return;
      }
      if (queryCountry === 'INTL' || queryCountry === 'GLOBAL') {
        this.setCountryCode('US');
        this.setRegion('intl');
        return;
      }
      if (/^[A-Z]{2}$/.test(queryCountry)) {
        this.setCountryCode(queryCountry);
        this.setRegion('intl');
        return;
      }

      // Immediate zero-flash timezone check before async IP lookup completes
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz && MOROCCO_TIMEZONES.has(tz)) {
        this.setCountryCode('MA');
        this.setRegion('ma');
      }
    } catch {
      // Continue to IP lookup
    }

    this.ngZone.runOutsideAngular(() => {
      void this.detectVisitorCountry();
    });
  }

  private async detectVisitorCountry(): Promise<void> {
    const country = await this.firstCountryFromProviders([
      'https://get.geojs.io/v1/ip/country.json',
      'https://ipwho.is/',
    ]);

    if (!country) {
      return;
    }

    const upper = country.trim().toUpperCase();
    this.setCountryCode(upper);
    this.setRegion(upper === 'MA' ? 'ma' : 'intl');
  }

  private async firstCountryFromProviders(urls: string[]): Promise<string | null> {
    try {
      const promises = urls.map(async (url) => {
        const code = await this.fetchCountryCode(url);
        if (!code || !/^[A-Z]{2}$/i.test(code.trim())) {
          throw new Error('No country');
        }
        return code.trim().toUpperCase();
      });
      return await Promise.any(promises);
    } catch {
      return null;
    }
  }

  private async fetchCountryCode(url: string): Promise<string | null> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    try {
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) {
        return null;
      }
      const data = (await response.json()) as {
        country?: string;
        country_code?: string;
        success?: boolean;
      };
      if (data.success === false) {
        return null;
      }
      const raw = data.country ?? data.country_code;
      return typeof raw === 'string' ? raw : null;
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
    }
  }
}
