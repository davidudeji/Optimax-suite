import { Component, effect, signal } from '@angular/core';
import { OnboardingService } from './onboarding.service';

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

  isSucessful = this.ob.success.asReadonly();
  constructor(public ob: OnboardingService) {
     effect(() => {
    console.log('success changed :', this.isSucessful());
  });

  console.log(this.step())
  }


  hasUnsavedChanges() {
    return !this.ob.isComplete();
  }



  next() { this.step.update(s => Math.min(3, s + 1)); }
  prev() { this.step.update(s => Math.max(1, s - 1)); }

  goToMail() {
  window.open('https://mail.google.com', '_blank');
  }

}
