import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { BlogPost, BlogService } from '../../services/blog.service';
import { BlogAuthService, AuthUser } from '../../services/blog-auth.service';

@Component({
  selector: 'app-blog-admin',
  standalone: false,
  templateUrl: './blog-admin.component.html',
})
export class BlogAdminComponent implements OnInit, OnDestroy {
  user: AuthUser | null = null;
  posts: BlogPost[] = [];
  confirmDeleteId: string | null = null;
  deleting = false;

  searchQuery = '';
  filterCategory = 'All';
  categories = ['All', 'ERP', 'Finance', 'HR & Payroll', 'Technology', 'Procurement', 'CRM'];

  private sub?: Subscription;

  constructor(
    private blogService: BlogService,
    public auth: BlogAuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.user = this.auth.getCurrentUser();
    this.sub = this.blogService.posts$.subscribe((posts) => (this.posts = posts));
  }

  ngOnDestroy(): void { this.sub?.unsubscribe(); }

  get filteredPosts(): BlogPost[] {
    return this.posts.filter((p) => {
      const matchCat = this.filterCategory === 'All' || p.category === this.filterCategory;
      const matchSearch =
        !this.searchQuery ||
        p.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        p.author.toLowerCase().includes(this.searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }

  get totalPosts(): number { return this.posts.length; }
  get publishedPosts(): number { return this.posts.filter((p) => !this.blogService.isInitialPost(p.id)).length; }
  isDefault(id: string): boolean { return this.blogService.isInitialPost(id); }

  requestDelete(id: string): void { this.confirmDeleteId = id; }
  cancelDelete(): void { this.confirmDeleteId = null; }

  confirmDelete(): void {
    if (!this.confirmDeleteId || !this.auth.isAdmin()) return;
    this.deleting = true;
    const token = this.user?.token || '';
    this.blogService.deletePost(this.confirmDeleteId, token).subscribe(() => {
      this.deleting = false;
      this.confirmDeleteId = null;
    });
  }

  copyLink(slug: string): void {
    const url = `${window.location.origin}/blog/${slug}`;
    navigator.clipboard.writeText(url);
  }

  viewPost(slug: string): void { this.router.navigate(['/blog', slug]); }
  writeNew(): void { this.router.navigate(['/blog/admin/new']); }
  logout(): void { this.auth.logout(); this.router.navigate(['/blog']); }

  getCategoryDot(category: string): string {
    const map: Record<string, string> = {
      ERP: '#2e6276', Finance: '#2e6276', 'HR & Payroll': '#7c3aed',
      Technology: '#2EB270', Procurement: '#f97316', CRM: '#2EB270',
    };
    return map[category] || '#9ca3af';
  }
}
