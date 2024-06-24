import { Component, HostListener, ElementRef, ViewChildren, QueryList, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-erp-service',
  templateUrl: './erp-service.component.html',
  styleUrl: './erp-service.component.css'
})
export class ERPServiceComponent implements AfterViewInit {
  @ViewChildren('serviceItem') serviceItems!: QueryList<ElementRef>;

  services = [
    {
      iconClass: 'fa fa-certificate',
      title: ' Generate Your Financial Statement',
      description: 'Consolidates all your financial data from various departments, ensuring all income, expenses, assets, and liabilities are accurately recorded.'
    },
    {
      iconClass: 'fas fa-cogs',
      title: 'Customization',
      description: 'Tailor the ERP system to fit your specific business needs and workflows.'
    },
    {
      iconClass: 'fa fa-book',
      // iconClass: 'fas fa-chart-pie',
      title: 'Keep Your Books Up to Date',
      description: 'OptimaX simplifies bookkeeping, ensuring your financial records are accurate, up-to-date, and compliant with industry standards.'
    },
    {
      iconClass: 'fas fa-cloud',
      title: 'Cloud Hosting',
      description: 'Access your ERP system from anywhere with secure and reliable cloud hosting.'
    },
    {
      iconClass: 'fas fa-life-ring',
      title: 'Support and Maintenance',
      description: 'Get continuous support and maintenance to ensure your system runs smoothly.'
    },
    {
      iconClass: 'fas fa-chart-pie',
      title: 'Data Migration',
      description: 'Seamlessly migrate your existing data to the new ERP system with minimal downtime.'
    }

  ];

  animationTriggered = false;

  ngAfterViewInit() {
    this.checkScroll();
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.checkScroll();
  }

  private checkScroll() {
    const triggerPoint = window.innerHeight / 1.1;

    if (this.animationTriggered) {
      return;
    }

    this.serviceItems.forEach((item, index) => {
      const pos = item.nativeElement.getBoundingClientRect().top;
      if (pos < triggerPoint) {
        item.nativeElement.classList.add(index % 2 === 0 ? 'slide-in-left' : 'slide-in-right');
      }
    });

    const featureSectionPos = this.serviceItems.first.nativeElement.getBoundingClientRect().top;
    if (featureSectionPos < triggerPoint) {
      this.animationTriggered = true;
    }
  }
}
