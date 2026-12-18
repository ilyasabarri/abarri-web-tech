import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-portfolio-showcase',
  standalone: true,
  templateUrl: './portfolio-showcase.component.html',
  styleUrl: './portfolio-showcase.component.scss',
})
export class PortfolioShowcaseComponent {
  private readonly langService = inject(LanguageService);

  readonly copy = computed(() => this.langService.content().portfolio);
  readonly isFr = computed(() => this.langService.locale() === 'fr');
  readonly activeIndex = signal<number | null>(null);

  // Order items so Taha El Maanaoui leads the tall left bento slot as in the studio mockup
  readonly orderedItems = computed(() => {
    const items = [...this.copy().items];
    const tahaIdx = items.findIndex((i) => i.id === 'taha-el-maanaoui');
    if (tahaIdx > 0) {
      const [taha] = items.splice(tahaIdx, 1);
      items.unshift(taha);
    }
    return items;
  });

  readonly activeItem = computed(() => {
    const idx = this.activeIndex();
    const list = this.orderedItems();
    return idx !== null ? list[idx] ?? null : null;
  });

  openLightbox(index: number): void {
    this.activeIndex.set(index);
  }

  closeLightbox(): void {
    this.activeIndex.set(null);
  }

  stepLightbox(delta: number): void {
    const idx = this.activeIndex();
    const len = this.orderedItems().length;
    if (idx === null || !len) {
      return;
    }
    this.activeIndex.set((idx + delta + len) % len);
  }

  @HostListener('window:keydown.escape')
  onEscape(): void {
    if (this.activeIndex() !== null) {
      this.closeLightbox();
    }
  }
}
