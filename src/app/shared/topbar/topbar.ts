import { Component, input, output } from "@angular/core";

@Component({
  selector: "app-topbar",
  imports: [],
  templateUrl: "./topbar.html",
})
export class Topbar {
  title = input.required<string>();
  userName = input.required<string>();
  userRole = input.required<string>();
  signOut = output<void>();
}
