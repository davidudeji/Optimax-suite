import { Router } from '@angular/router';
import { TawkService } from './tawk.service';
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'ERP_landingPage';

  constructor(private tawkService: TawkService, private router: Router) {}


  hideLayout(): boolean {
    return this.router.url === '/get-started';
  }
}
