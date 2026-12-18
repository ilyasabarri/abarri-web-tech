import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  NgZone,
  PLATFORM_ID,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FooterComponent } from '../../components/footer/footer.component';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { PlanTierId } from '../../components/pricing/pricing.component';
import { BookingDataService } from '../../core/services/booking-data.service';
import { LanguageService } from '../../core/services/language.service';
import { RegionService } from '../../core/services/region.service';
import { COMMON_DIAL_CODE_PRESETS } from '../../core/utils/phone-dial-codes';

interface CapabilityOption {
  id: string;
  en: string;
  fr: string;
}

interface LaunchSpeedOption {
  id: 'asap' | 'two_weeks' | 'month' | 'flexible';
  en: string;
  fr: string;
}

const CAPABILITY_OPTIONS: CapabilityOption[] = [
  { id: 'booking', en: '24/7 Booking Calendar', fr: 'Agenda Réservation 24/7' },
  { id: 'quote', en: 'Instant Quote Calculator', fr: 'Calculateur de Devis' },
  { id: 'whatsapp', en: 'WhatsApp & SMS Alerts', fr: 'Alertes WhatsApp & SMS' },
  { id: 'crm', en: 'CRM Pipeline Sync', fr: 'Synchronisation CRM' },
  { id: '3d', en: 'Interactive 3D / WebGL', fr: '3D Interactive / WebGL' },
  { id: 'i18n', en: 'Multilingual EN / FR / AR', fr: 'Multilingue EN / FR / AR' },
  { id: 'admin', en: 'Custom Admin Portal', fr: 'Portail Admin Sur Mesure' },
  { id: 'seo', en: 'Lighthouse 100 & SEO', fr: 'Score Lighthouse 100 & SEO' },
];

const TIMELINE_OPTIONS: LaunchSpeedOption[] = [
  { id: 'asap', en: 'ASAP · 7-Day Sprint', fr: 'Urgent · Sprint 7 Jours' },
  { id: 'two_weeks', en: '2 – 3 Weeks', fr: '2 – 3 Semaines' },
  { id: 'month', en: '1 Month+', fr: '1 Mois+' },
  { id: 'flexible', en: 'Flexible', fr: 'Flexible' },
];

@Component({
  selector: 'app-start-project',
  standalone: true,
  imports: [FormsModule, RouterLink, NavbarComponent, FooterComponent],
  templateUrl: './start-project.component.html',
  styleUrl: './start-project.component.scss',
})
export class StartProjectComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly ngZone = inject(NgZone);
  private readonly route = inject(ActivatedRoute);
  private readonly langService = inject(LanguageService);
  private readonly regionService = inject(RegionService);
  private readonly bookingData = inject(BookingDataService);

  readonly copy = computed(() => this.langService.content().booking);
  readonly tiers = computed(() => this.langService.content().pricing.tiers);
  readonly isFr = computed(() => this.langService.locale() === 'fr');
  readonly dialCodePresets = COMMON_DIAL_CODE_PRESETS;
  readonly capabilityOptions = CAPABILITY_OPTIONS;
  readonly timelineOptions = TIMELINE_OPTIONS;

  readonly selectedPlanId = signal<PlanTierId>('standard');
  readonly selectedCapabilities = signal<string[]>(['booking', 'whatsapp', 'seo']);
  readonly selectedTimelineId = signal<LaunchSpeedOption['id']>('asap');

  readonly name = signal('');
  readonly email = signal('');
  readonly phoneDialCode = signal('+1');
  readonly phoneNumber = signal('');
  readonly websiteUrl = signal('');
  readonly goal = signal('');
  readonly notes = signal('');
  readonly includeCallSlot = signal(true);
  readonly selectedDayIndex = signal(0);
  readonly selectedTimeIndex = signal(0);
  readonly selectedTime = computed(
    () => this.copy().scheduler.times[this.selectedTimeIndex()] ?? this.copy().scheduler.times[0] ?? ''
  );

  private dialCodeEditedByUser = false;

  readonly formError = signal(false);
  readonly formSubmitting = signal(false);
  readonly formSubmitted = signal(false);
  readonly submitIssue = signal('');
  readonly bookedSlotKeys = signal<Set<string>>(new Set());

  readonly selectedTier = computed(
    () => this.tiers().find((t) => t.id === this.selectedPlanId()) ?? this.tiers()[1]
  );

  readonly selectedCapabilityLabels = computed(() => {
    const fr = this.isFr();
    const ids = this.selectedCapabilities();
    return this.capabilityOptions
      .filter((c) => ids.includes(c.id))
      .map((c) => (fr ? c.fr : c.en));
  });

  readonly selectedTimelineLabel = computed(() => {
    const fr = this.isFr();
    const opt =
      this.timelineOptions.find((t) => t.id === this.selectedTimelineId()) ??
      this.timelineOptions[0];
    return fr ? opt.fr : opt.en;
  });

  readonly estimatedDelivery = computed(() => {
    const plan = this.selectedPlanId();
    const has3dOrAdmin =
      this.selectedCapabilities().includes('3d') ||
      this.selectedCapabilities().includes('admin');
    const fr = this.isFr();

    if (plan === 'complex' || has3dOrAdmin) {
      return fr ? '12–18 jours' : '12–18 days';
    }
    if (plan === 'standard') {
      return fr ? '8–12 jours' : '8–12 days';
    }
    return fr ? '7–9 jours' : '7–9 days';
  });

  readonly phonePlaceholder = computed(() => {
    const code = this.phoneDialCode().trim();
    if (code === '+212' || code === '+33' || code === '+32') return '6 12 34 56 78';
    if (code === '+44') return '7700 900123';
    if (code === '+1') return '555 234 5678';
    return this.copy().form.phonePlaceholder;
  });

  readonly formattedPhoneDisplay = computed(() => {
    const code = this.normalizeDialCode(this.phoneDialCode());
    const num = this.phoneNumber().trim();
    return num ? `${code} ${num}`.trim() : code;
  });

  readonly selectedSlotDisplay = computed(() => {
    if (!this.includeCallSlot()) {
      return this.copy().form.callSlotSkipLabel;
    }
    const day = this.copy().scheduler.days[this.selectedDayIndex()];
    const time = this.selectedTime();
    if (!day || !time) {
      return this.copy().form.callSlotSkipLabel;
    }
    return `${day.label}, ${day.date} — ${time} (${this.copy().scheduler.timezone})`;
  });

  readonly detailsComplete = computed(() => {
    const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email().trim());
    const hasPhone =
      this.normalizeDialCode(this.phoneDialCode()).length >= 2 &&
      this.phoneNumber().replace(/\D/g, '').length >= 6;
    return this.name().trim().length >= 2 && hasEmail && hasPhone;
  });

  readonly briefComplete = computed(() => this.notes().trim().length >= 4);

  readonly readinessPercent = computed(() => {
    let score = 25; // Package selected by default
    if (this.selectedCapabilities().length > 0) score += 25;
    if (this.detailsComplete()) score += 25;
    if (this.briefComplete()) score += 25;
    return score;
  });

  constructor() {
    this.route.queryParamMap.subscribe((params) => {
      const plan = params.get('plan');
      if (plan === 'simple' || plan === 'standard' || plan === 'complex') {
        this.selectedPlanId.set(plan);
      }
    });

    effect(
      () => {
        const detectedDial = this.regionService.defaultDialCode();
        if (!this.dialCodeEditedByUser) {
          this.phoneDialCode.set(detectedDial);
        }
      },
      { allowSignalWrites: true }
    );

    if (isPlatformBrowser(this.platformId)) {
      afterNextRender(() => {
        this.ngZone.runOutsideAngular(() => {
          void this.loadAvailability();
        });
      });
    }
  }

  onDialCodeChange(value: string): void {
    this.dialCodeEditedByUser = true;
    this.phoneDialCode.set(value);
  }

  toggleCapability(id: string): void {
    this.selectedCapabilities.update((list) =>
      list.includes(id) ? list.filter((item) => item !== id) : [...list, id]
    );
  }

  hasCapability(id: string): boolean {
    return this.selectedCapabilities().includes(id);
  }

  selectDay(index: number): void {
    this.selectedDayIndex.set(index);
    const day = this.copy().scheduler.days[index];
    if (!day) return;
    const firstAvailableIdx = this.copy().scheduler.times.findIndex(
      (t) => !this.isSlotBooked(day.isoDate, t)
    );
    if (firstAvailableIdx >= 0) {
      this.selectedTimeIndex.set(firstAvailableIdx);
    }
  }

  selectTime(index: number): void {
    this.selectedTimeIndex.set(index);
  }

  isSlotBooked(isoDate: string, time: string): boolean {
    const key = BookingDataService.makeSlotKey(isoDate, time);
    return this.bookedSlotKeys().has(key);
  }

  tierEta(id: PlanTierId): string {
    const fr = this.isFr();
    if (id === 'simple') return fr ? 'Livraison 7–9 jours' : '7–9 day sprint';
    if (id === 'standard') return fr ? 'Livraison 8–12 jours' : '8–12 day sprint';
    return fr ? 'Livraison 12–18 jours' : '12–18 day build';
  }

  async submitForm(): Promise<void> {
    this.submitIssue.set('');

    if (!this.detailsComplete() || !this.briefComplete()) {
      this.formError.set(true);
      return;
    }

    this.formError.set(false);
    this.formSubmitting.set(true);

    try {
      const selectedDay = this.copy().scheduler.days[this.selectedDayIndex()];
      const time = this.selectedTime();
      const willBookSlot =
        this.includeCallSlot() &&
        Boolean(selectedDay) &&
        Boolean(time) &&
        !this.isSlotBooked(selectedDay.isoDate, time);

      const enrichedNotes = [
        this.notes().trim(),
        `Modules: ${this.selectedCapabilityLabels().join(', ') || 'None'}`,
        `Launch Timeline: ${this.selectedTimelineLabel()}`,
      ].join('\n\n');

      await this.bookingData.submitLead({
        name: this.name().trim(),
        email: this.email().trim(),
        phone: this.formattedPhoneDisplay(),
        websiteUrl: this.websiteUrl().trim(),
        selectedPlan: `${this.selectedTier().name} — ${this.selectedTier().price}`,
        goal: this.goal(),
        notes: enrichedNotes,
        preferredSlot: willBookSlot
          ? `${selectedDay.label}, ${selectedDay.date} • ${time}`
          : this.copy().form.callSlotSkipLabel,
        locale: this.langService.locale(),
        region: this.regionService.region(),
      });

      if (willBookSlot) {
        const slotKey = BookingDataService.makeSlotKey(selectedDay.isoDate, time);
        await this.bookingData.submitBooking({
          name: this.name().trim(),
          email: this.email().trim(),
          phone: this.formattedPhoneDisplay(),
          websiteUrl: this.websiteUrl().trim(),
          day: selectedDay.label,
          date: selectedDay.date,
          time,
          timezone: this.copy().scheduler.timezone,
          slotKey,
          locale: this.langService.locale(),
        });

        this.bookedSlotKeys.update((prev) => {
          const next = new Set(prev);
          next.add(slotKey);
          return next;
        });
      }

      this.formSubmitted.set(true);
    } catch {
      this.submitIssue.set(
        this.isFr()
          ? 'Impossible d’enregistrer pour le moment. Contactez-nous directement à abarri.ilyas@gmail.com.'
          : 'Could not save right now. Please email abarri.ilyas@gmail.com directly.'
      );
    } finally {
      this.formSubmitting.set(false);
    }
  }

  resetForm(): void {
    this.formSubmitted.set(false);
    this.formError.set(false);
    this.submitIssue.set('');
    this.notes.set('');
  }

  private normalizeDialCode(raw: string): string {
    const digits = raw.replace(/\D/g, '').slice(0, 4);
    return digits ? `+${digits}` : '+';
  }

  private async loadAvailability(): Promise<void> {
    const booked = await this.bookingData.getBookedSlotKeys();
    this.ngZone.run(() => {
      this.bookedSlotKeys.set(booked);
      const day = this.copy().scheduler.days[this.selectedDayIndex()];
      if (day && this.isSlotBooked(day.isoDate, this.selectedTime())) {
        const fallbackIdx = this.copy().scheduler.times.findIndex(
          (t) => !this.isSlotBooked(day.isoDate, t)
        );
        if (fallbackIdx >= 0) {
          this.selectedTimeIndex.set(fallbackIdx);
        }
      }
    });
  }
}
