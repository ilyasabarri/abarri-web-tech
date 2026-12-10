import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { LanguageService } from './core/services/language.service';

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

  it('should render the EN hero headline and $1,200 pricing by default', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Custom Booking Websites & Automated Lead Systems Starting From 7 Days.'
    );
    expect(compiled.textContent).toContain('$1,200');
  });

  it('should switch to French copy and 12 000 MAD pricing when toggled', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const langService = TestBed.inject(LanguageService);
    langService.setLocale('fr');
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Sites de Réservation Sur Mesure & Systèmes de Leads Automatisés dès 7 Jours.'
    );
    expect(compiled.textContent).toContain('12 000 MAD');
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
