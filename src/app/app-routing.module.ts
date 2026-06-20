import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';

import { HomeComponent } from './pages/home.component';
import { OnboardingComponent } from './pages/onboard/onboarding/onboarding.component';
import { PricingComponent } from './pages/pricing/pricing.component';
import { PospageComponent } from './pages/pospage/pospage.component';
import { HrpageComponent } from './pages/hrpage/hrpage.component';
import { AccountingpageComponent } from './pages/accountingpage/accountingpage.component';
import { ProcurementpageComponent } from './pages/procurementpage/procurementpage.component';
import { ExpensepageComponent } from './pages/expensepage/expensepage.component';
import { CrmpageComponent } from './pages/crmpage/crmpage.component';
import { BlogpageComponent } from './pages/blogpage/blogpage.component';
import { ContactpageComponent } from './pages/contactpage/contactpage.component';
import { IndustrypageComponent } from './pages/industrypage/industrypage.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'get-started', component: OnboardingComponent },
  { path: 'pricing', component: PricingComponent },

  // Module pages
  { path: 'pos', component: PospageComponent },
  { path: 'hr', component: HrpageComponent },
  { path: 'accounting', component: AccountingpageComponent },
  { path: 'procurement', component: ProcurementpageComponent },
  { path: 'expense', component: ExpensepageComponent },
  { path: 'crm', component: CrmpageComponent },

  // General pages
  { path: 'blog', component: BlogpageComponent },
  { path: 'contact', component: ContactpageComponent },
  { path: 'industries/:slug', component: IndustrypageComponent },

  // Catch-all redirect
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      scrollPositionRestoration: 'enabled',
      anchorScrolling: 'enabled',
    }),
    CommonModule,
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
