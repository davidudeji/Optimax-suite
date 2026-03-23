import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
})
export class HeroComponent implements OnInit, OnDestroy {
  // videos = [
  //   {
  //     src: 'https://drive.google.com/file/d/1oKTRKw3zyWOIKZ2sytkvbHy4Wa6tmELw/preview',
  //     label: 'Point of Sale',
  //   },
  //   {
  //     src: 'https://drive.google.com/file/d/1oKTRKw3zyWOIKZ2sytkvbHy4Wa6tmELw/preview',
  //     label: 'HR & Payroll',
  //   },
  //   {
  //     src: 'https://drive.google.com/file/d/1oKTRKw3zyWOIKZ2sytkvbHy4Wa6tmELw/preview',
  //     label: 'Accounting',
  //   },
  // ];
  videos: { src: SafeResourceUrl; label: string }[] = [];

  activeIndex = 1; // start with middle card focused
  isDragging = false;
  private dragStartY = 0;
  private dragThreshold = 40;
  constructor(private sanitizer: DomSanitizer) {}

  ngOnInit() {
    this.videos = [
      {
        src: this.sanitizer.bypassSecurityTrustResourceUrl(
          'https://www.youtube.com/embed/_7CsHZxtZb0',
        ),
        label: 'Video 1',
      },
      {
        src: this.sanitizer.bypassSecurityTrustResourceUrl(
          'https://drive.google.com/file/d/1oKTRKw3zyWOIKZ2sytkvbHy4Wa6tmELw/preview',
        ),
        label: 'Video 2',
      },
      {
        src: this.sanitizer.bypassSecurityTrustResourceUrl(
          'https://www.youtube.com/embed/DpyCo34XqZY',
        ),
        label: 'Video 3',
      },
    ];
  }
  ngOnDestroy() {}

  prev() {
    if (this.activeIndex > 0) this.activeIndex--;
  }

  next() {
    if (this.activeIndex < this.videos.length - 1) this.activeIndex++;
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
