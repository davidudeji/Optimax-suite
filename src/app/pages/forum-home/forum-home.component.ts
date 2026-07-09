import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ForumService, ForumCategory, ForumThread } from '../../services/forum.service';
import { ForumAuthService } from '../../services/forum-auth.service';

@Component({
  selector: 'app-forum-home',
  standalone: false,
  templateUrl: './forum-home.component.html',
})
export class ForumHomeComponent implements OnInit {
  categories: ForumCategory[] = [];
  recentThreads: ForumThread[] = [];
  loading = true;

  constructor(
    private forumService: ForumService,
    private forumAuthService: ForumAuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.forumService.getCategories().subscribe({
      next: (cats) => {
        this.categories = cats;
      },
      error: () => {},
    });

    this.forumService.getThreads(undefined, 0, 10).subscribe({
      next: (page) => {
        this.recentThreads = page.content;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  getCategoryIcon(icon: string): string {
    const map: { [key: string]: string } = {
      lightbulb: '💡',
      bug: '🐛',
      sparkles: '✨',
      megaphone: '📢',
      'chat-bubble': '💬',
    };
    return map[icon] || '💬';
  }

  goToNewThread(): void {
    if (!this.forumAuthService.isLoggedIn()) {
      this.router.navigate(['/community/new']);
    } else {
      this.router.navigate(['/community/new']);
    }
  }

  formatRelativeTime(dateStr: string): string {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }
}
