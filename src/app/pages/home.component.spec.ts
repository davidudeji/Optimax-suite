import { ComponentFixture, TestBed } from '@angular/core/testing';
<<<<<<< HEAD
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
=======

import { HomeComponent } from './home.component';
>>>>>>> origin/main

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
<<<<<<< HEAD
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
=======
      declarations: [HomeComponent]
>>>>>>> origin/main
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
<<<<<<< HEAD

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

  it('configures the three hero dashboard slides', () => {
    expect(component.heroSlides.length).toBe(3);
    expect(component.heroSlides.map((slide) => slide.src)).toEqual([
      '/assets/images/hero2.png',
      '/assets/images/inventory-analytics.png',
      '/assets/images/hr-screenshot.png',
    ]);
  });

  it('selects and wraps hero carousel slides', () => {
    component.selectHeroSlide(2);
    expect(component.activeHeroIndex).toBe(2);

    component.activeHeroIndex = 2;
    component.activeHeroIndex = (component.activeHeroIndex + 1) % component.heroSlides.length;
    expect(component.activeHeroIndex).toBe(0);
  });
=======
>>>>>>> origin/main
});
