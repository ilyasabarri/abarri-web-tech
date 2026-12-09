import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-booking-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './booking-contact.component.html',
  styleUrl: './booking-contact.component.scss',
})
export class BookingContactComponent {
  private readonly langService = inject(LanguageService);
  readonly copy = computed(() => this.langService.content().booking);
  readonly preselectedGoalTrigger = input<number>(0);

  readonly name = signal('');
  readonly websiteUrl = signal('');
  readonly goal = signal('');
  readonly formError = signal(false);
  readonly formSubmitted = signal(false);

  readonly selectedDayIndex = signal(0);
  readonly selectedTime = signal('');
  readonly slotConfirmed = signal(false);

  constructor() {
    effect(
      () => {
        const bookingCopy = this.copy();
        this.goal.set(bookingCopy.form.goalOptions[0] ?? '');
        this.selectedTime.set(bookingCopy.scheduler.times[0] ?? '');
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
  }

  submitForm(): void {
    if (!this.name().trim() || !this.websiteUrl().trim()) {
      this.formError.set(true);
      return;
    }
    this.formError.set(false);
    this.formSubmitted.set(true);
  }

  resetForm(): void {
    this.name.set('');
    this.websiteUrl.set('');
    this.goal.set(this.copy().form.goalOptions[0] ?? '');
    this.formError.set(false);
    this.formSubmitted.set(false);
  }

  confirmSlot(): void {
    this.slotConfirmed.set(true);
  }

  changeSlot(): void {
    this.slotConfirmed.set(false);
  }
}
