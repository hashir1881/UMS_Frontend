import { Component, computed, effect, inject, signal } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { StudentsService } from "../../../core/services/students.service";
import { CoursesService } from "../../../core/services/courses.service";
import { AdmissionSessionService } from "../../../core/services/admission-session.service";

const MIN_COURSES = 4;
const MAX_COURSES = 6;

@Component({
  selector: "app-student-courses",
  imports: [],
  templateUrl: "./student-courses.html",
})
export class StudentCourses {
  private studentsService = inject(StudentsService);
  private coursesService = inject(CoursesService);
  private session = inject(AdmissionSessionService);

  min = MIN_COURSES;
  max = MAX_COURSES;

  students = toSignal(this.studentsService.getAll(), { initialValue: [] });
  allCourses = toSignal(this.coursesService.getAll(), { initialValue: [] });

  currentStudent = computed(() => {
    const id = this.session.admittedStudentId();
    return this.students().find((s) => s.id === id) ?? null;
  });

  departmentCourses = computed(() => {
    const s = this.currentStudent();
    if (!s) return [];
    return this.allCourses().filter((c) => c.departmentId === s.departmentId);
  });

  selected = signal<Set<number>>(new Set());
  saved = signal(false);
  private preFilled = false;

  constructor() {
    // Pre-check whichever courses the student already has enrolled, once
    // their record has actually loaded (the mock data arrives async).
    effect(() => {
      const s = this.currentStudent();
      if (s && !this.preFilled) {
        this.selected.set(new Set(s.enrolledCourseIds));
        this.preFilled = true;
      }
    });
  }

  isSelected(id: number) {
    return this.selected().has(id);
  }

  toggle(id: number) {
    const set = new Set(this.selected());
    if (set.has(id)) {
      set.delete(id);
    } else if (set.size < this.max) {
      set.add(id);
    }
    this.selected.set(set);
    this.saved.set(false);
  }

  get count() {
    return this.selected().size;
  }

  get canSubmit() {
    return this.count >= this.min && this.count <= this.max;
  }

  submit() {
    const s = this.currentStudent();
    if (!s || !this.canSubmit) return;
    this.studentsService.enrollInCourses(s.id, Array.from(this.selected())).subscribe(() => {
      this.saved.set(true);
    });
  }
}
