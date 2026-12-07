import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export interface SeoMetadata {
  title: string;
  description: string;
  path: string;
  image?: string;
  robots?: string;
}

@Injectable({ providedIn: 'root' })
export class SeoMetadataService {
  private readonly siteOrigin = 'https://optimaxsuites.com';
  private readonly defaultImage = `${this.siteOrigin}/assets/images/optimax-dashboard-hero.png`;

  constructor(
    private readonly titleService: Title,
    private readonly metaService: Meta,
    @Inject(DOCUMENT) private readonly document: Document
  ) {}

  update(metadata: SeoMetadata): void {
    const path = this.normalizePath(metadata.path);
    const canonicalUrl = `${this.siteOrigin}${path}`;
    const imageUrl = metadata.image
      ? new URL(metadata.image, `${this.siteOrigin}/`).toString()
      : this.defaultImage;

    this.titleService.setTitle(metadata.title);
    this.metaService.updateTag({ name: 'description', content: metadata.description });
    this.metaService.updateTag({ name: 'robots', content: metadata.robots ?? 'index,follow' });
    this.metaService.updateTag({ property: 'og:type', content: 'website' });
    this.metaService.updateTag({ property: 'og:title', content: metadata.title });
    this.metaService.updateTag({ property: 'og:description', content: metadata.description });
    this.metaService.updateTag({ property: 'og:url', content: canonicalUrl });
    this.metaService.updateTag({ property: 'og:image', content: imageUrl });
    this.metaService.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.metaService.updateTag({ name: 'twitter:title', content: metadata.title });
    this.metaService.updateTag({ name: 'twitter:description', content: metadata.description });
    this.metaService.updateTag({ name: 'twitter:image', content: imageUrl });

    let canonical = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.rel = 'canonical';
      this.document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }

  private normalizePath(path: string): string {
    const pathname = path.split(/[?#]/)[0].replace(/\/+$/, '');
    if (!pathname) {
      return '/';
    }
    return pathname.startsWith('/') ? pathname : `/${pathname}`;
  }
}
