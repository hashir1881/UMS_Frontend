import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, delay, map, of } from 'rxjs';
import { Course } from '../models/course.model';

const SEED: Course[] = [
  {
    id: 1,
    code: 'CS101',
    title: 'Introduction to Programming',
    departmentId: 1,
    creditHours: 3,
    fee: 15000,
    semester: 1,
    marks: 88,
  },
  {
    id: 2,
    code: 'CS102',
    title: 'Discrete Mathematics',
    departmentId: 1,
    creditHours: 3,
    fee: 15000,
    semester: 1,
    marks: 82,
  },
  {
    id: 3,
    code: 'CS201',
    title: 'Data Structures',
    departmentId: 1,
    creditHours: 4,
    fee: 18000,
    semester: 2,
    marks: 91,
  },
  {
    id: 4,
    code: 'CS202',
    title: 'Database Systems',
    departmentId: 1,
    creditHours: 3,
    fee: 16000,
    semester: 2,
    marks: 86,
  },
  {
    id: 5,
    code: 'CS301',
    title: 'Operating Systems',
    departmentId: 1,
    creditHours: 3,
    fee: 17000,
    semester: 3,
    marks: 79,
  },
  {
    id: 6,
    code: 'CS302',
    title: 'Computer Networks',
    departmentId: 1,
    creditHours: 3,
    fee: 17000,
    semester: 3,
    marks: 84,
  },
  {
    id: 7,
    code: 'EE101',
    title: 'Circuit Analysis',
    departmentId: 2,
    creditHours: 4,
    fee: 18000,
    semester: 1,
    marks: 90,
  },
  {
    id: 8,
    code: 'EE102',
    title: 'Electronics I',
    departmentId: 2,
    creditHours: 3,
    fee: 16000,
    semester: 1,
    marks: 87,
  },
  {
    id: 9,
    code: 'BBA101',
    title: 'Principles of Management',
    departmentId: 3,
    creditHours: 3,
    fee: 14000,
    semester: 1,
    marks: 94,
  },
  {
    id: 10,
    code: 'BBA102',
    title: 'Financial Accounting',
    departmentId: 3,
    creditHours: 3,
    fee: 14000,
    semester: 1,
    marks: 89,
  },
  {
    id: 11,
    code: 'MATH101',
    title: 'Calculus I',
    departmentId: 4,
    creditHours: 3,
    fee: 13000,
    semester: 1,
    marks: 76,
  },
  {
    id: 12,
    code: 'MATH102',
    title: 'Linear Algebra',
    departmentId: 4,
    creditHours: 3,
    fee: 13000,
    semester: 1,
    marks: 81,
  },
];

/**
 * MOCK — Observable-shaped, swap-ready for HttpClient.
 * TODO(API): GET    /api/courses?departmentId=
 * TODO(API): POST   /api/courses
 * TODO(API): PUT    /api/courses/{id}
 * TODO(API): DELETE /api/courses/{id}
 */
@Injectable({ providedIn: 'root' })
export class CoursesService {
  private subject = new BehaviorSubject<Course[]>(SEED);
  private nextId = SEED.length + 1;

  getAll(): Observable<Course[]> {
    return this.subject.pipe(delay(100));
  }

  getByDepartment(departmentId: number): Observable<Course[]> {
    return this.subject.pipe(
      delay(100),
      map((courses) => courses.filter((c) => c.departmentId === departmentId)),
    );
  }

  add(course: Omit<Course, 'id'>): Observable<Course> {
    const created = { ...course, id: this.nextId++ };
    this.subject.next([...this.subject.value, created]);
    return of(created).pipe(delay(100));
  }

  update(id: number, changes: Omit<Course, 'id'>): Observable<Course> {
    const updated = this.subject.value.map((c) => (c.id === id ? { ...c, ...changes } : c));
    this.subject.next(updated);
    return of(updated.find((c) => c.id === id)!).pipe(delay(100));
  }

  remove(id: number): Observable<void> {
    this.subject.next(this.subject.value.filter((c) => c.id !== id));
    return of(void 0).pipe(delay(100));
  }
}
