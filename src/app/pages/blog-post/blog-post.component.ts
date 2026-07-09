import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription, combineLatest } from 'rxjs';
import { BlogPost, BlogService } from '../../services/blog.service';

@Component({
  selector: 'app-blog-post',
  standalone: false,
  templateUrl: './blog-post.component.html',
})
export class BlogPostComponent implements OnInit, OnDestroy {
  post: BlogPost | undefined;
  relatedPosts: BlogPost[] = [];
  loading = true;   // true until the service has finished its first fetch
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

      // Reset state on slug change
      this.loading = true;
      this.notFound = false;
      this.post = undefined;

      // Wait for BOTH the posts list AND the ready signal before deciding 404
      const dataSub = combineLatest([
        this.blogService.posts$,
        this.blogService.ready$,
      ]).subscribe(([posts, ready]) => {
        this.post = posts.find((p) => p.slug === slug);

        if (this.post) {
          this.loading = false;
          this.notFound = false;
          this.relatedPosts = posts
            .filter((p) => p.category === this.post!.category && p.slug !== slug)
            .slice(0, 3);
        } else if (ready) {
          // Fetch is complete and post still not found — it genuinely doesn't exist
          this.loading = false;
          this.notFound = true;
        }
        // If !ready && !post: still loading, keep spinner
      });

      this.subs.push(dataSub);
    });
    this.subs.push(routeSub);
  }

  ngOnDestroy(): void { this.subs.forEach((s) => s.unsubscribe()); }

  goBack(): void { this.router.navigate(['/blog']); }

  copyLink(): void {
    navigator.clipboard.writeText(window.location.href).then(() => {
      this.linkCopied = true;
      setTimeout(() => (this.linkCopied = false), 2500);
    });
  }
}
