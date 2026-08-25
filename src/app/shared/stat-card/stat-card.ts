import { Component, input } from "@angular/core";

@Component({
  selector: "app-stat-card",
  imports: [],
  templateUrl: "./stat-card.html",
})
export class StatCard {
  label = input.required<string>();
  value = input.required<number | string>();
  icon = input.required<string>();
  iconBg = input<string>("bg-brand-600");
}
