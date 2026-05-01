import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { provideHttpClient, withFetch } from '@angular/common/http';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { DashboardComponent } from './dashboard-component/dashboard-component';
import { LoginComponent } from './login-component/login-component';
import { OauthSuccessComponent } from './oauth-success-component/oauth-success-component';
import { SidebarComponent } from './sidebar-component/sidebar-component';
import { MemberComponent } from './member-component/member-component';
import { SettingComponent } from './setting-component/setting-component';
import { MobileBottomNav } from './mobile-bottom-nav/mobile-bottom-nav';
import { MainDashboardComponent } from './main-dashboard-component/main-dashboard-component';

@NgModule({
  declarations: [
    App,
    DashboardComponent,
    OauthSuccessComponent,
    SidebarComponent,
    MemberComponent,
    MobileBottomNav,
    MainDashboardComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch())
  ],
  bootstrap: [App]
})
export class AppModule { }
