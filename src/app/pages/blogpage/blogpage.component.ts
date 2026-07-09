import { Component, OnInit } from '@angular/core';
import { BlogPost, BlogService } from '../../services/blog.service';
import { BlogAuthService } from '../../services/blog-auth.service';

const PAGE_SIZE = 6;

@Component({
  selector: 'app-blogpage',
  standalone: false,
  templateUrl: './blogpage.component.html',
})
export class BlogpageComponent implements OnInit {
  allPosts: BlogPost[] = [];
  filteredPosts: BlogPost[] = [];
  displayedPosts: BlogPost[] = [];

  activeCategory = 'All';
  categories = ['All', 'ERP', 'Finance', 'HR & Payroll', 'Technology'];
  page = 1;

  constructor(public auth: BlogAuthService, private blogService: BlogService) {}

  ngOnInit(): void {
    this.allPosts = this.blogService.getAllPosts();
    this.applyFilter('All');
  }

  applyFilter(category: string): void {
    this.activeCategory = category;
    this.page = 1;
    this.filteredPosts =
      category === 'All'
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
