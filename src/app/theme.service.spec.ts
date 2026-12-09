import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  let service: ThemeService;

  beforeEach(() => {
    try {
      localStorage.removeItem('theme');
    } catch {
      // Ignore storage access errors in restricted environments
    }
    delete document.documentElement.dataset['theme'];
    delete document.documentElement.dataset['themePreference'];

    TestBed.configureTestingModule({});
    service = TestBed.inject(ThemeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('switches cleanly between light, dark, and system preferences', () => {
    service.setPreference('dark');
    expect(service.preference()).toBe('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(document.documentElement.getAttribute('data-theme-preference')).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');

    service.setPreference('light');
    expect(service.preference()).toBe('light');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(document.documentElement.getAttribute('data-theme-preference')).toBe('light');
    expect(localStorage.getItem('theme')).toBe('light');

    service.setPreference('system');
    expect(service.preference()).toBe('system');
    expect(document.documentElement.getAttribute('data-theme-preference')).toBe('system');
    expect(localStorage.getItem('theme')).toBeNull();
  });

  it('does not throw when localStorage throws', () => {
    const setSpy = spyOn(Storage.prototype, 'setItem').and.throwError('SecurityError');
    const removeSpy = spyOn(Storage.prototype, 'removeItem').and.throwError('SecurityError');

    expect(() => service.setPreference('dark')).not.toThrow();
    expect(service.preference()).toBe('dark');

    expect(() => service.setPreference('system')).not.toThrow();
    expect(service.preference()).toBe('system');

    setSpy.and.callThrough();
    removeSpy.and.callThrough();
  });
});
