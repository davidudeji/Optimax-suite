import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { TawkService } from './tawk.service';
import { SeoMetadataService } from './seo-metadata.service';
import { AppComponent } from './app.component';

@Component({ template: '' })
class RouteStubComponent {}

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;
  let router: Router;
  let seoMetadataService: jasmine.SpyObj<SeoMetadataService>;

  beforeEach(async () => {
    seoMetadataService = jasmine.createSpyObj<SeoMetadataService>(
      'SeoMetadataService',
      ['update']
    );

    await TestBed.configureTestingModule({
      imports: [
        RouterTestingModule.withRoutes([
          { path: 'pricing', component: RouteStubComponent },
          { path: '**', component: RouteStubComponent },
        ]),
      ],
      declarations: [AppComponent, RouteStubComponent],
      providers: [
        { provide: TawkService, useValue: { initialize: jasmine.createSpy() } },
        { provide: SeoMetadataService, useValue: seoMetadataService },
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('creates the application shell', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('updates page metadata for a known route', async () => {
    await router.navigateByUrl('/pricing');

    expect(seoMetadataService.update).toHaveBeenCalledWith(
      jasmine.objectContaining({
        path: '/pricing',
        title: 'ERP Pricing | OptimaX Suites',
      })
    );
  });

  it('marks unknown routes as non-indexable', async () => {
    await router.navigateByUrl('/missing-page');

    expect(seoMetadataService.update).toHaveBeenCalledWith(
      jasmine.objectContaining({
        path: '/missing-page',
        title: 'Page Not Found | OptimaX Suites',
        robots: 'noindex,follow',
      })
    );
  });
});
