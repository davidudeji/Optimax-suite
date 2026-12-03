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
});
