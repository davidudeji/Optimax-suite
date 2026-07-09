import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BlogAuthService, AuthUser } from '../../services/blog-auth.service';
import { BlogService } from '../../services/blog.service';

const CATEGORY_COLORS: Record<string, string> = {
  ERP: '#2e6276',
  Finance: '#2e6276',
  'HR & Payroll': '#7c3aed',
  Technology: '#2EB270',
  Procurement: '#f97316',
  CRM: '#2EB270',
};

@Component({
  selector: 'app-blog-create',
  standalone: false,
  templateUrl: './blog-create.component.html',
})
export class BlogCreateComponent implements OnInit {
  user: AuthUser | null = null;

  title = '';
  excerpt = '';
  content = '';
  category = 'ERP';
  author = '';
  image = '';
  imageAlt = '';
  readTime = '';

  categories = ['ERP', 'Finance', 'HR & Payroll', 'Technology', 'Procurement', 'CRM'];

  submitting = false;
  submitted = false;
  newSlug = '';

  constructor(
    private auth: BlogAuthService,
    private blogService: BlogService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.user = this.auth.getCurrentUser();
    if (this.user) this.author = this.user.fullname || this.user.username;
  }

  get authorInitial(): string {
    return this.author ? this.author.charAt(0).toUpperCase() : '?';
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/blog']);
  }

  submit(): void {
    if (!this.title.trim() || !this.excerpt.trim() || !this.content.trim()) return;

    this.submitting = true;
    const slug = this.blogService.slugify(this.title);
    const post = this.blogService.createPost({
      slug,
      title: this.title.trim(),
      excerpt: this.excerpt.trim(),
      content: this.content.trim(),
      category: this.category,
      categoryColor: CATEGORY_COLORS[this.category] || '#2e6276',
      author: this.author.trim() || 'OptimaX Team',
      authorInitial: this.authorInitial,
      authorColor: CATEGORY_COLORS[this.category] || '#2e6276',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      readTime: this.readTime.trim() || this.estimateReadTime(this.content),
      image: this.image.trim() || 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80',
      imageAlt: this.imageAlt.trim() || this.title,
    });

    this.submitting = false;
    this.submitted = true;
    this.newSlug = post.slug;
  }

  private estimateReadTime(text: string): string {
    const words = text.replace(/<[^>]+>/g, '').split(/\s+/).length;
    const minutes = Math.max(1, Math.round(words / 200));
    return `${minutes} min read`;
  }

  viewPost(): void {
    this.router.navigate(['/blog', this.newSlug]);
  }

  writeAnother(): void {
    this.title = '';
    this.excerpt = '';
    this.content = '';
    this.category = 'ERP';
    this.image = '';
    this.imageAlt = '';
    this.readTime = '';
    this.submitted = false;
    this.newSlug = '';
  }
}
