import { Component, inject, signal } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { FormsModule } from "@angular/forms";
import { DecimalPipe } from "@angular/common";
import { CoursesService } from "../../../core/services/courses.service";
import { DepartmentsService } from "../../../core/services/departments.service";
import { Course } from "../../../core/models/course.model";

const EMPTY: Omit<Course, "id"> = { code: "", title: "", departmentId: 0, creditHours: 3, fee: 15000, semester: 1 };

@Component({
  selector: "app-admin-courses",
  imports: [FormsModule, DecimalPipe],
  templateUrl: "./admin-courses.html",
})
export class AdminCourses {
  private coursesService = inject(CoursesService);
  private departmentsService = inject(DepartmentsService);

  courses = toSignal(this.coursesService.getAll(), { initialValue: [] as Course[] });
  departments = toSignal(this.departmentsService.getAll(), { initialValue: [] });

  modalOpen = signal(false);
  editingId = signal<number | null>(null);
  form = signal({ ...EMPTY });

  departmentName(id: number) {
    return this.departments().find((d) => d.id === id)?.code ?? "—";
  }

  openAdd() {
    this.form.set({ ...EMPTY, departmentId: this.departments()[0]?.id ?? 0 });
    this.editingId.set(null);
    this.modalOpen.set(true);
  }

  openEdit(c: Course) {
    this.form.set({ code: c.code, title: c.title, departmentId: c.departmentId, creditHours: c.creditHours, fee: c.fee, semester: c.semester });
    this.editingId.set(c.id);
    this.modalOpen.set(true);
  }

  close() {
    this.modalOpen.set(false);
  }

  submit() {
    const id = this.editingId();
    const obs = id ? this.coursesService.update(id, this.form()) : this.coursesService.add(this.form());
    obs.subscribe(() => this.close());
  }

  remove(c: Course) {
    if (!confirm(`Delete course "${c.title}"?`)) return;
    this.coursesService.remove(c.id).subscribe();
  }
}
