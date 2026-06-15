import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
})
export class HeroComponent implements OnInit, OnDestroy {
  images: { src: string; alt: string }[] = [];

  activeIndex = 1; // start with middle card focused
  isDragging = false;
  private dragStartY = 0;
  private dragThreshold = 40;

  ngOnInit() {
    this.images = [
      {
        src: 'assets/images/1.jpeg',
        alt: 'Point of Sale',
      },
      {
        src: 'assets/images/4.jpeg',
        alt: 'HR & Payroll',
      },
      {
        src: 'assets/images/8.jpeg',
        alt: 'Accounting',
      },
    ];
  }
  ngOnDestroy() {}

  prev() {
    if (this.activeIndex > 0) this.activeIndex--;
  }

  next() {
    if (this.activeIndex < this.images.length - 1) this.activeIndex++;
  }

  onDragStart(e: MouseEvent | TouchEvent) {
    this.isDragging = true;
    this.dragStartY =
      e instanceof MouseEvent ? e.clientY : e.touches[0].clientY;
  }

  @HostListener('mousemove', ['$event'])
  @HostListener('touchmove', ['$event'])
  onDragMove(e: MouseEvent | TouchEvent) {
    if (!this.isDragging) return;
    const y = e instanceof MouseEvent ? e.clientY : e.touches[0].clientY;
    const delta = this.dragStartY - y;
    if (Math.abs(delta) > this.dragThreshold) {
      delta > 0 ? this.next() : this.prev();
      this.isDragging = false;
    }
  }

  @HostListener('mouseup')
  @HostListener('touchend')
  onDragEnd() {
    this.isDragging = false;
  }

  // Wheel scroll on the carousel
  onWheel(e: WheelEvent) {
    e.preventDefault();
    if (e.deltaY > 0) this.next();
    else this.prev();
  }

  getCardState(i: number): 'active' | 'above' | 'below' {
    if (i === this.activeIndex) return 'active';
    if (i < this.activeIndex) return 'above';
    return 'below';
  }
}