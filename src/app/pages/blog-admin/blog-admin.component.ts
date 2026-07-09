import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BlogPost, BlogService } from '../../services/blog.service';
import { BlogAuthService, AuthUser } from '../../services/blog-auth.service';

@Component({
  selector: 'app-blog-admin',
  standalone: false,
  templateUrl: './blog-admin.component.html',
})
export class BlogAdminComponent implements OnInit {
  user: AuthUser | null = null;
  posts: BlogPost[] = [];
  confirmDeleteId: string | null = null;

  searchQuery = '';
  filterCategory = 'All';
  categories = ['All', 'ERP', 'Finance', 'HR & Payroll', 'Technology', 'Procurement', 'CRM'];

  constructor(
    private blogService: BlogService,
    private auth: BlogAuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.user = this.auth.getCurrentUser();
    this.loadPosts();
  }

  loadPosts(): void {
    this.posts = this.blogService.getAllPosts();
  }

  get filteredPosts(): BlogPost[] {
    return this.posts.filter(p => {
      const matchCat = this.filterCategory === 'All' || p.category === this.filterCategory;
      const matchSearch = !this.searchQuery ||
        p.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        p.author.toLowerCase().includes(this.searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }

  get totalPosts(): number { return this.posts.length; }
  get userPosts(): number {
    return this.posts.filter(p => !this.blogService.isInitialPost(p.id)).length;
  }

  isInitial(id: string): boolean {
    return this.blogService.isInitialPost(id);
  }

  requestDelete(id: string): void {
    this.confirmDeleteId = id;
  }

  cancelDelete(): void {
    this.confirmDeleteId = null;
  }

  confirmDelete(): void {
    if (this.confirmDeleteId) {
      this.blogService.deletePost(this.confirmDeleteId);
      this.loadPosts();
      this.confirmDeleteId = null;
    }
  }

  viewPost(slug: string): void {
    this.router.navigate(['/blog', slug]);
  }

  writeNew(): void {
    this.router.navigate(['/blog/admin/new']);
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/blog']);
  }

  getCategoryDot(category: string): string {
    const map: Record<string, string> = {
      ERP: '#2e6276',
      Finance: '#2e6276',
      'HR & Payroll': '#7c3aed',
      Technology: '#2EB270',
      Procurement: '#f97316',
      CRM: '#2EB270',
    };
    return map[category] || '#9ca3af';
  }
}
