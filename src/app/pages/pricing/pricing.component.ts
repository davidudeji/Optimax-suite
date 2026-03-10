import { Component } from '@angular/core';

@Component({
  selector: 'app-pricing',
  templateUrl: './pricing.component.html',
  styleUrl: './pricing.component.css',
})
export class PricingComponent {
  activeTab: 'pos' | 'hr' | 'accounting' = 'pos';
  isYearly = false;

  switchTab(tab: 'pos' | 'hr' | 'accounting') {
    this.activeTab = tab;
  }

  toggleBilling() {
    this.isYearly = !this.isYearly;
  }

  // POS prices
  get posStarterPrice(): string {
    return this.isYearly ? '13,750' : '15,000';
  }
  get posStarterNote(): string {
    return this.isYearly ? 'Billed as ₦165,000 / year' : 'Or ₦165,000 billed annually';
  }
  get posGrowthPrice(): string {
    return this.isYearly ? '22,917' : '25,000';
  }
  get posGrowthNote(): string {
    return this.isYearly ? 'Billed as ₦275,000 / year' : 'Or ₦275,000 billed annually';
  }

  // HR prices
  get hrBeginnerPrice(): string {
    return this.isYearly ? '22,500' : '25,000';
  }
  get hrBeginnerNote(): string {
    return this.isYearly ? 'Billed as ₦270,000 / year' : 'Or ₦300,000 billed annually';
  }
  get hrExpertPrice(): string {
    return this.isYearly ? '27,000' : '30,000';
  }
  get hrExpertNote(): string {
    return this.isYearly ? 'Billed as ₦324,000 / year' : 'Or ₦360,000 billed annually';
  }

  // Accounting prices
  get accountingGrowthPrice(): string {
    return this.isYearly ? '9,167' : '10,000';
  }
  get accountingGrowthNote(): string {
    return this.isYearly ? 'Billed as ₦110,000 / year' : 'Or ₦110,000 billed annually';
  }
  get accountingVipPrice(): string {
    return this.isYearly ? '22,500' : '25,000';
  }
  get accountingVipNote(): string {
    return this.isYearly ? 'Billed as ₦270,000 / year' : 'Or ₦300,000 billed annually';
  }
}