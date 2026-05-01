import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login-component/login-component';
import { DashboardComponent } from './dashboard-component/dashboard-component';
import { OauthSuccessComponent } from './oauth-success-component/oauth-success-component';
import { MemberComponent } from './member-component/member-component';
import { SettingComponent } from './setting-component/setting-component';
import { MainDashboardComponent } from './main-dashboard-component/main-dashboard-component';

const routes: Routes = [
  { path: '', component: LoginComponent },
  {
    path: 'dashboard',
    component: DashboardComponent,
    children: [
      { path: '', redirectTo: 'main-dashboard', pathMatch: 'full' },
      // Replace with your actual gym dashboard component if you have one
      { path: 'main-dashboard', component: MainDashboardComponent },
      { path: 'members', component: MemberComponent },
      { path: 'settings', component: SettingComponent }
    ]
  },
  { path: 'oauth-success', component: OauthSuccessComponent },
  { path: 'members', component: MemberComponent }, // optional root-level route
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
