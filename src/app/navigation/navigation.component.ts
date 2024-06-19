import { Component } from '@angular/core';

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.css']
})
export class NavigationComponent {
  mobileMenuActive: boolean = false;
  activeDropdown: string | null = null;

  toggleMobileMenu() {
    this.mobileMenuActive = !this.mobileMenuActive;
  }

  toggleDropdown(dropdown: string | null) {
    this.activeDropdown = dropdown;
  }
}
