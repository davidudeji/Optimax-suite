import { Meta, Title } from '@angular/platform-browser';
import { SeoMetadataService } from './seo-metadata.service';

describe('SeoMetadataService', () => {
  let service: SeoMetadataService;
  let titleService: jasmine.SpyObj<Title>;
  let metaService: Meta;

  beforeEach(() => {
    titleService = jasmine.createSpyObj<Title>('Title', ['setTitle']);
    metaService = new Meta(document);
    service = new SeoMetadataService(titleService, metaService, document);
  });

  afterEach(() => {
    document.head
      .querySelectorAll('meta[name="description"], meta[name="robots"], meta[name^="twitter:"], meta[property^="og:"], link[rel="canonical"]')
      .forEach((element) => element.remove());
  });

  it('updates page title, share metadata, and a normalized canonical URL', () => {
    service.update({
      title: 'Guide | OptimaX',
      description: 'A practical guide.',
      path: 'blog/guide/?source=campaign',
    });

    expect(titleService.setTitle).toHaveBeenCalledWith('Guide | OptimaX');
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content'))
      .toBe('A practical guide.');
    expect(document.querySelector('meta[property="og:url"]')?.getAttribute('content'))
      .toBe('https://optimaxsuites.com/blog/guide');
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href'))
      .toBe('https://optimaxsuites.com/blog/guide');
  });

  it('applies noindex metadata when a page should not appear in search', () => {
    service.update({
      title: 'Page Not Found | OptimaX Suites',
      description: 'The page could not be found.',
      path: '/missing-page',
      robots: 'noindex,follow',
    });

    expect(document.querySelector('meta[name="robots"]')?.getAttribute('content'))
      .toBe('noindex,follow');
  });
});
