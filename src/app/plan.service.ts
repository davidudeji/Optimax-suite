import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class PlanService {
  private currentStep: number = 1;

  constructor(private router: Router) { }

  getCurrentStep(): number {
    return this.currentStep;
  }

  goToStep(step: number): void {
    this.currentStep = step;
    this.router.navigate([`/choose-plan-step${step}`]);
  }

  nextStep(): void {
    if (this.currentStep < 3) {
      this.goToStep(this.currentStep + 1);
    }
  }

  previousStep(): void {
    if (this.currentStep > 1) {
      this.goToStep(this.currentStep - 1);
    }
  }
}
