import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { LanguageService } from './core/services/language.service';
import { RegionService } from './core/services/region.service';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the EN hero headline and $1,200 pricing by default for international visitors', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const regionService = TestBed.inject(RegionService);
    regionService.setRegion('intl');
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Custom Booking Websites & Automated Lead Systems Starting From 7 Days.'
    );
    expect(compiled.textContent).toContain('$1,200');
  });

  it('should keep $1,200 pricing in French for international visitors', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const langService = TestBed.inject(LanguageService);
    const regionService = TestBed.inject(RegionService);
    regionService.setRegion('intl');
    langService.setLocale('fr');
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Sites de Réservation Sur Mesure & Systèmes de Leads Automatisés dès 7 Jours.'
    );
    expect(compiled.textContent).toContain('$1,200');
  });

  it('should show Starting from 2,500 DH when visitor region is Morocco', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const regionService = TestBed.inject(RegionService);
    regionService.setRegion('ma');
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Starting from 2,500 DH');
  });

  it('should render all 4 client showcase websites', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const workSection = compiled.querySelector('#work')?.textContent ?? '';
    expect(workSection).toContain('Supreme Toiture');
    expect(workSection).toContain('Kesh Majestic Mobility');
    expect(workSection).toContain('Taha El Maanaoui');
    expect(workSection).toContain('North Creative Agency');
  });

  it('should open the interactive demo modal when a demo is triggered', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    app.openDemoModal('dental');
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('[role="dialog"]')?.textContent).toContain(
      '60-Second Patient Booking Flow'
    );
  });
});
