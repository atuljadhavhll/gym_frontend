import {
  Component,
  Output,
  EventEmitter,
  Inject,
  Input,
  OnInit,
  OnChanges,
  SimpleChanges,
  HostListener,
  PLATFORM_ID
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { UserService } from '../user-service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-sidebar-component',
  standalone: false,
  templateUrl: './sidebar-component.html',
  styleUrls: ['./sidebar-component.scss']
})
export class SidebarComponent implements OnInit, OnChanges {
  @Input() collapsed = false;
  @Output() onToggle = new EventEmitter<boolean>();

  isCollapsed = false;
  isMobileOpen = false;
  isBrowser: boolean;

  // store last known width when running in browser
  private _innerWidth = 0;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private http: HttpClient,
    private authService: UserService,
    private router: Router
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    if (this.isBrowser) {
      this._innerWidth = window.innerWidth;
    }
  }

  ngOnInit(): void {
    this.isCollapsed = !!this.collapsed;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['collapsed'] && !changes['collapsed'].isFirstChange()) {
      this.isCollapsed = !!changes['collapsed'].currentValue;
    }
  }

  /**
   * Toggle behavior:
   * - Mobile (<= 1024): open/close overlay
   * - Desktop (> 1024): collapse/expand sidebar
   *
   * Guarded for SSR: do nothing on server.
   */
  toggleSidebarClientAware(): void {
    if (!this.isBrowser) return;

    const isMobile = this.getWindowWidth() <= 1024;
    if (isMobile) {
      this.isMobileOpen = !this.isMobileOpen;
    } else {
      this.isCollapsed = !this.isCollapsed;
      this.onToggle.emit(this.isCollapsed);
    }
  }

  closeMobile(): void {
    if (!this.isBrowser) return;
    this.isMobileOpen = false;
  }

  @HostListener('window:resize', [])
  onResize(): void {
    if (!this.isBrowser) return;
    this._innerWidth = this.getWindowWidth();

    // if switching to desktop ensure overlay is closed
    if (this._innerWidth > 1024 && this.isMobileOpen) {
      this.isMobileOpen = false;
    }
  }

  get isDesktop(): boolean {
    return this.isBrowser && this.getWindowWidth() > 1024;
  }

  private getWindowWidth(): number {
    if (!this.isBrowser) return 0;
    return typeof window !== 'undefined' ? window.innerWidth : 0;
  }

  logout(): void {
    // keep logout SSR-safe: only executed in browser when user clicks
    if (!this.isBrowser) {
      // fallback: clear session server-side not applicable here
      return;
    }

    this.http.post('http://localhost:8080/api/logout', { withCredentials: true })
      .subscribe({
        next: () => {
          this.authService.clearSession();
          this.router.navigate(['/login']);
        },
        error: () => {
          this.authService.clearSession();
          this.router.navigate(['/login']);
        }
      });
  }
}
