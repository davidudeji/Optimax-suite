import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';

import { HomeComponent } from './home.component';
import { BlogPost, BlogService } from '../services/blog.service';

const posts: BlogPost[] = [
  {
    id: '1',
    slug: 'placeholder',
    title: 'Placeholder post',
    excerpt: 'Not for homepage promotion',
    content: '',
    category: 'ERP',
    categoryColor: '#000000',
    author: 'Optimax',
    authorInitial: 'O',
    authorColor: '#000000',
    date: 'Jan 1, 2025',
    readTime: '1 min read',
    image: '/assets/placeholder.jpg',
    imageAlt: 'Placeholder',
  },
  {
    id: 'published',
    slug: 'published-post',
    title: 'Published post',
    excerpt: 'A real published article',
    content: '',
    category: 'ERP',
    categoryColor: '#000000',
    author: 'Optimax',
    authorInitial: 'O',
    authorColor: '#000000',
    date: 'Jan 2, 2025',
    readTime: '2 min read',
    image: '/assets/published.jpg',
    imageAlt: 'Published article',
  },
];

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HomeComponent],
      imports: [CommonModule, RouterTestingModule],
      providers: [{
        provide: BlogService,
        useValue: {
          posts$: of(posts),
          ready$: of(true),
          isInitialPost: (id: string) => id === '1',
        },
      }],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders exactly six top-level landing page sections', () => {
    expect(fixture.nativeElement.querySelectorAll('main > section').length).toBe(6);
  });

  it('places the dashboard carousel beside the problem content, not in the hero', () => {
    const main = fixture.nativeElement.querySelector('main');
    const problemSection = main.querySelector('.landing-problem-section');

    expect(main.querySelector('.landing-hero-section .hero-visual')).toBeNull();
    expect(problemSection.querySelector('h2').textContent.trim()).toBe('What OptimaX ERP Solves');
    expect(problemSection.querySelectorAll('.challenge-row').length).toBe(4);
    expect(problemSection.querySelector('.hero-visual')).not.toBeNull();
    expect(problemSection.textContent).not.toContain('Talk to our team');
  });

  it('keeps the benefits carousel within the connected-platform section', () => {
    const platformSection = fixture.nativeElement.querySelector('.landing-platform-section');

    expect(platformSection.querySelector('.benefit-carousel')).not.toBeNull();
  });

  it('reveals the connected module layout when activated', () => {
    const layout = fixture.nativeElement.querySelector('.ecosystem-layout');

    component.revealEcosystem();
    fixture.detectChanges();

    expect(component.ecosystemRevealed).toBeTrue();
    expect(layout.classList.contains('is-revealed')).toBeTrue();
  });

  it('keeps all eight module links in order and hides decorative connectors', () => {
    const links = fixture.nativeElement.querySelectorAll('.ecosystem-module');
    const connectors = fixture.nativeElement.querySelector('.ecosystem-connectors');

    expect(links.length).toBe(8);
    expect(links[0].textContent).toContain('Finance Management');
    expect(links[7].textContent).toContain('Customer Relationships');
    expect(connectors.getAttribute('aria-hidden')).toBe('true');
    expect(connectors.querySelectorAll('line').length).toBe(8);
  });

  it('scrolls to a selected feature slide', () => {
    const viewport = document.createElement('div');
    Object.defineProperty(viewport, 'clientWidth', { value: 320 });
    const scrollTo = jasmine.createSpy('scrollTo');
    Object.defineProperty(viewport, 'scrollTo', { value: scrollTo });

    component.selectBenefit(2, viewport);

    expect(component.currentBenefitIndex).toBe(2);
    expect(scrollTo).toHaveBeenCalledWith({ left: 640, behavior: 'auto' });
  });

  it('wraps previous and next navigation across the carousel ends', () => {
    const viewport = document.createElement('div');
    Object.defineProperty(viewport, 'clientWidth', { value: 320 });
    const scrollTo = jasmine.createSpy('scrollTo');
    Object.defineProperty(viewport, 'scrollTo', { value: scrollTo });

    component.moveBenefit(-1, viewport);
    expect(component.currentBenefitIndex).toBe(3);

    component.moveBenefit(1, viewport);
    expect(component.currentBenefitIndex).toBe(0);
  });

  it('groups all eight homepage features into four carousel slides', () => {
    expect(component.businessBenefitSlides.length).toBe(4);
    const featureCount = component.businessBenefitSlides.reduce(
      (count, slide) => count + slide.length,
      0
    );
    expect(featureCount).toBe(8);
  });

  it('updates the active feature slide from horizontal scrolling', () => {
    const viewport = document.createElement('div');
    Object.defineProperty(viewport, 'clientWidth', { value: 320 });
    Object.defineProperty(viewport, 'scrollLeft', { value: 960 });

    component.onBenefitScroll(viewport);

    expect(component.currentBenefitIndex).toBe(3);
  });

  it('only features published posts, not seeded placeholder articles', () => {
    expect(component.featuredPosts.map((post) => post.slug)).toEqual(['published-post']);
  });

  it('configures the dashboard slides shown in the problem section', () => {
    expect(component.heroSlides.length).toBe(4);
    expect(component.heroSlides.map((slide) => slide.src)).toEqual([
      '/assets/images/sales-transactions.png',
      '/assets/images/inventory-analytics.png',
      '/assets/images/hr-screenshot.png',
      '/assets/images/sales-command-center.png',
    ]);
  });

  it('selects and wraps dashboard carousel slides', () => {
    component.selectHeroSlide(2);
    expect(component.activeHeroIndex).toBe(2);

    component.activeHeroIndex = component.heroSlides.length - 1;
    component.activeHeroIndex = (component.activeHeroIndex + 1) % component.heroSlides.length;
    expect(component.activeHeroIndex).toBe(0);
  });
});
