import {
  Component,
  HostListener,
  ElementRef,
  ViewChildren,
  QueryList,
  AfterViewInit,
} from '@angular/core';

@Component({
  selector: 'app-erp-service',
  templateUrl: './erp-service.component.html',
  styleUrl: './erp-service.component.css',
})
export class ERPServiceComponent implements AfterViewInit {
  @ViewChildren('serviceItem') serviceItems!: QueryList<ElementRef>;

  services = [
    {
      iconClass: 'fa fa-certificate',
      url: '/finance',
      title: ' Generate Your Financial Statement',
      description:
        'OptimaX consolidates all your financial data from various departments, ensuring all income, expenses, assets, and liabilities are accurately recorded.',
    },
    {
      iconClass: 'fa fa-bar-chart',
      // iconClass: 'fas fa-cogs',
      title: 'Inventory',
      description:
        ' OptimaX, optimizes inventory management through cloud-based solutions, enhancing real-time visibility and operational efficiency.',
    },
    {
      iconClass: 'fa fa-book',

      // iconClass: 'fas fa-chart-pie',
      title: 'Keep Your Books Up to Date',
      description:
        'OptimaX simplifies bookkeeping, ensuring your financial records are accurate, up-to-date, and compliant with industry standards.',
    },
    {
      iconClass: 'fa fa-table',
      // iconClass: 'fas fa-cloud',
      title: 'Procurement',
      description:
        'OptimaX streamlines the purchasing process through cloud-based solutions, enhancing supplier management, cost control, and procurement efficiency.',
    },
    // {
    //   iconClass: 'fas fa-life-ring',
    //   title: 'Support and Maintenance',
    //   description: 'Get continuous support and maintenance to ensure your system runs smoothly.'
    // },
    // {
    //   iconClass: 'fas fa-chart-pie',
    //   title: 'Data Migration',
    //   description: 'Seamlessly migrate your existing data to the new ERP system with minimal downtime.'
    // }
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
      console.log(this.serviceItems);
      const pos = item.nativeElement.getBoundingClientRect().top;
      if (pos < triggerPoint) {
        item.nativeElement.classList.add(
          index % 2 === 0 ? 'slide-in-left' : 'slide-in-right'
        );
      }
    });

    const featureSectionPos =
      this.serviceItems.first.nativeElement.getBoundingClientRect().top;
    if (featureSectionPos < triggerPoint) {
      this.animationTriggered = true;
    }
  }
}
