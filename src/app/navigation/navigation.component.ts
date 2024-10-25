import { Component, HostListener, Renderer2 } from '@angular/core';

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.css'],
})
export class NavigationComponent {
  menuItems = [
    { text: 'About us', link: '#' },
    { text: 'Our story', link: '#' },
    { text: 'Rural revival', link: '#' },
    { text: 'Press', link: '#' },
    { text: 'Events', link: '#' },
    { text: 'Careers', link: '#' },
    { text: 'Humans of Zoho', link: '#' },
    { text: 'The Long Game', link: '#' },
  ];
  isScrolled: boolean = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const verticalOffset =
      window.pageYOffset ||
      document.documentElement.scrollTop ||
      document.body.scrollTop ||
      0;

    this.isScrolled = verticalOffset > 50;
  }

  mobileMenuActive: boolean = false;

  activeDropdown: string | null = null;

  toggleMobileMenu() {
    this.mobileMenuActive = !this.mobileMenuActive;
  }

  toggleDropdown(dropdown: string | null) {
    this.activeDropdown = dropdown;
  }
}
