// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-logo-marquee',
//   templateUrl: './logo-marquee.component.html',
//   styleUrl: './logo-marquee.component.css'
// })
// export class LogoMarqueeComponent {

// }


import { Component } from '@angular/core';

@Component({
  selector: 'app-logo-marquee',
  templateUrl: './logo-marquee.component.html',
  styleUrls: ['./logo-marquee.component.css']
})
export class LogoMarqueeComponent {
  logos = [
    { src: 'assets/images/logo.png', alt: 'Logo 1' },
    { src: 'assets/images/CAC.png', alt: 'Logo 2' },
    { src: 'assets/images/logo_two.jpg', alt: 'Logo 3' },
    { src: 'assets/images/logo_three.jpg', alt: 'Logo 1' },
    { src: 'assets/images/logo_four.jpg', alt: 'Logo 2' },
    { src: 'assets/images/logo.png', alt: 'Logo 1' },
    { src: 'assets/images/CAC.png', alt: 'Logo 2' },
    { src: 'assets/images/logo_two.jpg', alt: 'Logo 3' },
    // { src: 'assets/images/logo_five.jpg', alt: 'Logo 3' },
  ];
}
