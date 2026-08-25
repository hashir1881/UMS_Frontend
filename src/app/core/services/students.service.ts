import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, delay, map, of } from "rxjs";
import { RegisterStudentPayload, Student, StudentStatus } from "../models/student.model";

const SEED: Student[] = [
  { id: 1, name: "Ali Raza", email: "ali.raza@example.edu", phone: "+92-300-1112222", departmentId: 1, status: "Activated", enrolledCourseIds: [1, 2, 3, 4], semester: 2, cgpa: 3.42, creditHoursCompleted: 24, isTransfer: false, registeredOn: "2025-08-10", semesterHistory: [{ semester: 1, cgpa: 3.2 }, { semester: 2, cgpa: 3.42 }] },
  { id: 2, name: "Sana Khan", email: "sana.khan@example.edu", phone: "+92-301-2223333", departmentId: 2, status: "Activated", enrolledCourseIds: [7, 8], semester: 1, cgpa: 3.71, creditHoursCompleted: 12, isTransfer: false, registeredOn: "2025-09-02" },
  { id: 3, name: "Bilal Ahmed", email: "bilal.ahmed@example.edu", phone: "+92-302-3334444", departmentId: 1, status: "Suspended", enrolledCourseIds: [1, 2], semester: 1, cgpa: 1.9, creditHoursCompleted: 6, isTransfer: false, registeredOn: "2025-09-15" },
  { id: 4, name: "Mahnoor Fatima", email: "mahnoor.fatima@example.edu", phone: "+92-303-4445555", departmentId: 3, status: "Activated", enrolledCourseIds: [9, 10], semester: 3, cgpa: 3.9, creditHoursCompleted: 36, isTransfer: true, previousUniversity: "City College", previousRollNumber: "CC-2021-045", registeredOn: "2025-08-20" },
  { id: 5, name: "Usman Tariq", email: "usman.tariq@example.edu", phone: "+92-304-5556666", departmentId: 4, status: "Deactivated", enrolledCourseIds: [11, 12], semester: 2, cgpa: 2.65, creditHoursCompleted: 18, isTransfer: false, registeredOn: "2025-09-05" },
];

/**
 * MOCK — Observable-shaped, swap-ready for HttpClient.
 * TODO(API): GET    /api/students?search=
 * TODO(API): GET    /api/students/{id}
 * TODO(API): POST   /api/students/register
 * TODO(API): PATCH  /api/students/{id}/status      (Activated/Deactivated/Suspended)
 * TODO(API): DELETE /api/students/{id}              (soft delete -> sets status Deactivated)
 * TODO(API): POST   /api/students/{id}/enroll       (course selection, min 4 / max 6)
 */
@Injectable({ providedIn: "root" })
export class StudentsService {
  private subject = new BehaviorSubject<Student[]>(SEED);
  private nextId = SEED.length + 1;

  getAll(search = ""): Observable<Student[]> {
    return this.subject.pipe(
      delay(120),
      map((students) => {
        const q = search.trim().toLowerCase();
        if (!q) return students;
        return students.filter(
          (s) =>
            s.name.toLowerCase().includes(q) ||
            s.email.toLowerCase().includes(q) ||
            s.phone.toLowerCase().includes(q)
        );
      })
    );
  }

  getById(id: number): Observable<Student | undefined> {
    return this.subject.pipe(delay(80), map((students) => students.find((s) => s.id === id)));
  }

  register(payload: RegisterStudentPayload): Observable<Student> {
    const created: Student = {
      ...payload,
      id: this.nextId++,
      status: "Activated",
      enrolledCourseIds: [],
      semester: 1,
      cgpa: 0,
      creditHoursCompleted: 0,
      registeredOn: new Date().toISOString().slice(0, 10),
      semesterHistory: [{ semester: 1, cgpa: 0 }],
    };
    this.subject.next([...this.subject.value, created]);
    return of(created).pipe(delay(150));
  }

  setStatus(id: number, status: StudentStatus): Observable<Student> {
    const updated = this.subject.value.map((s) => (s.id === id ? { ...s, status } : s));
    this.subject.next(updated);
    return of(updated.find((s) => s.id === id)!).pipe(delay(100));
  }

  /** Soft delete: never removes the row, just marks it Deactivated. */
  softDelete(id: number): Observable<Student> {
    return this.setStatus(id, "Deactivated");
  }

  enrollInCourses(id: number, courseIds: number[]): Observable<Student> {
    const updated = this.subject.value.map((s) =>
      s.id === id ? { ...s, enrolledCourseIds: courseIds } : s
    );
    this.subject.next(updated);
    return of(updated.find((s) => s.id === id)!).pipe(delay(150));
  }
}
