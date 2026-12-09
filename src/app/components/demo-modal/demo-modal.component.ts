import { Component, HostListener, computed, effect, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DemoCard, DemoIndustryId } from '../../core/i18n/content.model';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-demo-modal',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './demo-modal.component.html',
  styleUrl: './demo-modal.component.scss',
})
export class DemoModalComponent {
  private readonly langService = inject(LanguageService);

  readonly industryId = input.required<DemoIndustryId>();
  readonly close = output<void>();

  readonly demo = computed<DemoCard>(() => {
    const cards = this.langService.content().demos.cards;
    return cards.find((c) => c.id === this.industryId()) ?? cards[0];
  });

  readonly step = signal<1 | 2 | 3>(1);
  readonly selectedOptionId = signal<string>('');
  readonly secondaryValue = signal<string>('');
  readonly selectedSlot = signal<string>('');
  readonly contactName = signal<string>('');
  readonly contactPhone = signal<string>('');
  readonly contactEmail = signal<string>('');
  readonly validationError = signal<boolean>(false);

  readonly selectedOption = computed(() => {
    const opts = this.demo().simulator.options;
    return opts.find((o) => o.id === this.selectedOptionId()) ?? opts[0];
  });

  constructor() {
    effect(
      () => {
        const sim = this.demo().simulator;
        this.step.set(1);
        this.selectedOptionId.set(sim.options[0]?.id ?? '');
        this.secondaryValue.set(sim.secondaryOptions?.[0] ?? '');
        this.selectedSlot.set(sim.slots[0] ?? '');
        this.contactName.set('');
        this.contactPhone.set('');
        this.contactEmail.set('');
        this.validationError.set(false);
      },
      { allowSignalWrites: true }
    );
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.close.emit();
  }

  goToStep2(): void {
    this.validationError.set(false);
    this.step.set(2);
  }

  backToStep1(): void {
    this.validationError.set(false);
    this.step.set(1);
  }

  submitFunnel(): void {
    const hasName = this.contactName().trim().length > 0;
    const hasContact = this.contactPhone().trim().length > 0 || this.contactEmail().trim().length > 0;
    if (!hasName || !hasContact) {
      this.validationError.set(true);
      return;
    }
    this.validationError.set(false);
    this.step.set(3);
  }

  restart(): void {
    const sim = this.demo().simulator;
    this.step.set(1);
    this.selectedOptionId.set(sim.options[0]?.id ?? '');
    this.selectedSlot.set(sim.slots[0] ?? '');
    this.validationError.set(false);
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close.emit();
    }
  }
}
