import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TawkService {
  // private tawkToScript: HTMLScriptElement | null = null;

  // constructor() {}

  // loadTawkTo() {
  //   if (!this.tawkToScript) {
  //     (this.tawkToScript = document.createElement('script')),
  //       (s0 = document.getElementsByTagName('script')[0]);
  //     this.tawkToScript.src =
  //       'https://embed.tawk.to/6703d98c02d78d1a30eda249/1i9jgjjqr';
  //     this.tawkToScript.async = true;
  //     this.tawkToScript.charset = 'UTF-8';
  //     document.body.appendChild(this.tawkToScript);
  //   }
  // }

  // loadTawkTo() {
  //   if (!this.tawkToScript) {
  //     this.tawkToScript = document.createElement('script');
  //     const s0 = document.getElementsByTagName('script')[0]; // Declare s0 here
  //     this.tawkToScript.src =
  //       'https://embed.tawk.to/6703d98c02d78d1a30eda249/1i9jgjjqr';
  //     this.tawkToScript.async = true;
  //     this.tawkToScript.charset = 'UTF-8';
  //     document.body.appendChild(this.tawkToScript);
  //   }
  // }

  constructor() {
    this.loadTawk();
  }

  private loadTawk(): void {
    const tawkScript = document.createElement('script');
    tawkScript.type = 'text/javascript';
    tawkScript.async = true;
    tawkScript.src = 'https://embed.tawk.to/6703d98c02d78d1a30eda249/1i9jgjjqr';
    tawkScript.charset = 'UTF-8';
    tawkScript.setAttribute('crossorigin', '*');
    document.body.appendChild(tawkScript);
  }
}
