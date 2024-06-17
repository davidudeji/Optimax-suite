import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { NavigationComponent } from './navigation/navigation.component';
import { LogoMarqueeComponent } from './logo-marquee/logo-marquee.component';
import { FooterComponent } from './footer/footer.component';
import { FlexContainerComponent } from './flex-container/flex-container.component';
import { LiveChatComponent } from './live-chat/live-chat.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { FirstBannerComponent } from './first-banner/first-banner.component';
import { AngularAnimateComponent } from './angular-animate/angular-animate.component';
import { AnimateFeatureComponent } from './animate-feature/animate-feature.component';
import { SecondBannerComponent } from './second-banner/second-banner.component';
import { ERPModuleSelectionComponent } from './erpmodule-selection/erpmodule-selection.component';
import { ERPServiceComponent } from './erp-service/erp-service.component';
import { BannerComponent } from './banner/banner.component';
import { QComponent } from './q/q.component';
import { SubscribeComponent } from './subscribe/subscribe.component';
import { CounterSectionComponent } from './counter-section/counter-section.component';
import { StaffsComponent } from './staffs/staffs.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    NavigationComponent,
    LogoMarqueeComponent,
    FooterComponent,
    FlexContainerComponent,
    LiveChatComponent,
    DashboardComponent,
    FirstBannerComponent,
    AngularAnimateComponent,
    AnimateFeatureComponent,
    SecondBannerComponent,
    ERPModuleSelectionComponent,
    ERPServiceComponent,
    BannerComponent,
    QComponent,
    SubscribeComponent,
    CounterSectionComponent,
    StaffsComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
