import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  HostListener,
  NgZone,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly ngZone = inject(NgZone);

  readonly scrollPercent = signal(0);
  readonly preloaderDone = signal(true);
  readonly bootPercent = signal(100);
  readonly cursorHover = signal(false);
  readonly dotTransform = signal('translate3d(-100px, -100px, 0)');
  readonly ringTransform = signal('translate3d(-100px, -100px, 0)');

  private rafId: number | null = null;
  private preloaderTimer: number | null = null;
  private targetX = -100;
  private targetY = -100;
  private ringX = -100;
  private ringY = -100;
  private cursorEnabled = false;

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.updateScrollProgress();

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let alreadyBooted = false;
    try {
      alreadyBooted = sessionStorage.getItem('awt_booted') === '1';
    } catch {
      alreadyBooted = false;
    }

    if (!reducedMotion && !alreadyBooted) {
      this.preloaderDone.set(false);
      this.bootPercent.set(0);
      let current = 0;
      this.ngZone.runOutsideAngular(() => {
        this.preloaderTimer = window.setInterval(() => {
          current = Math.min(100, current + (current < 70 ? 12 : 9));
          this.ngZone.run(() => this.bootPercent.set(current));
          if (current >= 100) {
            if (this.preloaderTimer !== null) {
              clearInterval(this.preloaderTimer);
              this.preloaderTimer = null;
            }
            try {
              sessionStorage.setItem('awt_booted', '1');
            } catch {
              // ignore
            }
            window.setTimeout(() => this.ngZone.run(() => this.preloaderDone.set(true)), 140);
          }
        }, 36);
      });
    }

    const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    if (finePointer && !reducedMotion) {
      this.cursorEnabled = true;
      document.body.classList.add('has-studio-cursor');
      this.ngZone.runOutsideAngular(() => {
        const tick = () => {
          this.ringX += (this.targetX - this.ringX) * 0.18;
          this.ringY += (this.targetY - this.ringY) * 0.18;
          this.ringTransform.set(`translate3d(${this.ringX}px, ${this.ringY}px, 0)`);
          this.rafId = window.requestAnimationFrame(tick);
        };
        this.rafId = window.requestAnimationFrame(tick);
      });
    }
  }

  ngOnDestroy(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    document.body.classList.remove('has-studio-cursor');
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }
    if (this.preloaderTimer !== null) {
      clearInterval(this.preloaderTimer);
    }
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.updateScrollProgress();
    }
  }

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(e: MouseEvent): void {
    if (!this.cursorEnabled) {
      return;
    }
    this.targetX = e.clientX;
    this.targetY = e.clientY;
    this.dotTransform.set(`translate3d(${e.clientX}px, ${e.clientY}px, 0)`);

    const target = e.target as HTMLElement | null;
    const interactive = target?.closest(
      'a, button, input, select, textarea, [role="button"], [data-cursor="true"]'
    );
    this.cursorHover.set(Boolean(interactive));
  }

  private updateScrollProgress(): void {
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
    this.scrollPercent.set(pct);
  }
}
