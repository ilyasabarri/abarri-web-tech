import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  NgZone,
  PLATFORM_ID,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BookingDataService } from '../../core/services/booking-data.service';
import { LanguageService } from '../../core/services/language.service';
import { RegionService } from '../../core/services/region.service';
import { COMMON_DIAL_CODE_PRESETS } from '../../core/utils/phone-dial-codes';
import { PlanTierId } from '../pricing/pricing.component';

@Component({
  selector: 'app-booking-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './booking-contact.component.html',
  styleUrl: './booking-contact.component.scss',
})
export class BookingContactComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly ngZone = inject(NgZone);
  private readonly langService = inject(LanguageService);
  private readonly regionService = inject(RegionService);
  private readonly bookingData = inject(BookingDataService);

  readonly copy = computed(() => this.langService.content().booking);
  readonly isFr = computed(() => this.langService.locale() === 'fr');
  readonly tiers = computed(() => this.langService.content().pricing.tiers);
  readonly selectedPlanId = input<PlanTierId>('standard');
  readonly selectedPlanChange = output<PlanTierId>();
  readonly dialCodePresets = COMMON_DIAL_CODE_PRESETS;

  // Unified Form Signals
  readonly name = signal('');
  readonly email = signal('');
  readonly phoneDialCode = signal('+1');
  readonly phoneNumber = signal('');
  readonly websiteUrl = signal('');
  readonly goal = signal('');
  readonly notes = signal('');
  readonly includeCallSlot = signal(true);
  readonly selectedDayIndex = signal(0);
  readonly selectedTime = signal('');

  private dialCodeEditedByUser = false;

  readonly formError = signal(false);
  readonly formSubmitting = signal(false);
  readonly formSubmitted = signal(false);
  readonly submitIssue = signal('');
  readonly bookedSlotKeys = signal<Set<string>>(new Set());

  readonly phonePlaceholder = computed(() => {
    const code = this.phoneDialCode().trim();
    if (code === '+212' || code === '+33' || code === '+32') {
      return '6 12 34 56 78';
    }
    if (code === '+44') {
      return '7700 900123';
    }
    if (code === '+1') {
      return '555 234 5678';
    }
    return this.copy().form.phonePlaceholder;
  });

  readonly formattedPhoneDisplay = computed(() => {
    const code = this.normalizeDialCode(this.phoneDialCode());
    const num = this.phoneNumber().trim();
    return num ? `${code} ${num}`.trim() : code;
  });

  readonly selectedPlanDisplay = computed(() => {
    const tier = this.tiers().find((t) => t.id === this.selectedPlanId()) ?? this.tiers()[0];
    return `${tier.name} — ${tier.price}`;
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

  constructor() {
    effect(
      () => {
        const bookingCopy = this.copy();
        if (!this.selectedTime()) {
          this.selectedTime.set(bookingCopy.scheduler.times[0] ?? '');
        }
      },
      { allowSignalWrites: true }
    );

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

  selectPlan(planId: PlanTierId): void {
    this.selectedPlanChange.emit(planId);
  }

  isSlotBooked(isoDate: string, time: string): boolean {
    return this.bookedSlotKeys().has(BookingDataService.makeSlotKey(isoDate, time));
  }

  selectDay(idx: number): void {
    this.selectedDayIndex.set(idx);
    const isoDate = this.copy().scheduler.days[idx]?.isoDate ?? '';
    const firstAvailable = this.copy().scheduler.times.find((t) => !this.isSlotBooked(isoDate, t));
    if (firstAvailable) {
      this.selectedTime.set(firstAvailable);
    }
  }

  async submitForm(): Promise<void> {
    const dialCode = this.normalizeDialCode(this.phoneDialCode());
    const rawNumber = this.phoneNumber().trim();
    const phoneDigits = rawNumber.replace(/\D/g, '');
    const isPhoneValid = dialCode.length >= 2 && phoneDigits.length >= 5;

    if (!this.name().trim() || !this.email().trim() || !isPhoneValid || !this.notes().trim()) {
      this.formError.set(true);
      return;
    }

    const day = this.copy().scheduler.days[this.selectedDayIndex()];
    const time = this.selectedTime();
    const wantsCall = this.includeCallSlot() && Boolean(day) && Boolean(time);
    if (wantsCall && this.isSlotBooked(day.isoDate, time)) {
      this.formError.set(true);
      return;
    }

    this.formError.set(false);
    this.submitIssue.set('');
    this.formSubmitting.set(true);

    const planText = this.selectedPlanDisplay();
    const slotText = wantsCall ? this.selectedSlotDisplay() : 'Email / WhatsApp follow-up';
    const resolvedWebsite = this.websiteUrl().trim() || 'Not provided';
    const fullPhone = `${dialCode} ${rawNumber}`;

    try {
      await this.bookingData.submitLead({
        name: this.name().trim(),
        email: this.email().trim(),
        phone: fullPhone,
        websiteUrl: resolvedWebsite,
        selectedPlan: planText,
        goal: this.goal().trim() || 'General Inquiry',
        notes: this.notes().trim(),
        preferredSlot: slotText,
        locale: this.langService.locale(),
        region: this.regionService.region(),
      });

      if (wantsCall && day) {
        const slotKey = BookingDataService.makeSlotKey(day.isoDate, time);
        await this.bookingData.submitBooking({
          name: this.name().trim(),
          email: this.email().trim(),
          phone: fullPhone,
          websiteUrl: this.websiteUrl().trim() || undefined,
          day: day.label,
          date: day.date,
          time,
          timezone: this.copy().scheduler.timezone,
          slotKey,
          locale: this.langService.locale(),
        });
        this.bookedSlotKeys.update((prev) => new Set([...prev, slotKey]));
      }

      this.formSubmitted.set(true);
    } catch {
      this.submitIssue.set('Unable to submit right now. Please email abarri.ilyas@gmail.com directly.');
    } finally {
      this.formSubmitting.set(false);
    }
  }

  resetForm(): void {
    this.name.set('');
    this.email.set('');
    this.dialCodeEditedByUser = false;
    this.phoneDialCode.set(this.regionService.defaultDialCode());
    this.phoneNumber.set('');
    this.websiteUrl.set('');
    this.notes.set('');
    this.goal.set('');
    this.formError.set(false);
    this.submitIssue.set('');
    this.formSubmitted.set(false);
  }

  private normalizeDialCode(raw: string): string {
    const cleaned = raw.trim().replace(/[^\d+]/g, '');
    if (!cleaned) {
      return '';
    }
    const digitsOnly = cleaned.replace(/\+/g, '');
    return digitsOnly ? `+${digitsOnly}` : '';
  }

  private async loadAvailability(): Promise<void> {
    const keys = await this.bookingData.getBookedSlotKeys();
    this.bookedSlotKeys.set(keys);
  }
}
