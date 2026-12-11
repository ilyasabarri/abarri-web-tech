import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { getDialCodeForCountry } from '../utils/phone-dial-codes';

export type PricingRegion = 'intl' | 'ma';

const STORAGE_KEY = 'awt_pricing_region';
const COUNTRY_STORAGE_KEY = 'awt_visitor_country';

@Injectable({
  providedIn: 'root',
})
export class RegionService {
  private readonly platformId = inject(PLATFORM_ID);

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
    if (isPlatformBrowser(this.platformId)) {
      try {
        sessionStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage restrictions
      }
    }
  }

  setCountryCode(code: string): void {
    const normalized = code.trim().toUpperCase();
    this.countryCode.set(normalized);
    if (isPlatformBrowser(this.platformId)) {
      try {
        sessionStorage.setItem(COUNTRY_STORAGE_KEY, normalized);
      } catch {
        // Ignore storage restrictions
      }
    }
  }

  toggleRegion(): void {
    this.setRegion(this.region() === 'ma' ? 'intl' : 'ma');
  }

  private initRegion(): void {
    try {
      const params = new URLSearchParams(window.location.search);
      const queryCountry = (params.get('country') ?? params.get('region') ?? '').trim().toUpperCase();
      if (queryCountry === 'MA') {
        this.isAutoDetectedMa.set(true);
        this.setCountryCode('MA');
        this.setRegion('ma');
        return;
      }
      if (queryCountry === 'INTL' || queryCountry === 'GLOBAL') {
        this.isAutoDetectedMa.set(false);
        this.setCountryCode('US');
        this.setRegion('intl');
        return;
      }
      if (/^[A-Z]{2}$/.test(queryCountry)) {
        this.isAutoDetectedMa.set(false);
        this.setCountryCode(queryCountry);
        this.setRegion('intl');
        return;
      }

      const cachedCountry = sessionStorage.getItem(COUNTRY_STORAGE_KEY);
      if (cachedCountry && /^[A-Z]{2}$/.test(cachedCountry)) {
        this.countryCode.set(cachedCountry);
      }

      const cached = sessionStorage.getItem(STORAGE_KEY);
      if (cached === 'ma' || cached === 'intl') {
        this.region.set(cached);
        this.isAutoDetectedMa.set(cached === 'ma');
        if (this.countryCode()) {
          return;
        }
      }
    } catch {
      // Continue to network lookup if storage/query fails
    }

    void this.detectVisitorCountry();
  }

  private async detectVisitorCountry(): Promise<void> {
    const country =
      (await this.fetchCountryCode('https://api.country.is/')) ??
      (await this.fetchCountryCode('https://get.geojs.io/v1/ip/country.json'));

    if (!country) {
      return;
    }

    const upper = country.trim().toUpperCase();
    this.setCountryCode(upper);

    const cached = this.readCachedRegion();
    if (!cached) {
      const detected: PricingRegion = upper === 'MA' ? 'ma' : 'intl';
      this.isAutoDetectedMa.set(detected === 'ma');
      this.setRegion(detected);
    }
  }

  private readCachedRegion(): PricingRegion | null {
    try {
      const value = sessionStorage.getItem(STORAGE_KEY);
      return value === 'ma' || value === 'intl' ? value : null;
    } catch {
      return null;
    }
  }

  private async fetchCountryCode(url: string): Promise<string | null> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    try {
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) {
        return null;
      }
      const data = (await response.json()) as { country?: string };
      return typeof data.country === 'string' ? data.country : null;
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
    }
  }
}
