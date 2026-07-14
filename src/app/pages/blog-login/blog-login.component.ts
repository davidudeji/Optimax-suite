import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { BlogAuthService } from '../../services/blog-auth.service';
import { BlogService } from '../../services/blog.service';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Component({
  selector: 'app-blog-login',
  standalone: false,
  templateUrl: './blog-login.component.html',
})
export class BlogLoginComponent {
  username = '';
  password = '';
  loading = false;
  error = '';
  showPassword = false;

  constructor(
    private auth: BlogAuthService,
    private blogService: BlogService,
    private router: Router
  ) {
    if (this.auth.isAuthenticated()) {
      this.router.navigate(['/blog/admin/new']);
    }
  }

  login(): void {
    if (!this.username || !this.password) {
      this.error = 'Please enter your username and password.';
      return;
    }
    this.error = '';
    this.loading = true;
    this.auth.login({ username: this.username, password: this.password }).subscribe((res) => {
      this.loading = false;
      if (res.success) {
        this.backfillAuthorNames();
        this.router.navigate(['/blog/admin/new']);
      } else {
        this.error = res.error || 'Login failed. Please try again.';
      }
    });
  }

  private backfillAuthorNames(): void {
    const user = this.auth.getCurrentUser();
    if (!user || user.fullname === user.username) return;

    const posts = this.blogService.getAllPosts();
    const stale = posts.filter(p => p.author === user.username);
    if (!stale.length) return;

    const updates = stale.map(p =>
      this.blogService.updatePost(p.id, {
        author: user.fullname,
        authorInitial: user.fullname.charAt(0).toUpperCase(),
      }, user.token).pipe(catchError(() => of(null)))
    );

    forkJoin(updates).subscribe();
  }
}
