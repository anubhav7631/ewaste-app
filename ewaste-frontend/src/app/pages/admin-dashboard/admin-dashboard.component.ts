import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { AuthService } from "../../services/auth.service";

@Component({
  selector: "app-admin-dashboard",
  templateUrl: "./admin-dashboard.component.html",
  styleUrls: ["./admin-dashboard.component.css"],
})
export class AdminDashboardComponent implements OnInit {
  user: any = null;

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  ngOnInit() {
    this.user = this.authService.getUser();

    // if not logged in, go to login page
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(["/login"]);
    }

    // if logged in but not admin, go to user dashboard
    if (this.user?.role !== "ADMIN") {
      this.router.navigate(["/user-dashboard"]);
    }
  }

  logout() {
    this.authService.logout();
    this.router.navigate(["/login"]);
  }
}
