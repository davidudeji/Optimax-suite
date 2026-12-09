import { DOCUMENT } from '@angular/common';
import { Inject, Injectable, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

const TAWK_SCRIPT_ID = 'tawk-messenger-script';
const HUMAN_REQUEST_PATTERN =
  /\b(?:speak|talk|chat|connect)\b.{0,40}\b(?:human|person|staff|representative|agent)\b|\b(?:human|person|staff|representative|agent)\b.{0,30}\b(?:please|available|join|help|support)\b/i;

export interface TawkApi {
  addEvent?: (eventName: string) => void;
  addTags?: (tags: string[]) => void;
  customStyle?: {
    visibility?: {
      desktop?: { position?: string; xOffset?: number; yOffset?: number };
      mobile?: { position?: string; xOffset?: number; yOffset?: number };
    };
    zIndex?: number;
  };
  hideWidget?: () => void;
  maximize?: () => void;
  minimize?: () => void;
  onBeforeLoad?: () => void;
  onChatEnded?: () => void;
  onChatHidden?: () => void;
  onChatMaximized?: () => void;
  onChatMessageVisitor?: (message: string) => void;
  onChatMinimized?: () => void;
  onLoad?: () => void;
  onStatusChange?: (status: string) => void;
  onUnreadCountChanged?: (unreadCount: number) => void;
  showWidget?: () => void;
  toggle?: () => void;
}

declare global {
  interface Window {
    Tawk_API?: TawkApi;
    Tawk_LoadStart?: Date;
  }
}

@Injectable({
  providedIn: 'root',
})
export class TawkService {
  readonly launcherVisible = signal(false);
  readonly chatOpen = signal(false);
  readonly widgetReady = signal(false);
  readonly unreadCount = signal(0);
  readonly agentStatus = signal<'online' | 'away' | 'offline'>('online');

  private initialized = false;
  private humanRequestMarked = false;
  private scriptLoadFailed = false;
  private pendingOpen = false;
  private isPublic = false;

  constructor(
    @Inject(DOCUMENT) private readonly document: Document,
    private readonly router: Router
  ) {}

  initialize(): void {
    if (this.initialized) {
      return;
    }

    this.initialized = true;
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => this.syncRoute(event.urlAfterRedirects));
  }

  toggleChat(): void {
    if (this.chatOpen()) {
      this.closeChat();
      return;
    }
    this.openChat();
  }

  openChat(): void {
    const view = this.document.defaultView;
    const api = view?.Tawk_API;

    if (this.scriptLoadFailed || (!this.document.getElementById(TAWK_SCRIPT_ID) && !api?.maximize)) {
      void this.router.navigateByUrl('/contact');
      return;
    }

    if (!this.widgetReady() || !api?.maximize) {
      this.pendingOpen = true;
      return;
    }

    this.pendingOpen = false;
    this.syncBodyChatState(true);
    api.showWidget?.();
    api.maximize();
    this.unreadCount.set(0);
  }

  closeChat(): void {
    this.pendingOpen = false;
    this.syncBodyChatState(false);
    const api = this.document.defaultView?.Tawk_API;
    api?.minimize?.();
    api?.hideWidget?.();
  }

  private syncRoute(url: string): void {
    this.isPublic = this.isPublicRoute(url);
    if (!this.isPublic) {
      this.launcherVisible.set(false);
      this.pendingOpen = false;
      this.syncBodyChatState(false);
      this.document.defaultView?.Tawk_API?.hideWidget?.();
      return;
    }

    const config = this.readConfiguration();
    if (!config) {
      this.launcherVisible.set(false);
      return;
    }

    this.launcherVisible.set(true);

    if (this.document.getElementById(TAWK_SCRIPT_ID)) {
      if (this.chatOpen()) {
        this.document.defaultView?.Tawk_API?.showWidget?.();
      }
      return;
    }

    if (this.scriptLoadFailed) {
      return;
    }

    this.loadWidget(config.propertyId, config.widgetId);
  }

  private isPublicRoute(url: string): boolean {
    const path = url.split(/[?#]/, 1)[0].replace(/\/+$/, '') || '/';
    return !/^\/blog\/admin(?:\/|$)/i.test(path);
  }

  private readConfiguration(): { propertyId: string; widgetId: string } | null {
    const propertyId = this.document
      .querySelector<HTMLMetaElement>('meta[name="tawk-property-id"]')
      ?.content.trim();
    const widgetId = this.document
      .querySelector<HTMLMetaElement>('meta[name="tawk-widget-id"]')
      ?.content.trim();

    return propertyId && widgetId ? { propertyId, widgetId } : null;
  }

  private loadWidget(propertyId: string, widgetId: string): void {
    const view = this.document.defaultView;
    if (!view) {
      console.error('Tawk.to chat could not initialize because the browser window is unavailable.');
      return;
    }

    view.Tawk_API = view.Tawk_API || {};
    view.Tawk_LoadStart = new Date();
    view.Tawk_API.customStyle = {
      visibility: {
        desktop: { position: 'br', xOffset: 24, yOffset: 24 },
        mobile: { position: 'br', xOffset: 16, yOffset: 16 },
      },
      zIndex: 45,
    };

    const existingOnLoad = view.Tawk_API.onLoad;
    view.Tawk_API.onBeforeLoad = () => {
      view.Tawk_API?.hideWidget?.();
    };
    view.Tawk_API.onLoad = () => {
      existingOnLoad?.();
      this.widgetReady.set(true);
      if (!this.isPublic) {
        this.syncBodyChatState(false);
        view.Tawk_API?.hideWidget?.();
        return;
      }
      if (this.pendingOpen) {
        this.openChat();
      } else {
        this.syncBodyChatState(false);
        view.Tawk_API?.hideWidget?.();
      }
    };
    view.Tawk_API.onChatMaximized = () => {
      this.syncBodyChatState(true);
      this.unreadCount.set(0);
    };
    view.Tawk_API.onChatMinimized = () => {
      this.syncBodyChatState(false);
      view.Tawk_API?.hideWidget?.();
    };
    view.Tawk_API.onChatHidden = () => {
      this.syncBodyChatState(false);
    };
    view.Tawk_API.onChatEnded = () => {
      if (!this.chatOpen()) {
        view.Tawk_API?.hideWidget?.();
      }
    };
    view.Tawk_API.onUnreadCountChanged = (unreadCount: number) => {
      const normalized = Math.max(0, Number(unreadCount) || 0);
      this.unreadCount.set(normalized);
    };
    view.Tawk_API.onStatusChange = (status: string) => {
      if (status === 'online' || status === 'away' || status === 'offline') {
        this.agentStatus.set(status);
      }
    };
    view.Tawk_API.onChatMessageVisitor = (message: string) => {
      if (HUMAN_REQUEST_PATTERN.test(message)) {
        this.markHumanRequest(view.Tawk_API);
      }
    };

    const script = this.document.createElement('script');
    script.id = TAWK_SCRIPT_ID;
    script.async = true;
    script.charset = 'UTF-8';
    script.setAttribute('crossorigin', '*');
    script.src = `https://embed.tawk.to/${encodeURIComponent(propertyId)}/${encodeURIComponent(widgetId)}`;
    script.onerror = () => {
      this.scriptLoadFailed = true;
      this.widgetReady.set(false);
      const shouldRedirect = this.pendingOpen;
      this.pendingOpen = false;
      console.error('Tawk.to chat failed to load. Check network access and widget configuration.');
      script.remove();
      if (shouldRedirect) {
        void this.router.navigateByUrl('/contact');
      }
    };
    this.document.head.appendChild(script);
  }

  private syncBodyChatState(isOpen: boolean): void {
    this.chatOpen.set(isOpen);
    this.document.body?.classList.toggle('tawk-chat-open', isOpen);
  }

  private markHumanRequest(api: TawkApi | undefined): void {
    if (this.humanRequestMarked) {
      return;
    }

    if (!api?.addTags || !api.addEvent) {
      console.error('Tawk.to chat does not expose the APIs needed to mark a human-agent request.');
      return;
    }

    this.humanRequestMarked = true;
    api.addTags(['human-request']);
    api.addEvent('human-agent-requested');
  }
}
