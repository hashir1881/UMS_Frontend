import { Injectable } from "@angular/core";
import { Observable, delay, of } from "rxjs";
import { McqQuestion, MigrationRecord } from "../models/admission.model";

const QUESTIONS: McqQuestion[] = [
  { id: 1, text: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing Unit"], correctIndex: 0 },
  { id: 2, text: "Which of these is a programming language?", options: ["HTML", "Python", "HTTP", "CSS"], correctIndex: 1 },
  { id: 3, text: "2 + 2 × 2 = ?", options: ["8", "6", "4", "2"], correctIndex: 1 },
  { id: 4, text: "Which one is an input device?", options: ["Monitor", "Printer", "Keyboard", "Speaker"], correctIndex: 2 },
  { id: 5, text: "What is the capital of Pakistan?", options: ["Lahore", "Karachi", "Islamabad", "Peshawar"], correctIndex: 2 },
];

// Hardcoded lookup data — simulates what a transfer-student migration lookup
// would return from another university's records system.
const MIGRATION_RECORDS: MigrationRecord[] = [
  {
    university: 'City College ',
    rollNumber: 'CC-2021-045 ',
    studentName: 'Mahnoor Fatima ',
    EarnedCreditHours: 30,
    lastCgpa: 3.6,
    department: 'Computer Science',
    previousSemester: 1,
  },
  {
    university: 'National College',
    rollNumber: 'NC-2020-112',
    studentName: 'Hamza Sheikh',
    EarnedCreditHours: 45,
    lastCgpa: 3.1,
    department: 'Business Administration',
    previousSemester: 5,
  },
  {
    university: 'Punjab College',
    rollNumber: 'PC-2022-078',
    studentName: 'Areeba Noor',
    EarnedCreditHours: 15,
    lastCgpa: 3.85,
    department: 'Mathematics',
    previousSemester: 3,
  },
];

/**
 * MOCK — Observable-shaped, swap-ready for HttpClient.
 * TODO(API): GET  /api/admission/questions
 * TODO(API): POST /api/admission/submit           (attempt number, answers -> score/pass)
 * TODO(API): GET  /api/migration/lookup?university=&rollNumber=
 */
@Injectable({ providedIn: "root" })
export class AdmissionService {
  getQuestions(): Observable<McqQuestion[]> {
    return of(QUESTIONS).pipe(delay(150));
  }

  lookupMigrationRecord(university: string, rollNumber: string): Observable<MigrationRecord | undefined> {
    const found = MIGRATION_RECORDS.find(
      (r) =>
        r.university.trim().toLowerCase() === university.trim().toLowerCase() &&
        r.rollNumber.trim().toLowerCase() === rollNumber.trim().toLowerCase()
    );
    return of(found).pipe(delay(200));
  }
}
