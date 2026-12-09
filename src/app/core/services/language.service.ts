import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITE_CONTENT } from '../i18n/content.data';
import { Locale, SiteContent } from '../i18n/content.model';

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);

  readonly locale = signal<Locale>('en');
  readonly content = computed<SiteContent>(() => SITE_CONTENT[this.locale()]);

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
