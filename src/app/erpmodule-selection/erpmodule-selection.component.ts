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
      name: 'Inventory',
      image: 'assets/images/Inventory.jpg',
      description: 'Manage your inventory efficiently with real-time tracking and automation.'
    },
    {
      name: 'Sales',
      image: 'assets/images/Sales.jpg',
      description: 'Boost your sales with powerful analytics and CRM tools.'
    },
    {
      name: 'Finance',
      image: 'assets/images/Finance.jpg',
      description: 'Keep your finances in check with robust accounting and financial reporting.'
    },
    {
      name: 'HR',
      image: 'assets/images/HR.jpg',
      description: 'Streamline your HR processes with efficient employee management solutions.'
    },
    {
      name: 'Production',
      image: 'assets/images/Production.jpg',
      description: 'Optimize your production workflow with advanced planning and scheduling tools.'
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
