import { Component, HostListener, ElementRef, ViewChild, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-animate-feature',
  templateUrl: './animate-feature.component.html',
  styleUrls: ['./animate-feature.component.css']
})
export class AnimateFeatureComponent implements AfterViewInit {
  @ViewChild('featureSection')
  featureSection!: ElementRef;

  animationTriggered = false;

  features = [
    { iconClass: 'fas fa-tachometer-alt', title: 'Streamlined Operations', description: 'Integrate and automate your business processes to increase efficiency and reduce costs.', top: 0, left: 0 },
    { iconClass: 'fas fa-chart-line', title: 'Real-time Analytics', description: 'Gain insights with real-time data analytics to make informed business decisions.', top: 0, left: 0 },
    { iconClass: 'fas fa-lock', title: 'Enhanced Security', description: 'Protect your data with robust security features and compliance management.', top: 0, left: 0 },
    { iconClass: 'fas fa-users', title: 'User-Friendly Interface', description: 'Enjoy an intuitive and user-friendly interface designed for all users.', top: 0, left: 0 },
    { iconClass: 'fas fa-globe', title: 'Access From Anywhere', description: 'Access your data and applications from anywhere with an internet connection.', top: 0, left: 0 },
    { iconClass: 'fas fa-comments', title: 'Live Chat Support', description: 'Get instant support and assistance through live chat.', top: 0, left: 0 }
  ];

  constructor(private el: ElementRef) { }

  ngAfterViewInit() {
    this.checkScroll();
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.checkScroll();
  }

  private checkScroll() {
    if (this.animationTriggered) {
      return; 
    }

    const triggerPoint = window.innerHeight / 1.1;
    const featureSectionPos = this.featureSection.nativeElement.getBoundingClientRect().top;

    if (featureSectionPos < triggerPoint) {
      this.animationTriggered = true; 
      this.randomizePositions();
    }
  }

  private randomizePositions() {
    const featureList = this.featureSection.nativeElement.querySelector('.feature-list');
    const featureItems = featureList.querySelectorAll('.feature-item');

    featureItems.forEach((item: HTMLElement) => {
      const randomTop = Math.floor(Math.random() * (featureList.offsetHeight - item.offsetHeight));
      const randomLeft = Math.floor(Math.random() * (featureList.offsetWidth - item.offsetWidth));

      item.style.top = `${randomTop}px`;
      item.style.left = `${randomLeft}px`;
    });

    setTimeout(() => {
      featureItems.forEach((item: HTMLElement) => {
        item.style.transition = 'ease-out, left 1.5s ease-out';
        item.style.top = '0';
        item.style.left = '0';
      });
    }, 100);
  }
}
