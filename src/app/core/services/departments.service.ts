import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, delay, of } from "rxjs";
import { Department } from "../models/department.model";

const SEED: Department[] = [
  { id: 1, name: "Computer Science", code: "CS" },
  { id: 2, name: "Electrical Engineering", code: "EE" },
  { id: 3, name: "Business Administration", code: "BBA" },
  { id: 4, name: "Mathematics", code: "MATH" },
];

/**
 * MOCK — every method already returns an Observable, the same shape the
 * real .NET Web API call will return. When the backend is ready, replace
 * ONLY the method bodies below with this.http.get/post/put/delete calls —
 * nothing in the components needs to change.
 *
 * TODO(API): GET    /api/departments
 * TODO(API): POST   /api/departments
 * TODO(API): PUT    /api/departments/{id}
 * TODO(API): DELETE /api/departments/{id}
 */
@Injectable({ providedIn: "root" })
export class DepartmentsService {
  private subject = new BehaviorSubject<Department[]>(SEED);
  private nextId = SEED.length + 1;

  getAll(): Observable<Department[]> {
    return this.subject.pipe(delay(100));
  }

  add(dept: Omit<Department, "id">): Observable<Department> {
    const created = { ...dept, id: this.nextId++ };
    this.subject.next([...this.subject.value, created]);
    return of(created).pipe(delay(100));
  }

  update(id: number, changes: Omit<Department, "id">): Observable<Department> {
    const updated = this.subject.value.map((d) => (d.id === id ? { ...d, ...changes } : d));
    this.subject.next(updated);
    return of(updated.find((d) => d.id === id)!).pipe(delay(100));
  }

  remove(id: number): Observable<void> {
    this.subject.next(this.subject.value.filter((d) => d.id !== id));
    return of(void 0).pipe(delay(100));
  }
}
