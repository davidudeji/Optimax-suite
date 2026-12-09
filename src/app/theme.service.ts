import { DOCUMENT } from '@angular/common';
import { Inject, Injectable, OnDestroy, signal } from '@angular/core';

export type ThemePreference = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService implements OnDestroy {
  readonly preference = signal<ThemePreference>('system');
  readonly resolvedTheme = signal<ResolvedTheme>('light');

  private readonly key = 'theme';
  private readonly mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  private readonly mediaQueryListener = () => {
    if (this.preference() === 'system') this.applyPreference('system');
  };
  private readonly storageListener = (event: StorageEvent) => {
    if (event.key === this.key || event.key === null) {
      this.applyPreference(this.readPreference());
    }
  };

  constructor(@Inject(DOCUMENT) private document: Document) {
    const preference = this.readPreference();
    this.applyPreference(preference);
    this.mediaQuery.addEventListener('change', this.mediaQueryListener);
    window.addEventListener('storage', this.storageListener);
  }

  setPreference(preference: ThemePreference): void {
    try {
      if (preference === 'system') {
        localStorage.removeItem(this.key);
      } else {
        localStorage.setItem(this.key, preference);
      }
    } catch {
      // The in-memory preference still works when storage is unavailable.
    }
    this.applyPreference(preference);
  }

  ngOnDestroy(): void {
    this.mediaQuery.removeEventListener('change', this.mediaQueryListener);
    window.removeEventListener('storage', this.storageListener);
  }

  private readPreference(): ThemePreference {
    try {
      const stored = localStorage.getItem(this.key);
      return stored === 'light' || stored === 'dark' ? stored : 'system';
    } catch {
      return 'system';
    }
  }

  private applyPreference(preference: ThemePreference): void {
    const resolved: ResolvedTheme =
      preference === 'system'
        ? (this.mediaQuery.matches ? 'dark' : 'light')
        : preference;
    const root = this.document.documentElement;

    root.classList.add('theme-switching');
    root.setAttribute('data-theme', resolved);
    root.setAttribute('data-theme-preference', preference);
    this.preference.set(preference);
    this.resolvedTheme.set(resolved);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => root.classList.remove('theme-switching'));
    });
  }
}
