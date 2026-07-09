import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { BlogPost, BlogService } from '../../services/blog.service';
import { BlogAuthService } from '../../services/blog-auth.service';

const PAGE_SIZE = 6;

@Component({
  selector: 'app-blogpage',
  standalone: false,
  templateUrl: './blogpage.component.html',
})
export class BlogpageComponent implements OnInit, OnDestroy {
  allPosts: BlogPost[] = [];
  filteredPosts: BlogPost[] = [];
  displayedPosts: BlogPost[] = [];

  activeCategory = 'All';
  categories = ['All', 'ERP', 'Finance', 'HR & Payroll', 'Technology'];
  page = 1;

  private sub?: Subscription;

  constructor(public auth: BlogAuthService, private blogService: BlogService) {}

  ngOnInit(): void {
    this.sub = this.blogService.posts$.subscribe((posts) => {
      this.allPosts = posts;
      this.applyFilter(this.activeCategory);
    });
  }

  ngOnDestroy(): void { this.sub?.unsubscribe(); }

  applyFilter(category: string): void {
    this.activeCategory = category;
    this.page = 1;
    this.filteredPosts = category === 'All'
      ? this.allPosts
      : this.allPosts.filter((p) => p.category === category);
    this.displayedPosts = this.filteredPosts.slice(0, PAGE_SIZE);
  }

  loadMore(): void {
    this.page++;
    this.displayedPosts = this.filteredPosts.slice(0, this.page * PAGE_SIZE);
  }

  get hasMore(): boolean {
    return this.displayedPosts.length < this.filteredPosts.length;
  }
}
