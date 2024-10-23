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
      iconClass: 'fas fa-user',
      url: '/human resources',
      title: 'Human Resources',
      description:
        'The Human Resources (HR) is tailored to enhance and automate every aspect of HR operations, from recruitment to payroll, and performance management.',
    },
    {
      iconClass: 'fa fa-truck',
      url: '/inventory',
      title: 'Inventory',
      description:
        ' In Optimax ERP, the Inventory Management is designed to provide businesses with full control over their stock levels and warehouse operations.',
    },
    {
      iconClass: 'fa fa-university',
      url: '/pos',
      title: 'POS',
      description:
        ' The ( POS ) is designed to manage and streamline retail and customer-facing sales processes.The POS system integrates with the ERP system.',
    },
    {
      iconClass: 'fa fa-shopping-cart',
      url: '/procurement',
      title: 'Procurement',
      description:
        'The Procurement in Optimax ERP is designed to manage the purchasing and supply chain processes of an organization efficiently and cost-effectivenes.',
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
