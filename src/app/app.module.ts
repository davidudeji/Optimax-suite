import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
// import { HomeComponent } from './home/home.component';
// import { NavigationComponent } from './navigation/navigation.component';
// import { LogoMarqueeComponent } from './logo-marquee/logo-marquee.component';
// import { FooterComponent } from './footer/footer.component';
// import { AngularAnimateComponent } from './angular-animate/angular-animate.component';
// import { AnimateFeatureComponent } from './animate-feature/animate-feature.component';
// import { SecondBannerComponent } from './second-banner/second-banner.component';
// import { ERPServiceComponent } from './erp-service/erp-service.component';
// import { BannerComponent } from './banner/banner.component';
// import { QComponent } from './q/q.component';
import { SubscribeComponent } from './subscribe/subscribe.component';
// import { CounterSectionComponent } from './counter-section/counter-section.component';
// import { StaffsComponent } from './staffs/staffs.component';
// import { ErpPriceComponent } from './erp-price/erp-price.component';
// import { SignupComponent } from './signup/signup.component';
// import { ChoosePlanStep1Component } from './choose-plan-step1/choose-plan-step1.component';
// import { ChoosePlanStep2Component } from './choose-plan-step2/choose-plan-step2.component';
// import { ChoosePlanStep3Component } from './choose-plan-step3/choose-plan-step3.component';
// import { PlanNavigationComponent } from './plan-navigation/plan-navigation.component';
// import { ChoosePlanStep4Component } from './choose-plan-step4/choose-plan-step4.component';
// import { SmallScreenNavbarComponent } from './small-screen-navbar/small-screen-navbar.component';
import { HttpBackend, HttpClientModule } from '@angular/common/http';
// import { FeaturesComponent } from './features/features.component';
// import { FinancialComponent } from './financial/financial.component';
// import { BackgroundComponent } from './background/background.component';
// import { KeyrollComponent } from './keyroll/keyroll.component';
// import { UsecaseComponent } from './usecase/usecase.component';
// import { HeroComponent } from './hero/hero.component';
// import { CorevaluesComponent } from './corevalues/corevalues.component';
// import { AllmodulesComponent } from './allmodules/allmodules.component';
// import { InventoryComponent } from './inventory/inventory.component';
// import { InventorybackComponent } from './inventoryback/inventoryback.component';
// import { InventorykeyComponent } from './inventorykey/inventorykey.component';
// import { InventorybenefitsComponent } from './inventorybenefits/inventorybenefits.component';
// import { InventoryfaqComponent } from './inventoryfaq/inventoryfaq.component';
// import { PosComponent } from './pos/pos.component';
// import { PosheroComponent } from './poshero/poshero.component';
// import { PositemsComponent } from './positems/positems.component';
// import { PosfaqComponent } from './posfaq/posfaq.component';
// import { PosbenefitsComponent } from './posbenefits/posbenefits.component';
// import { ProcurementComponent } from './procurement/procurement.component';
// import { ProcurementheroComponent } from './procurementhero/procurementhero.component';
// import { ProcurementitemsComponent } from './procurementitems/procurementitems.component';
// import { ProcurementfaqComponent } from './procurementfaq/procurementfaq.component';
import { ContactmapComponent } from './contactmap/contactmap.component';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
// import { ContactUsComponent } from './contact-us/contact-us.component';
// import { TestimonialCarouselComponent } from './testimonial-carousel/testimonial-carousel.component';
// import { AccountComponent } from './account/account.component';
// import { AccountheroComponent } from './accounthero/accounthero.component';
// import { AccountitemsComponent } from './accountitems/accountitems.component';
// import { AccountbenefitComponent } from './accountbenefit/accountbenefit.component';
// import { AccountfaqComponent } from './accountfaq/accountfaq.component';
// import { ResourcesComponent } from './resources/resources.component';
// import { HumanresourcesComponent } from './humanresources/humanresources.component';
// import { HumanresourcesheroComponent } from './humanresourceshero/humanresourceshero.component';
// import { HumanresourceitemComponent } from './humanresourceitem/humanresourceitem.component';
// import { HumanresourcelistComponent } from './humanresourcelist/humanresourcelist.component';
// import { HumanresourcefeaturesComponent } from './humanresourcefeatures/humanresourcefeatures.component';
// import { HumanresourcefaqComponent } from './humanresourcefaq/humanresourcefaq.component';
// import { CRMComponent } from './crm/crm.component';
// import { CRMheroComponent } from './crmhero/crmhero.component';
// import { CRMitemsComponent } from './crmitems/crmitems.component';
// import { CRMfeaturesComponent } from './crmfeatures/crmfeatures.component';
// import { CRMcoreComponent } from './crmcore/crmcore.component';
// import { ExpenseComponent } from './expense/expense.component';
// import { ExpenseheroComponent } from './expensehero/expensehero.component';
// import { ExpenseitemsComponent } from './expenseitems/expenseitems.component';
// import { ExpensefeaturesComponent } from './expensefeatures/expensefeatures.component';
// import { ExpenselistComponent } from './expenselist/expenselist.component';
// import { ResourcesitemComponent } from './resourcesitem/resourcesitem.component';
// import { BlogComponent } from './blog/blog.component';
// import { BloghomeComponent } from './bloghome/bloghome.component';
// import { OnboardingComponent } from './onboard/onboarding/onboarding.component';
// import { BusinessInfoStepComponent } from './onboard/onboarding/steps/business-info-step/business-info-step.component';
// import { DomainStepComponent } from './onboard/onboarding/steps/domain-step/domain-step.component';
// import { SuperAdminStepComponent } from './onboard/onboarding/steps/super-admin-step/super-admin-step.component';
import { RecaptchaModule } from 'ng-recaptcha';
import { RECAPTCHA_V3_SITE_KEY, RecaptchaV3Module } from 'ng-recaptcha';
import { HeroComponent } from './pages/home/hero/hero.component';
import { FeaturesComponent } from './pages/home/features/features.component';
import { RouterModule } from '@angular/router';
import { OnboardingComponent } from './pages/onboard/onboarding/onboarding.component';
import { SuperAdminStepComponent } from './pages/onboard/onboarding/steps/super-admin-step/super-admin-step.component';
import { DomainStepComponent } from './pages/onboard/onboarding/steps/domain-step/domain-step.component';
import { BusinessInfoStepComponent } from './pages/onboard/onboarding/steps/business-info-step/business-info-step.component';
import { HomeComponent } from './pages/home.component';
import { PricingComponent } from './pages/pricing/pricing.component';

import { NavigationComponent } from './navigation/navigation.component';
import { PospageComponent } from './pages/pospage/pospage.component';
import { HrpageComponent } from './pages/hrpage/hrpage.component';
// import { BusinessInfoStepComponent } from './onboard/onboarding/steps/business-info-step/business-info-step.component';
// import { HeroComponent } from './hero/hero.component';
// import { FooterComponent } from './footer/footer.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    NavigationComponent,
    HeroComponent,
    FeaturesComponent,
    OnboardingComponent,
    SuperAdminStepComponent,
    DomainStepComponent,
    BusinessInfoStepComponent,
    // HomeComponent,
    PricingComponent,
    PospageComponent,
    HrpageComponent,
    // FooterComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    RouterModule,
    AppRoutingModule,
    SubscribeComponent,
    ContactmapComponent,
    ReactiveFormsModule,
    // ContactUsComponent,
    NgSelectModule,
    HttpClientModule,
    RecaptchaModule,
    RecaptchaV3Module,
    CommonModule,
  ],
  providers: [
    {
      provide: RECAPTCHA_V3_SITE_KEY,
      useValue: '6LdoOAosAAAAAJ0HNQztpmK1jIS1NLdZtxjY2V8x',
    },
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  bootstrap: [AppComponent],
})
export class AppModule {}
