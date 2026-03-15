import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";

import { LandingComponent } from "./pages/landing/landing.component";
import { LoginComponent } from "./pages/login/login.component";
import { RegisterComponent } from "./pages/register/register.component";
import { ChangePasswordComponent } from "./pages/change-password/change-password.component";
import { UserDashboardComponent } from "./pages/user-dashboard/user-dashboard.component";
import { AdminDashboardComponent } from "./pages/admin-dashboard/admin-dashboard.component";

const routes: Routes = [
  { path: "", component: LandingComponent },
  { path: "login", component: LoginComponent },
  { path: "register", component: RegisterComponent },
  { path: "change-password", component: ChangePasswordComponent },
  { path: "user-dashboard", component: UserDashboardComponent },
  { path: "admin-dashboard", component: AdminDashboardComponent },
  { path: "**", redirectTo: "" },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
