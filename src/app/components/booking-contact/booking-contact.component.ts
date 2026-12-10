import { isPlatformBrowser } from '@angular/common';
import { Component, PLATFORM_ID, computed, effect, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BookingDataService } from '../../core/services/booking-data.service';
import { LanguageService } from '../../core/services/language.service';
import { RegionService } from '../../core/services/region.service';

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
  readonly preselectedGoalTrigger = input<number>(0);

  // Quick Inquiry Form signals
  readonly name = signal('');
  readonly email = signal('');
  readonly websiteUrl = signal('');
  readonly goal = signal('');
  readonly formError = signal(false);
  readonly formSubmitting = signal(false);
  readonly formSubmitted = signal(false);
  readonly submitIssue = signal('');

  // Live Scheduler signals
  readonly selectedDayIndex = signal(0);
  readonly selectedTime = signal('');
  readonly schedulerName = signal('');
  readonly schedulerEmail = signal('');
  readonly schedulerError = signal(false);
  readonly schedulerSubmitting = signal(false);
  readonly slotConfirmed = signal(false);
  readonly bookedSlotKeys = signal<Set<string>>(new Set());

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

    effect(
      () => {
        const trigger = this.preselectedGoalTrigger();
        if (trigger > 0) {
          this.goal.set(this.copy().form.goalOptions[0] ?? '');
        }
      },
      { allowSignalWrites: true }
    );

    if (isPlatformBrowser(this.platformId)) {
      void this.loadAvailability();
    }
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

    this.formError.set(false);
    this.submitIssue.set('');
    this.formSubmitting.set(true);

    try {
      await this.bookingData.submitLead({
        name: this.name().trim(),
        email: this.email().trim(),
        websiteUrl: this.websiteUrl().trim(),
        goal: this.goal(),
        locale: this.langService.locale(),
        region: this.regionService.region(),
      });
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
    this.goal.set(this.copy().form.goalOptions[0] ?? '');
    this.formError.set(false);
    this.submitIssue.set('');
    this.formSubmitted.set(false);
  }

  async confirmSlot(): Promise<void> {
    const resolvedName = (this.schedulerName() || this.name()).trim();
    const resolvedEmail = (this.schedulerEmail() || this.email()).trim();
    const day = this.copy().scheduler.days[this.selectedDayIndex()];
    const time = this.selectedTime();

    if (!resolvedName || !resolvedEmail || !day || !time || this.isSlotBooked(day.isoDate, time)) {
      this.schedulerError.set(true);
      return;
    }

    this.schedulerError.set(false);
    this.schedulerSubmitting.set(true);
    const slotKey = BookingDataService.makeSlotKey(day.isoDate, time);

    try {
      await this.bookingData.submitBooking({
        name: resolvedName,
        email: resolvedEmail,
        websiteUrl: this.websiteUrl().trim() || undefined,
        day: day.label,
        date: day.date,
        time,
        timezone: this.copy().scheduler.timezone,
        slotKey,
        locale: this.langService.locale(),
      });
      this.bookedSlotKeys.update((prev) => new Set([...prev, slotKey]));
      this.slotConfirmed.set(true);
    } catch {
      this.schedulerError.set(true);
    } finally {
      this.schedulerSubmitting.set(false);
    }
  }

  changeSlot(): void {
    this.slotConfirmed.set(false);
  }

  private async loadAvailability(): Promise<void> {
    const keys = await this.bookingData.getBookedSlotKeys();
    this.bookedSlotKeys.set(keys);
  }
}
