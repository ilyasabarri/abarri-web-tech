import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, effect, inject, signal } from '@angular/core';

export type ThemeMode = 'dark' | 'light';

const STORAGE_KEY = 'awt_theme';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);

  readonly theme = signal<ThemeMode>('light');

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === 'light' || saved === 'dark') {
          this.theme.set(saved);
        }
      } catch {
        // Ignore storage errors
      }
    }

    effect(() => {
      this.applyThemeToDom(this.theme());
    });
  }

  toggle(originEvent?: MouseEvent): void {
    const next: ThemeMode = this.theme() === 'dark' ? 'light' : 'dark';
    this.setThemeWithTransition(next, originEvent);
  }

  setTheme(mode: ThemeMode): void {
    this.theme.set(mode);
    this.applyThemeToDom(mode);
    if (isPlatformBrowser(this.platformId)) {
      try {
        localStorage.setItem(STORAGE_KEY, mode);
      } catch {
        // Ignore storage errors
      }
    }
  }

  private applyThemeToDom(mode: ThemeMode): void {
    const root = this.document.documentElement;
    root.classList.toggle('theme-light', mode === 'light');
    root.style.colorScheme = mode;

    const metaTheme = this.document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', mode === 'light' ? '#F8FAFC' : '#0D131F');
    }
  }

  private setThemeWithTransition(next: ThemeMode, originEvent?: MouseEvent): void {
    if (!isPlatformBrowser(this.platformId)) {
      this.setTheme(next);
      return;
    }

    const doc = this.document as Document & {
      startViewTransition?: (cb: () => void) => {
        ready: Promise<void>;
        finished: Promise<void>;
      };
    };

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (!doc.startViewTransition || prefersReducedMotion) {
      this.setTheme(next);
      return;
    }

    let x = window.innerWidth / 2;
    let y = 36;
    if (originEvent?.currentTarget instanceof HTMLElement) {
      const rect = originEvent.currentTarget.getBoundingClientRect();
      x = rect.left + rect.width / 2;
      y = rect.top + rect.height / 2;
    } else if (originEvent && (originEvent.clientX || originEvent.clientY)) {
      x = originEvent.clientX;
      y = originEvent.clientY;
    }

    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const root = this.document.documentElement;
    // Freeze competing CSS transitions and heavy backdrop-filters while snapshotting
    root.classList.add('theme-transitioning');

    const transition = doc.startViewTransition(() => {
      this.setTheme(next);
    });

    transition.ready
      .then(() => {
        root.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 340,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch(() => {
        // Fallback already applied
      });

    transition.finished
      .finally(() => {
        root.classList.remove('theme-transitioning');
      });
  }
}
