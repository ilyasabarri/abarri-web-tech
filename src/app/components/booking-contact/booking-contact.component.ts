import { isPlatformBrowser } from '@angular/common';
import { Component, PLATFORM_ID, computed, effect, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BookingDataService } from '../../core/services/booking-data.service';
import { LanguageService } from '../../core/services/language.service';
import { RegionService } from '../../core/services/region.service';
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
  private readonly langService = inject(LanguageService);
  private readonly regionService = inject(RegionService);
  private readonly bookingData = inject(BookingDataService);

  readonly copy = computed(() => this.langService.content().booking);
  readonly tiers = computed(() => this.langService.content().pricing.tiers);
  readonly selectedPlanId = input<PlanTierId>('standard');
  readonly selectedPlanChange = output<PlanTierId>();

  // Unified Form Signals
  readonly name = signal('');
  readonly email = signal('');
  readonly websiteUrl = signal('');
  readonly goal = signal('');
  readonly notes = signal('');
  readonly includeCallSlot = signal(true);
  readonly selectedDayIndex = signal(0);
  readonly selectedTime = signal('');

  readonly formError = signal(false);
  readonly formSubmitting = signal(false);
  readonly formSubmitted = signal(false);
  readonly submitIssue = signal('');
  readonly bookedSlotKeys = signal<Set<string>>(new Set());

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
        this.goal.set(bookingCopy.form.goalOptions[0] ?? '');
        if (!this.selectedTime()) {
          this.selectedTime.set(bookingCopy.scheduler.times[0] ?? '');
        }
      },
      { allowSignalWrites: true }
    );

    if (isPlatformBrowser(this.platformId)) {
      void this.loadAvailability();
    }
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
    if (!this.name().trim() || !this.email().trim() || !this.websiteUrl().trim()) {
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

    try {
      await this.bookingData.submitLead({
        name: this.name().trim(),
        email: this.email().trim(),
        websiteUrl: this.websiteUrl().trim(),
        selectedPlan: planText,
        goal: this.goal(),
        notes: this.notes().trim() || undefined,
        preferredSlot: slotText,
        locale: this.langService.locale(),
        region: this.regionService.region(),
      });

      if (wantsCall && day) {
        const slotKey = BookingDataService.makeSlotKey(day.isoDate, time);
        await this.bookingData.submitBooking({
          name: this.name().trim(),
          email: this.email().trim(),
          websiteUrl: this.websiteUrl().trim(),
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
    this.websiteUrl.set('');
    this.notes.set('');
    this.goal.set(this.copy().form.goalOptions[0] ?? '');
    this.formError.set(false);
    this.submitIssue.set('');
    this.formSubmitted.set(false);
  }

  private async loadAvailability(): Promise<void> {
    const keys = await this.bookingData.getBookedSlotKeys();
    this.bookedSlotKeys.set(keys);
  }
}
