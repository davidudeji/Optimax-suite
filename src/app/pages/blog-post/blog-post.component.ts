import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { BlogPost, BlogService } from '../../services/blog.service';

@Component({
  selector: 'app-blog-post',
  standalone: false,
  templateUrl: './blog-post.component.html',
})
export class BlogPostComponent implements OnInit, OnDestroy {
  post: BlogPost | undefined;
  relatedPosts: BlogPost[] = [];
  notFound = false;
  linkCopied = false;

  private subs: Subscription[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private blogService: BlogService
  ) {}

  ngOnInit(): void {
    const routeSub = this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug') || '';
      const postsSub = this.blogService.posts$.subscribe((posts) => {
        this.post = posts.find((p) => p.slug === slug);
        this.notFound = !this.post;
        if (this.post) {
          this.relatedPosts = posts
            .filter((p) => p.category === this.post!.category && p.slug !== slug)
            .slice(0, 3);
        }
      });
      this.subs.push(postsSub);
    });
    this.subs.push(routeSub);
  }

  ngOnDestroy(): void { this.subs.forEach((s) => s.unsubscribe()); }

  goBack(): void { this.router.navigate(['/blog']); }

  copyLink(): void {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      this.linkCopied = true;
      setTimeout(() => (this.linkCopied = false), 2500);
    });
  }
}
