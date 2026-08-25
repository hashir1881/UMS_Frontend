import { Injectable, signal } from "@angular/core";
import { RegisterStudentPayload } from "../models/student.model";

/**
 * Pure client-side flow state (register -> migration -> test -> dashboard).
 * This is NOT swapped for an API later — it's UI navigation state, held in
 * memory only for the duration of the admission flow.
 */
@Injectable({ providedIn: "root" })
export class AdmissionSessionService {
  pendingApplicant = signal<RegisterStudentPayload | null>(null);
  attemptNumber = signal(0);
  admittedStudentId = signal<number | null>(null);

  startApplication(payload: RegisterStudentPayload) {
    this.pendingApplicant.set(payload);
    this.attemptNumber.set(0);
  }

  recordAttempt() {
    this.attemptNumber.update((n) => n + 1);
  }

  reset() {
    this.pendingApplicant.set(null);
    this.attemptNumber.set(0);
    this.admittedStudentId.set(null);
  }
}
