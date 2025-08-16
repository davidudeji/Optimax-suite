import { Component, signal } from '@angular/core';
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
  constructor(public ob: OnboardingService) {
    
  }

  hasUnsavedChanges() {
    return !this.ob.isComplete();
  }

  next() { this.step.update(s => Math.min(3, s + 1)); }
  prev() { this.step.update(s => Math.max(1, s - 1)); }
}
