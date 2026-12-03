import { Component } from '@angular/core';

@Component({
  selector: 'app-partners',
  standalone: false,
  templateUrl: './partners.component.html',
  styleUrls: ['./partners.component.css'],
})
export class PartnersComponent {
  readonly partnerCopies = [0, 1];

  readonly partnerLogos = [
    { name: 'Dangote Group', src: '/assets/images/partners/dangote.png', lightOnDark: true },
    { name: 'MTN Nigeria', src: '/assets/images/partners/mtn.svg' },
    { name: 'Zenith Bank', src: '/assets/images/partners/zenith.ico' },
    { name: 'Access Bank', src: '/assets/images/partners/access-bank.png' },
    { name: 'Flour Mills', src: '/assets/images/partners/fmn.png' },
    { name: 'BUA Group', src: '/assets/images/partners/bua.png' },
    { name: 'Guinness Nigeria', src: '/assets/images/partners/guinness.png' },
    { name: 'Indomie', src: '/assets/images/partners/indomie.png' },
    { name: 'First Bank', src: '/assets/images/partners/first-bank.svg' },
    { name: 'Chicken Republic', src: '/assets/images/partners/chicken-republic.png' },
    { name: 'Tantalizers', src: '/assets/images/partners/tantalizers.png' },
    { name: 'Honeywell', src: '/assets/images/partners/honeywell.ico' },
    { name: 'Oando', src: '/assets/images/partners/oando.svg', lightOnDark: true },
    { name: 'Julius Berger', src: '/assets/images/partners/julius-berger.svg' },
    { name: 'ARM Holdings', src: '/assets/images/partners/arm.svg', lightOnDark: true },
  ];

  readonly partners = [
    'Dangote Group',
    'MTN Nigeria',
    'Zenith Bank',
    'Access Bank',
    'Flour Mills',
    'BUA Group',
    'Guinness Nigeria',
    'Indomie',
    'First Bank',
    'GT Bank',
    'Shoprite',
    'Chicken Republic',
    'Tantalizers',
    'Sundry Foods',
    'PZ Cussons',
    'Honeywell',
    'Oando',
    'Seplat',
    'Julius Berger',
    'ARM Holdings',
  ];
}
