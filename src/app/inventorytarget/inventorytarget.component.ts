import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-inventorytarget',
  templateUrl: './inventorytarget.component.html',
  styleUrls: ['./inventorytarget.component.css'], // Corrected to styleUrls
})
export class InventorytargetComponent implements OnInit {
  @ViewChild('videoPlayer') videoPlayer!: ElementRef<HTMLVideoElement>;

  videoSource: SafeResourceUrl;
  isPlaying = false;
  currentTime = 0;
  videoUrl: string = 'assets/images/inventori.mp4'; // Updated to point to the assets folder

  constructor(private sanitizer: DomSanitizer) {
    this.videoSource = this.sanitizer.bypassSecurityTrustResourceUrl(
      this.videoUrl
    );
  }

  ngOnInit() {
    setInterval(() => {
      if (this.videoPlayer && this.videoPlayer.nativeElement) {
        this.currentTime = this.videoPlayer.nativeElement.currentTime;
      }
    }, 1000);
  }
}
