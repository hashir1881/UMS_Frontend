import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { AdmissionService } from '../../../core/services/admission.service';
import { AdmissionSessionService } from '../../../core/services/admission-session.service';
import { StudentsService } from '../../../core/services/students.service';

const PASS_THRESHOLD = 0.5;

@Component({
  selector: 'app-admission-test',
  imports: [],
  templateUrl: './admission-test.html',
})
export class AdmissionTest {
  private admissionService = inject(AdmissionService);
  private studentsService = inject(StudentsService);
  session = inject(AdmissionSessionService);
  private router = inject(Router);

  questions = toSignal(this.admissionService.getQuestions(), { initialValue: [] });
  answers = signal<Record<number, number>>({});
  submitted = signal(false);
  finalResult = signal<'pass' | 'fail-final' | null>(null);
  submitting = signal(false);

  score = computed(() => {
    const qs = this.questions();
    const ans = this.answers();
    return qs.reduce((count, q) => count + (ans[q.id] === q.correctIndex ? 1 : 0), 0);
  });

  scorePercent = computed(() =>
    this.questions().length ? Math.round((this.score() / this.questions().length) * 100) : 0,
  );

  passed = computed(() => this.scorePercent() >= PASS_THRESHOLD * 100);

  selectAnswer(questionId: number, optionIndex: number) {
    if (this.submitted()) return;
    this.answers.update((a) => ({ ...a, [questionId]: optionIndex }));
  }

  submitTest() {
    this.submitted.set(true);
    this.session.recordAttempt();

    if (this.passed()) {
      this.finalResult.set('pass');
      this.submitting.set(true);
      const applicant = this.session.pendingApplicant();
      if (!applicant) return;
      this.studentsService.register(applicant).subscribe((student) => {
        this.session.admittedStudentId.set(student.id);
        this.submitting.set(false);
        this.router.navigate(['/congratulations'], {
          queryParams: {
            marks: `${this.score()}/${this.questions().length}`,
            percentage: this.scorePercent(),
          },
        });
      });
    } else if (this.session.attemptNumber() >= 2) {
      this.finalResult.set('fail-final');
    } else {
      this.finalResult.set(null); // will show "retry" screen
    }
  }

  retry() {
    this.answers.set({});
    this.submitted.set(false);
    this.finalResult.set(null);
  }

  backToRegister() {
    this.session.reset();
    this.router.navigateByUrl('/register');
  }
}
