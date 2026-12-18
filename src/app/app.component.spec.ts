import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { AppComponent } from './app.component';
import { routes } from './app.routes';
import { LanguageService } from './core/services/language.service';
import { RegionService } from './core/services/region.service';
import { ThemeService } from './core/services/theme.service';
import { getUpcomingBusinessDays } from './core/utils/schedule-dates';
import { AdminComponent } from './pages/admin/admin.component';
import { HomeComponent } from './pages/home/home.component';
import { StartProjectComponent } from './pages/start-project/start-project.component';

describe('App & HomeComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent, HomeComponent, StartProjectComponent, AdminComponent],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the root app shell', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the EN hero headline and $1,199 pricing by default for international visitors', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    const regionService = TestBed.inject(RegionService);
    regionService.setRegion('intl');
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Digital Systems');
    expect(compiled.querySelector('h1')?.textContent).toContain('That Convert');
    expect(compiled.textContent).toContain('$1,199 before tax');
    expect(compiled.textContent).toContain('$1,499 before tax');
    expect(compiled.textContent).toContain('$1,999 before tax');
    expect(compiled.textContent).toContain('30% advance');
    expect(compiled.textContent).toContain('3D');
    expect(compiled.textContent).toContain('abarri.ilyas@gmail.com');
  });

  it('should keep $1,199 pricing in French for international visitors', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    const langService = TestBed.inject(LanguageService);
    const regionService = TestBed.inject(RegionService);
    regionService.setRegion('intl');
    langService.setLocale('fr');
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Systèmes Digitaux');
    expect(compiled.querySelector('h1')?.textContent).toContain('Qui Convertissent');
    expect(compiled.textContent).toContain('$1,199 HT');
  });

  it('should show Starting from 2,500 DH, 5,000 DH, and 8,000 DH (no $) when visitor region is Morocco', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    const regionService = TestBed.inject(RegionService);
    regionService.setRegion('ma');
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const pricingText = compiled.querySelector('#pricing')?.textContent ?? '';
    expect(compiled.querySelector('.region-switch')).toBeNull();
    expect(pricingText).toContain('Starting from 2,500 DH before tax');
    expect(pricingText).toContain('Starting from 5,000 DH before tax');
    expect(pricingText).toContain('Starting from 8,000 DH before tax');
    expect(pricingText).not.toContain('$');
  });

  it('should render all 4 client showcase websites', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const workSection = compiled.querySelector('#work')?.textContent ?? '';
    expect(workSection).toContain('BelleVoeu');
    expect(workSection).toContain('Medade Travel');
    expect(workSection).toContain('Taha El Maanaoui');
    expect(workSection).toContain('North Creative Agency');
  });

  it('should open the interactive demo modal when a demo is triggered', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    const home = fixture.componentInstance;
    home.openDemoModal('dental');
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('[role="dialog"]')?.textContent).toContain(
      '60-Second Patient Booking Flow'
    );
  });

  it('should render the unified inquiry+booking form on /start-a-project and keep home clean', () => {
    const homeFixture = TestBed.createComponent(HomeComponent);
    homeFixture.detectChanges();
    const homeEl = homeFixture.nativeElement as HTMLElement;
    expect(homeEl.querySelector('#booking form')).toBeNull();
    expect(homeEl.querySelector('a[href^="/start-a-project"]')).toBeTruthy();

    const fixture = TestBed.createComponent(StartProjectComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('#booking form').length).toBe(1);
    const goalSelect = compiled.querySelector('#lead-goal') as HTMLSelectElement | null;
    const urlInput = compiled.querySelector('#lead-url') as HTMLInputElement | null;
    const notesInput = compiled.querySelector('#lead-notes') as HTMLTextAreaElement | null;
    const phoneInput = compiled.querySelector('#lead-phone') as HTMLInputElement | null;
    const phoneCodeInput = compiled.querySelector('#lead-phone-code') as HTMLInputElement | null;
    expect(goalSelect?.value).toBe('');
    expect(urlInput?.required).toBeFalse();
    expect(notesInput?.required).toBeTrue();
    expect(phoneInput?.required).toBeTrue();
    expect(phoneCodeInput?.required).toBeTrue();
    fixture.componentInstance.selectedPlanId.set('complex');
    fixture.detectChanges();
    expect(compiled.querySelector('.blueprint-card__val')?.textContent).toContain('Complex');
  });

  it('should update phone + prefix by detected location while allowing free manual edit', async () => {
    const fixture = TestBed.createComponent(StartProjectComponent);
    const regionService = TestBed.inject(RegionService);
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const codeInput = compiled.querySelector('#lead-phone-code') as HTMLInputElement;
    expect(codeInput).toBeTruthy();

    regionService.setCountryCode('FR');
    regionService.setRegion('intl');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(codeInput.value).toBe('+33');

    regionService.setCountryCode('MA');
    regionService.setRegion('ma');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(codeInput.value).toBe('+212');

    // Manual override must not be overwritten by later region changes
    codeInput.value = '+44';
    codeInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    await fixture.whenStable();
    expect(codeInput.value).toBe('+44');

    regionService.setCountryCode('US');
    regionService.setRegion('intl');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(codeInput.value).toBe('+44');

    const dialOptions = compiled.querySelectorAll('#phone-dial-presets option');
    expect(dialOptions.length).toBeGreaterThan(150);
  });

  it('should render the /admin dashboard component', () => {
    const fixture = TestBed.createComponent(AdminComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('ABARRI WEB TECH • Admin');
  });

  it('should default to dark theme and toggle dark and light theme classes on documentElement', () => {
    localStorage.removeItem('awt_theme');
    const fixture = TestBed.createComponent(HomeComponent);
    const themeService = TestBed.inject(ThemeService);
    fixture.detectChanges();
    expect(themeService.theme()).toBe('dark');
    expect(document.documentElement.classList.contains('theme-light')).toBeFalse();

    themeService.setTheme('light');
    fixture.detectChanges();
    expect(document.documentElement.classList.contains('theme-light')).toBeTrue();

    themeService.setTheme('dark');
    fixture.detectChanges();
    expect(document.documentElement.classList.contains('theme-light')).toBeFalse();
  });

  it('should toggle animated language switch between EN and FR', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    const langService = TestBed.inject(LanguageService);
    langService.setLocale('en');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const langSwitch = compiled.querySelector('button.lang-toggle') as HTMLButtonElement | null;
    expect(langSwitch).toBeTruthy();
    expect(langSwitch?.getAttribute('aria-checked')).toBe('false');
    expect(langSwitch?.classList.contains('is-fr')).toBeFalse();

    langSwitch?.click();
    fixture.detectChanges();
    expect(langService.locale()).toBe('fr');
    expect(langSwitch?.getAttribute('aria-checked')).toBe('true');
    expect(langSwitch?.classList.contains('is-fr')).toBeTrue();
  });

  it('should generate 4 future business days dynamically from new Date() without weekends', () => {
    const thursday = new Date(2026, 11, 10); // Dec 10, 2026 (Thu)
    const enDays = getUpcomingBusinessDays('en', 4, thursday);
    expect(enDays.map((d) => d.isoDate)).toEqual([
      '2026-12-11',
      '2026-12-14',
      '2026-12-15',
      '2026-12-16',
    ]);
    expect(enDays.map((d) => `${d.label} ${d.date}`)).toEqual([
      'Fri Dec 11',
      'Mon Dec 14',
      'Tue Dec 15',
      'Wed Dec 16',
    ]);

    const frDays = getUpcomingBusinessDays('fr', 4, thursday);
    expect(frDays.map((d) => `${d.label} ${d.date}`)).toEqual([
      'Ven 11 Déc',
      'Lun 14 Déc',
      'Mar 15 Déc',
      'Mer 16 Déc',
    ]);

    // Verify rendered scheduler always uses future dates relative to today
    const now = new Date();
    const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    const langService = TestBed.inject(LanguageService);
    const renderedDays = langService.content().booking.scheduler.days;
    expect(renderedDays.length).toBe(4);
    for (const day of renderedDays) {
      expect(day.isoDate > todayIso).toBeTrue();
    }
  });

  it('should render footer legal links and serve Privacy Policy, Terms of Service, and Refund Policy routes', async () => {
    const homeFixture = TestBed.createComponent(HomeComponent);
    homeFixture.detectChanges();
    const homeEl = homeFixture.nativeElement as HTMLElement;
    expect(homeEl.querySelector('a[href="/privacy-policy"]')?.textContent).toContain('Privacy Policy');
    expect(homeEl.querySelector('a[href="/terms-of-service"]')?.textContent).toContain('Terms of Service');
    expect(homeEl.querySelector('a[href="/refund-policy"]')?.textContent).toContain('Refund Policy');

    const appFixture = TestBed.createComponent(AppComponent);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/privacy-policy');
    appFixture.detectChanges();
    expect((appFixture.nativeElement as HTMLElement).querySelector('h1')?.textContent).toContain('Privacy Policy');

    await router.navigateByUrl('/terms-of-service');
    appFixture.detectChanges();
    const termsEl = appFixture.nativeElement as HTMLElement;
    expect(termsEl.querySelector('h1')?.textContent).toContain('Terms of Service');
    expect(termsEl.textContent).toContain('30%');

    await router.navigateByUrl('/refund-policy');
    appFixture.detectChanges();
    const refundEl = appFixture.nativeElement as HTMLElement;
    expect(refundEl.querySelector('h1')?.textContent).toContain('Refund Policy');
    expect(refundEl.textContent).toContain('30%');
  });
});
