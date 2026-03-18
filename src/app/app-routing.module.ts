import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavigationComponent } from './navigation/navigation.component';
// import { HomeComponent } from './home/home.component';
import { OnboardingComponent } from './pages/onboard/onboarding/onboarding.component';
import { AppComponent } from './app.component';
import { HomeComponent } from './pages/home.component';
import { PricingComponent } from './pages/pricing/pricing.component';
import { PospageComponent } from './pages/pospage/pospage.component';
import { HrpageComponent } from './pages/hrpage/hrpage.component';
import { CommonModule } from '@angular/common';
// import { OnboardingComponent } from './onboard copy/onboarding/onboarding.component';
// import { ErpPriceComponent } from './erp-price/erp-price.component';
// import { ChoosePlanStep1Component } from './choose-plan-step1/choose-plan-step1.component';
// import { ChoosePlanStep2Component } from './choose-plan-step2/choose-plan-step2.component';
// import { ChoosePlanStep3Component } from './choose-plan-step3/choose-plan-step3.component';
// import { ChoosePlanStep4Component } from './choose-plan-step4/choose-plan-step4.component';
// import { SignupComponent } from './signup/signup.component';
// import { ContactUsComponent } from './contact-us/contact-us.component';
// import { FeaturesComponent } from './features/features.component';
// import { FinancialComponent } from './financial/financial.component';
// import { AllmodulesComponent } from './allmodules/allmodules.component';
// import { InventoryComponent } from './inventory/inventory.component';
// import { PosComponent } from './pos/pos.component';
// import { ProcurementComponent } from './procurement/procurement.component';
// import { TawkService } from './tawk.service';
// import { AccountComponent } from './account/account.component';
// import { ResourcesComponent } from './resources/resources.component';
// import { HumanresourcesComponent } from './humanresources/humanresources.component';
// import { CRMComponent } from './crm/crm.component';
// import { ExpenseComponent } from './expense/expense.component';
// import { BlogComponent } from './blog/blog.component';
// import { OnboardingComponent } from './onboard/onboarding/onboarding.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'navigation/:navigation', component: NavigationComponent },
  // { path: 'resources', component: ResourcesComponent },
  // { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  // { path: 'signup', component: SignupComponent },
  // { path: '', redirectTo: '/pricing', pathMatch: 'full' },
  // { path: 'pricing', component: ErpPriceComponent },
  // { path: 'choose-plan-step1', component: ChoosePlanStep1Component },
  // { path: 'choose-plan-step2', component: ChoosePlanStep2Component },
  // { path: 'choose-plan-step3', component: ChoosePlanStep3Component },
  // { path: 'choose-plan-step4', component: ChoosePlanStep4Component },
  // { path: '', component: FeaturesComponent },
  // { path: 'contact-us', component: ContactUsComponent },
  // { path: 'signup', component: SignupComponent },
  // { path: 'finance', component: FinancialComponent },
  // { path: 'all-modules', component: AllmodulesComponent },
  // { path: 'inventory', component: InventoryComponent },
  // { path: 'pos', component: PosComponent },
  // { path: 'procurement', component: ProcurementComponent },
  // { path: 'tawk', component: TawkService },
  // { path: 'account', component: AccountComponent },
  // { path: 'human resources', component: HumanresourcesComponent },
  // { path: 'crm', component: CRMComponent },
  // { path: 'expense', component: ExpenseComponent },
  // { path: 'faq', component: ResourcesComponent },
  // { path: 'blog', component: BlogComponent },
  { path: 'get-started', component: OnboardingComponent },
  { path: 'pricing', component: PricingComponent },
  { path: 'pos', component: PospageComponent },
  {path: 'hr', component: HrpageComponent}
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      scrollPositionRestoration: 'enabled',
      anchorScrolling: 'enabled',
      
    }),
    CommonModule
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
