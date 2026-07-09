import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BlogPost, BlogService } from '../../services/blog.service';

@Component({
  selector: 'app-blog-post',
  standalone: false,
  templateUrl: './blog-post.component.html',
})
export class BlogPostComponent implements OnInit {
  post: BlogPost | undefined;
  relatedPosts: BlogPost[] = [];
  notFound = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private blogService: BlogService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug') || '';
      this.post = this.blogService.getPostBySlug(slug);
      if (!this.post) {
        this.notFound = true;
        return;
      }
      this.relatedPosts = this.blogService
        .getPostsByCategory(this.post.category)
        .filter((p) => p.slug !== slug)
        .slice(0, 3);
    });
  }

  goBack(): void {
    this.router.navigate(['/blog']);
  }
}
