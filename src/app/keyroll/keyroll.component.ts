import {
  Component,
  HostListener,
  ElementRef,
  ViewChildren,
  QueryList,
  AfterViewInit,
} from '@angular/core';

@Component({
  selector: 'app-keyroll',
  templateUrl: './keyroll.component.html',
  styleUrls: ['./keyroll.component.css'],
})
export class KeyrollComponent implements AfterViewInit {
  @ViewChildren('serviceItem') serviceItems!: QueryList<ElementRef>;

  services = [
    {
      title: 'Centralized Financial Hub',
      description:
        'OptimaX acts as a single platform that consolidates financial data from multiple departments, enabling easy access to all financial information in one place. This reduces reliance on spreadsheets, manual data entry, or fragmented financial systems across departments.',
    },
    {
      iconClass: '',
      title: 'Automated Data Collection and Synchronization',
      description:
        'The platform likely integrates directly with department-specific tools (e.g., payroll software, invoicing systems, ERP systems, CRM, etc.), automatically syncing and updating data. This reduces the chance of human error and ensures that financial information is always current.',
    },
    {
      iconClass: '',
      title: 'Improved Financial Accuracy',
      description:
        'By automating the collection and consolidation of data, OptimaX eliminates manual data entry errors, such as duplication or misreporting, leading to higher data accuracy. This is especially critical for organizations that need precise data for compliance and audit purposes.',
    },
    {
      iconClass: '',
      title: 'Customizable Dashboards',

      description:
        'OptimaX might provide customizable dashboards where users can see key performance indicators (KPIs) specific to their business needs. These dashboards offer a visual overview of income, expenses, profitability, and financial trends, helping decision-makers act quickly on insights.',
    },
    {
      iconClass: '',
      title: 'Real-Time Financial Tracking',

      description:
        'With the ability to gather data in real-time, OptimaX can give businesses up-to-the-minute insights into their financial position. This is particularly important for cash flow management, allowing companies to address potential issues before they become problematic.',
    },
    {
      iconClass: '',
      title: 'Scalability',

      description:
        'For growing businesses, OptimaX could offer scalability, meaning it can handle increasing data complexity and volume as the organization expands. This could be important for companies undergoing rapid growth or mergers, as the system would still manage larger datasets efficiently.',
    },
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
