import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';

export type PricingRegion = 'intl' | 'ma';

const STORAGE_KEY = 'awt_pricing_region';

@Injectable({
  providedIn: 'root',
})
export class RegionService {
  private readonly platformId = inject(PLATFORM_ID);

  readonly region = signal<PricingRegion>('intl');
  readonly isAutoDetectedMa = signal<boolean>(false);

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

  toggleRegion(): void {
    this.setRegion(this.region() === 'ma' ? 'intl' : 'ma');
  }

  private initRegion(): void {
    try {
      const params = new URLSearchParams(window.location.search);
      const queryCountry = (params.get('country') ?? params.get('region') ?? '').trim().toUpperCase();
      if (queryCountry === 'MA') {
        this.isAutoDetectedMa.set(true);
        this.setRegion('ma');
        return;
      }
      if (queryCountry === 'INTL' || queryCountry === 'US' || queryCountry === 'GLOBAL') {
        this.isAutoDetectedMa.set(false);
        this.setRegion('intl');
        return;
      }

      const cached = sessionStorage.getItem(STORAGE_KEY);
      if (cached === 'ma' || cached === 'intl') {
        this.region.set(cached);
        this.isAutoDetectedMa.set(cached === 'ma');
        return;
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

    const detected: PricingRegion = country.toUpperCase() === 'MA' ? 'ma' : 'intl';
    this.isAutoDetectedMa.set(detected === 'ma');
    this.setRegion(detected);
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
