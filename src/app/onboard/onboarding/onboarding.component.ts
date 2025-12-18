import { Component, computed, effect, signal } from '@angular/core';
import { OnboardingService } from './onboarding.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-onboarding',
  templateUrl: './onboarding.component.html',
  styleUrl: './onboarding.component.scss'
})
export class OnboardingComponent {
  steps = [{name: 'Business Registration', label: "Register your business details"}, {name: 'Domain Selection', label: "Choose your domain name"}, {name: 'Super Admin Setup', label: "Create your admin account"}];
  step = signal(1);
  submitting = signal(false);
  Math = Math
  admin = computed(() => this.ob.superAdmin());
  domain = computed<string | null>(() => this.ob.domain() as string | null);;

  message: string =""
  isSucessful = this.ob.success.asReadonly();
  resendInProgress = signal(false);
  constructor(public ob: OnboardingService, private http: HttpClient,) {
   
    effect(() => {
      console.log('Admin changed:', this.admin());
      console.log('Domain changed:', this.domain());
    });

   
  }


  hasUnsavedChanges() {
    return !this.ob.isComplete();
  }



  next() { this.step.update(s => Math.min(3, s + 1)); }
  prev() { this.step.update(s => Math.max(1, s - 1)); }

  goToMail() {
  window.open('https://mail.google.com', '_blank');
  }


  triggerResend() {
    this.resendInProgress.set(true);
         const headers = new HttpHeaders({
        'X-Tenant-ID': this.domain()?.toLowerCase() || ''
        });

    const body = {
      email: this.admin()?.email || '',
      apiKey: "ApiKey 644667b7c973660f0d1e8dd3dcf20de1"
    }
     this.http
      .post('https://prod.optimaxsuites.com/x/api/v2/auth/resend/verification/link', body, {headers})
      .subscribe({
        next: (response: any) => {
          this.message = `A verification link has been sent to ${this.admin()?.email}`;
        },
        error: (error) => {
          this.message = "Resending confirmation failed. Please try again later.";
    this.resendInProgress.set(false)

        },
      });
  }

}
