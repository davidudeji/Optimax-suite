import { Component } from '@angular/core';
import { PlanService } from '../plan.service';

@Component({
  selector: 'app-choose-plan-step1',
  templateUrl: './choose-plan-step1.component.html',
  styleUrls: ['./choose-plan-step1.component.css']
})
export class ChoosePlanStep1Component {
  // Carousel for plan steps
  planSteps = ['Step 1', 'Step 2', 'Step 3'];
  activePlanStepIndex = 0;

  // Carousel for images and writeups
  carouselItems = [
    { description: 'Integrate and automate your business processes to increase efficiency and reduce costs.', 
      image: 'assets/images/Finance.jpg' },
    { title: 'Feature 2', image: 'assets/images/feature2.jpg' },
    { title: 'Feature 3', image: 'assets/images/feature3.jpg' }
  ];
  activeImageIndex = 0;
activeIndex: any;

  constructor(private planService: PlanService) { }

  prevPlanStep(): void {
    this.activePlanStepIndex = (this.activePlanStepIndex > 0) ? this.activePlanStepIndex - 1 : this.planSteps.length - 1;
  }

  nextPlanStep(): void {
    this.activePlanStepIndex = (this.activePlanStepIndex < this.planSteps.length - 1) ? this.activePlanStepIndex + 1 : 0;
  }

  prevImage(): void {
    this.activeImageIndex = (this.activeImageIndex > 0) ? this.activeImageIndex - 1 : this.carouselItems.length - 1;
  }

  nextImage(): void {
    this.activeImageIndex = (this.activeImageIndex < this.carouselItems.length - 1) ? this.activeImageIndex + 1 : 0;
  }

  onSubmit(): void {
    // Add form validation and submission logic
    this.planService.nextStep();
  }
}
