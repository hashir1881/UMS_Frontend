import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { StudentsService } from '../../../core/services/students.service';
import { AdmissionSessionService } from '../../../core/services/admission-session.service';

export const DEMO_STUDENT_CREDENTIALS = {
  email: 'ali.raza@example.edu',
  password: 'Student@123',
} as const;

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Login {
  demoCredentials = DEMO_STUDENT_CREDENTIALS;

  private formBuilder = inject(NonNullableFormBuilder);
  private router = inject(Router);
  private studentsService = inject(StudentsService);
  private session = inject(AdmissionSessionService);

  loginForm = this.formBuilder.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
    remember: [false],
  });

  submitted = signal(false);
  showPassword = signal(false);
  loginError = signal('');

  login() {
    this.submitted.set(true);
    this.loginError.set('');

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const credentials = this.loginForm.getRawValue();
    const isDemoCredential =
      credentials.email.toLowerCase() === DEMO_STUDENT_CREDENTIALS.email &&
      credentials.password === DEMO_STUDENT_CREDENTIALS.password;

    if (!isDemoCredential) {
      this.loginError.set('Invalid demo credentials. Use the student account shown below.');
      return;
    }

    this.studentsService.getAll().subscribe((students) => {
      const student = students.find(
        (candidate) => candidate.email === DEMO_STUDENT_CREDENTIALS.email,
      );
      if (!student) {
        this.loginError.set('The demo student account is unavailable.');
        return;
      }

      this.session.admittedStudentId.set(student.id);
      this.router.navigateByUrl('/student/dashboard');
    });
  }
}
