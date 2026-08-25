import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Topbar } from '../../shared/topbar/topbar';
import { AdmissionSessionService } from '../../core/services/admission-session.service';

@Component({
  selector: 'app-student-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Topbar],
  templateUrl: './student-shell.html',
})
export class StudentShell {
  private router = inject(Router);
  session = inject(AdmissionSessionService);

  onSignOut() {
    this.session.reset();
    this.router.navigateByUrl('/login');
  }
}
