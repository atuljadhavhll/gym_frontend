import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard-component',
  standalone: false,
  templateUrl: './dashboard-component.html',
  styleUrl: './dashboard-component.scss',
})
export class DashboardComponent {
 isSidebarCollapsed = false;
  innerWidth = 0;

  constructor(private router: Router) {
    if (typeof window !== 'undefined') {
      this.innerWidth = window.innerWidth;
    }
  }

  handleSidebarToggle(collapsed: boolean) {
    this.isSidebarCollapsed = collapsed;
  }

  onBottomNavNavigate(route: string) {
    if (route) {
      this.router.navigateByUrl(route);
    }
  }

  get isDesktop(): boolean {
    return this.innerWidth > 1024;
  }

  @HostListener('window:resize')
  onResize() {
    if (typeof window !== 'undefined') {
      this.innerWidth = window.innerWidth;
    }
  }
}