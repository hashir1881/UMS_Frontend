import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Topbar } from '../../shared/topbar/topbar';

@Component({
  selector: 'app-admin-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Topbar],
  templateUrl: './admin-shell.html',
})
export class AdminShell {
  constructor(private router: Router) {}

  onSignOut() {
    this.router.navigateByUrl('/login');
  }
}
