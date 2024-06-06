import { Component, HostListener, ElementRef, ViewChildren, QueryList, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-erpmodule-selection',
  templateUrl: './erpmodule-selection.component.html',
  styleUrl: './erpmodule-selection.component.css'
})
export class ERPModuleSelectionComponent implements AfterViewInit{
  
    @ViewChildren('erpModule') erpModules!: QueryList<ElementRef>;

  modules = [
    {
      name: 'Inventory Management',
      image: 'assets/images/Inventory.jpg',
      description: 'Our inventory management module goes beyond basic tracking, offering real-time visibility, automated replenishment, and insightful analytics to empower you with complete stock control, streamlining your operations and optimizing your business for success.'
      // description: 'Manage your inventory efficiently with real-time tracking and automation.'
    },
    {
      name: 'Sales',
      image: 'assets/images/Sales.jpg',
      description: 'Our sales module goes beyond order processing. It empowers your sales team with efficient tools to manage the entire sales cycle, from generating quotes and tracking opportunities to streamlining order fulfillment and invoicing. This translates to increased efficiency, improved customer service, and maximized revenue opportunities for your business.'
      // description: 'Boost your sales with powerful analytics and CRM tools.'
    },
    {
      name: 'Finance',
      image: 'assets/images/Finance.jpg',
      description: 'Our finance module transcends bookkeeping, providing a centralized hub for managing payables, receivables, and comprehensive financial reporting. This streamlines your financial processes, ensures data accuracy, and empowers informed decision-making for long-term business success.'
      // description: 'Keep your finances in check with robust accounting and financial reporting.'
    },
    {
      name: 'Human Resource(HR)',
      image: 'assets/images/HR.jpg',
      description: 'Our Human Resource(HR) module transcends basic employee record-keeping. It empowers you to manage the entire employee lifecycle, from attracting top talent through streamlined recruitment to cultivating a productive and engaged workforce with comprehensive onboarding, performance management, and payroll processing tools. This translates to a strong employer brand and a thriving work environment.'
      // description: 'Streamline your HR processes with efficient employee management solutions.'
    },
    {
      name: 'Production',
      image: 'assets/images/Production.jpg',
      description: 'Our production module goes beyond work order creation. It empowers you to optimize the entire production process, from efficient scheduling and material management to real-time production tracking and quality control. This translates to increased efficiency, reduced waste, and on-time delivery, ultimately boosting customer satisfaction and profitability.'
      // description: 'Optimize your production workflow with advanced planning and scheduling tools.'
    },
    {
      name: 'Procurement',
      image: 'assets/images/procurement.jpg',
      description: 'Our procurement module transcends traditional purchasing by empowering you to source efficiently, negotiate effectively, and manage purchases seamlessly within a single platform. This translates to a strategic advantage, optimizing costs, building stronger supplier relationships, and ultimately driving profitability and growth for your business.'
    }
  ];

  ngAfterViewInit() {
    this.checkScroll();
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.checkScroll();
  }

  private checkScroll() {
    const triggerPoint = window.innerHeight / 1.3;

    this.erpModules.forEach((module, index) => {
      const pos = module.nativeElement.getBoundingClientRect().top;
      if (pos < triggerPoint) {
        module.nativeElement.classList.add(index % 2 === 0 ? 'slide-in-left' : 'slide-in-right');
      }
    });
  }

  selectModule(module: any) {
    alert(`You selected: ${module.name}`);
  }
}
