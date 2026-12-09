import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TawkService } from '../../tawk.service';

@Component({
  selector: 'app-tawk-launcher',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      *ngIf="tawkService.launcherVisible() && !tawkService.chatOpen()"
      class="tawk-launcher-wrap"
    >
      <button
        type="button"
        class="tawk-launcher-btn"
        (click)="tawkService.openChat()"
        aria-label="Open OptimaX live support chat"
        title="Chat with OptimaX Support"
      >
        <span class="tawk-status-dot" [attr.data-status]="tawkService.agentStatus()" aria-hidden="true"></span>
        <svg class="tawk-launcher-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M8 10h8M8 14h5m-9 6l1.4-4.2A8.5 8.5 0 1120.5 12 8.5 8.5 0 019.8 19.6L4 20z" />
        </svg>
        <span class="tawk-launcher-label">Support</span>
        <span *ngIf="tawkService.unreadCount() > 0" class="tawk-unread-badge">
          {{ tawkService.unreadCount() > 9 ? '9+' : tawkService.unreadCount() }}
        </span>
      </button>
    </div>
  `,
  styles: [`
    .tawk-launcher-wrap {
      position: fixed;
      z-index: 45;
      right: 24px;
      bottom: 24px;
    }

    .tawk-launcher-btn {
      position: relative;
      display: inline-flex;
      height: 50px;
      min-width: 50px;
      align-items: center;
      justify-content: center;
      gap: 9px;
      padding: 0 18px 0 16px;
      border-radius: 9999px;
      border: 1.5px solid rgb(68 237 196 / 0.44);
      background: linear-gradient(145deg, #06253D 0%, var(--navy) 100%);
      color: var(--on-navy);
      font-family: inherit;
      font-size: 13.5px;
      font-weight: 700;
      letter-spacing: -0.01em;
      cursor: pointer;
      box-shadow: 0 14px 34px rgb(1 30 52 / 0.42), 0 0 0 4px rgb(68 237 196 / 0.08);
      transition: transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease, background 180ms ease;
    }

    .tawk-launcher-btn:hover {
      transform: translateY(-2px);
      border-color: var(--on-navy-accent);
      box-shadow: 0 18px 38px rgb(1 30 52 / 0.5), 0 0 0 5px rgb(68 237 196 / 0.14);
    }

    .tawk-launcher-btn:focus-visible {
      outline: 2px solid var(--on-navy-accent);
      outline-offset: 3px;
    }

    .tawk-launcher-icon {
      width: 20px;
      height: 20px;
      flex-shrink: 0;
      color: var(--on-navy-accent);
    }

    .tawk-status-dot {
      width: 8px;
      height: 8px;
      flex-shrink: 0;
      border-radius: 9999px;
      background: var(--on-navy-accent);
      box-shadow: 0 0 0 3px rgb(68 237 196 / 0.2);
    }

    .tawk-status-dot[data-status="away"],
    .tawk-status-dot[data-status="offline"] {
      background: var(--on-navy-muted);
      box-shadow: none;
    }

    .tawk-unread-badge {
      position: absolute;
      top: -6px;
      right: -4px;
      display: inline-flex;
      min-width: 22px;
      height: 22px;
      align-items: center;
      justify-content: center;
      padding: 0 6px;
      border-radius: 9999px;
      border: 2px solid var(--navy);
      background: var(--on-navy-accent);
      color: var(--navy);
      font-size: 11px;
      font-weight: 800;
      line-height: 1;
    }

    @media (max-width: 640px) {
      .tawk-launcher-wrap {
        right: 16px;
        bottom: max(16px, env(safe-area-inset-bottom));
      }

      .tawk-launcher-btn {
        width: 52px;
        height: 52px;
        padding: 0;
      }

      .tawk-launcher-label,
      .tawk-status-dot {
        display: none;
      }

      .tawk-launcher-icon {
        width: 22px;
        height: 22px;
      }
    }

    @media print {
      .tawk-launcher-wrap {
        display: none !important;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .tawk-launcher-btn {
        transition: none;
      }
    }
  `],
})
export class TawkLauncherComponent {
  constructor(public readonly tawkService: TawkService) {}
}
