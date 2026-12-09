import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';

import { NavigationComponent } from './navigation.component';

@Component({ template: '' })
class TestRouteComponent {}

describe('NavigationComponent', () => {
  let component: NavigationComponent;
  let fixture: ComponentFixture<NavigationComponent>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NavigationComponent, TestRouteComponent],
      imports: [
        CommonModule,
        RouterTestingModule.withRoutes([
          { path: 'pricing', component: TestRouteComponent },
        ]),
      ],
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NavigationComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('opens dropdowns on hover and closes them on pointer leave', () => {
    component.onDropdownEnter('products');
    expect(component.activeDropdown).toBe('products');

    component.onDropdownLeave('products');
    expect(component.activeDropdown).toBeNull();
  });

  it('keeps a clicked dropdown open after pointer leave and toggles it closed on click', () => {
    component.toggleDropdown('cloud');
    component.onDropdownLeave('cloud');
    expect(component.activeDropdown).toBe('cloud');

    component.toggleDropdown('cloud');
    expect(component.activeDropdown).toBeNull();
  });

  it('switches to a newly clicked dropdown', () => {
    component.toggleDropdown('products');
    component.toggleDropdown('industries');

    expect(component.activeDropdown).toBe('industries');
  });

  it('closes open menus when the route changes', async () => {
    component.toggleDropdown('products');

    await router.navigateByUrl('/pricing');

    expect(component.activeDropdown).toBeNull();
  });

  it('defines all 9 platform modules with unique SVGs and routes', () => {
    expect(component.products.length).toBe(9);
    const icons = new Set(component.products.map((p) => p.icon));
    const paths = new Set(component.products.map((p) => p.path));
    expect(icons.size).toBe(9);
    expect(paths.size).toBe(9);
  });

  it('supports keyboard navigation across the theme radiogroup', () => {
    component.setThemePreference('light');
    expect(component.themeService.preference()).toBe('light');

    const button = document.createElement('button');
    const event = new KeyboardEvent('keydown', { key: 'ArrowRight' });
    Object.defineProperty(event, 'currentTarget', { value: button });

    component.onThemeKeydown(event, 'light');
    expect(component.themeService.preference()).toBe('system');

    const endEvent = new KeyboardEvent('keydown', { key: 'End' });
    Object.defineProperty(endEvent, 'currentTarget', { value: button });
    component.onThemeKeydown(endEvent, 'system');
    expect(component.themeService.preference()).toBe('dark');

    const homeEvent = new KeyboardEvent('keydown', { key: 'Home' });
    Object.defineProperty(homeEvent, 'currentTarget', { value: button });
    component.onThemeKeydown(homeEvent, 'dark');
    expect(component.themeService.preference()).toBe('light');
  });
});
