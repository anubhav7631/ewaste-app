import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { AuthService } from "../../services/auth.service";

@Component({
  selector: "app-user-dashboard",
  templateUrl: "./user-dashboard.component.html",
  styleUrls: ["./user-dashboard.component.css"],
})
export class UserDashboardComponent implements OnInit {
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
  }

  logout() {
    this.authService.logout();
    this.router.navigate(["/login"]);
  }
}
