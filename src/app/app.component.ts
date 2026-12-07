import { DOCUMENT } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { TawkService } from './tawk.service';
import { SeoMetadata, SeoMetadataService } from './seo-metadata.service';

type RouteMetadata = Omit<SeoMetadata, 'path'>;

const HOME_METADATA: RouteMetadata = {
  title: 'OptimaX ERP | One platform for your business',
  description:
    'Manage finance, people, sales, procurement and operations with OptimaX ERP. Explore one business platform built to support clearer visibility and coordinated work.',
};

const ROUTE_METADATA: Record<string, RouteMetadata> = {
  '/': HOME_METADATA,
  '/get-started': {
    title: 'Get Started | OptimaX ERP',
    description: 'Create an OptimaX account and find the right business platform setup for your team.',
    robots: 'noindex,follow',
  },
  '/pricing': {
    title: 'ERP Pricing | OptimaX Suites',
    description: 'Compare OptimaX ERP plans, modules, and implementation options for your business.',
  },
  '/pos': {
    title: 'Point of Sale Software | OptimaX ERP',
    description: 'Manage retail sales, payments, and store operations with OptimaX POS.',
  },
  '/hr': {
    title: 'HR and Payroll Software | OptimaX ERP',
    description: 'Coordinate employee records, HR workflows, and payroll with OptimaX ERP.',
  },
  '/accounting': {
    title: 'Accounting Software | OptimaX ERP',
    description: 'Manage business finances, accounting workflows, and financial reporting with OptimaX ERP.',
  },
  '/procurement': {
    title: 'Procurement Software | OptimaX ERP',
    description: 'Organize purchasing, approvals, and supplier workflows with OptimaX ERP.',
  },
  '/expense': {
    title: 'Expense Management Software | OptimaX ERP',
    description: 'Track business expenses and coordinate expense approvals with OptimaX ERP.',
  },
  '/crm': {
    title: 'Customer Relationship Management | OptimaX ERP',
    description: 'Organize customer relationships, sales activity, and business follow-up with OptimaX ERP.',
  },
  '/blog': {
    title: 'Business Insights and ERP Guides | OptimaX Suites',
    description: 'Explore business technology insights, ERP guides, and product updates from OptimaX Suites.',
  },
  '/blog/admin/login': {
    title: 'Blog Admin Login | OptimaX Suites',
    description: 'Sign in to manage OptimaX Suites articles.',
    robots: 'noindex,nofollow',
  },
  '/blog/admin': {
    title: 'Blog Admin | OptimaX Suites',
    description: 'Manage OptimaX Suites articles.',
    robots: 'noindex,nofollow',
  },
  '/blog/admin/new': {
    title: 'Create Article | OptimaX Suites',
    description: 'Create an OptimaX Suites article.',
    robots: 'noindex,nofollow',
  },
  '/contact': {
    title: 'Contact OptimaX Suites | Request a Demo',
    description: 'Contact OptimaX Suites to discuss your business needs and request a product demonstration.',
  },
  '/community': {
    title: 'OptimaX Community | Share Ideas and Get Help',
    description: 'Join the OptimaX community to ask questions, share ideas, and discuss the product.',
  },
  '/community/new': {
    title: 'Start a Discussion | OptimaX Community',
    description: 'Start a discussion with the OptimaX community.',
    robots: 'noindex,follow',
  },
  '/community/verify': {
    title: 'Account Verification | OptimaX Community',
    description: 'Verify your OptimaX community account.',
    robots: 'noindex,nofollow',
  },
};

const MODULE_DETAIL_PATHS = new Set([
  '/inventory-management',
  '/sales-management',
  '/vendor-management',
]);

const CLOUD_PATHS = new Set([
  '/optima-xcloud',
  '/optima-xcloud/platform',
  '/optima-xcloud/integrations',
  '/optima-xcloud/solutions',
  '/optima-xcloud/migration',
  '/optima-xcloud/pricing',
  '/optima-xcloud/documentation',
]);

const NOT_FOUND_METADATA: RouteMetadata = {
  title: 'Page Not Found | OptimaX Suites',
  description: 'The page you requested could not be found. Return to the OptimaX Suites homepage or contact our team.',
  robots: 'noindex,follow',
};

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  standalone: false,
})
export class AppComponent {
  isHomeRoute = false;

  constructor(
    tawkService: TawkService,
    router: Router,
    seoMetadataService: SeoMetadataService,
    @Inject(DOCUMENT) document: Document
  ) {
    tawkService.initialize();
    const initialPath = (
      document.defaultView?.location.pathname ?? router.url
    )
      .split(/[?#]/)[0]
      .replace(/\/+$/, '');
    this.isHomeRoute = initialPath.length === 0;

    router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        const path = event.urlAfterRedirects.split(/[?#]/)[0].replace(/\/+$/, '');
        this.isHomeRoute = path.length === 0;
        const normalizedPath = path || '/';
        const metadata = this.getMetadata(normalizedPath);
        if (metadata) {
          seoMetadataService.update({ ...metadata, path: normalizedPath });
        }
      });
  }

  private getMetadata(path: string): RouteMetadata | null {
    if (CLOUD_PATHS.has(path) || MODULE_DETAIL_PATHS.has(path)) {
      return null;
    }

    const exactMetadata = ROUTE_METADATA[path];
    if (exactMetadata) {
      return exactMetadata;
    }

    if (path.startsWith('/blog/')) {
      if (path.startsWith('/blog/admin/')) {
        return NOT_FOUND_METADATA;
      }
      return null;
    }
    if (path.startsWith('/industries/')) {
      return null;
    }
    if (path.startsWith('/community/category/')) {
      return {
        title: 'Community Category | OptimaX',
        description: 'Browse discussions and questions from the OptimaX community.',
      };
    }
    if (path.startsWith('/community/thread/')) {
      return {
        title: 'Community Discussion | OptimaX',
        description: 'Read a discussion from the OptimaX community.',
      };
    }
    return NOT_FOUND_METADATA;
  }
}
