import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-mobile-bottom-nav',
  standalone: false,
  templateUrl: './mobile-bottom-nav.html',
  styleUrl: './mobile-bottom-nav.scss',
})
export class MobileBottomNav {
  @Output() navigate = new EventEmitter<string>();

  // helper used by template to emit route strings
  go(route: string) {
    this.navigate.emit(route);
  }
}
