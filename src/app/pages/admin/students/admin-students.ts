import { Component, computed, inject, signal } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { StudentsService } from "../../../core/services/students.service";
import { CoursesService } from "../../../core/services/courses.service";
import { DepartmentsService } from "../../../core/services/departments.service";
import { Student, StudentStatus } from "../../../core/models/student.model";

@Component({
  selector: "app-admin-students",
  imports: [],
  templateUrl: "./admin-students.html",
})
export class AdminStudents {
  private studentsService = inject(StudentsService);
  private coursesService = inject(CoursesService);
  private departmentsService = inject(DepartmentsService);

  search = signal("");
  students = toSignal(this.studentsService.getAll(), { initialValue: [] as Student[] });
  courses = toSignal(this.coursesService.getAll(), { initialValue: [] });
  departments = toSignal(this.departmentsService.getAll(), { initialValue: [] });

  filtered = computed(() => {
    const q = this.search().trim().toLowerCase();
    const all = this.students();
    if (!q) return all;
    return all.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.phone.toLowerCase().includes(q)
    );
  });

  expandedId = signal<number | null>(null);

  statuses: StudentStatus[] = ["Activated", "Deactivated", "Suspended"];

  toggleExpand(id: number) {
    this.expandedId.update((current) => (current === id ? null : id));
  }

  departmentName(id: number) {
    return this.departments().find((d) => d.id === id)?.name ?? "—";
  }

  coursesFor(student: Student) {
    return this.courses().filter((c) => student.enrolledCourseIds.includes(c.id));
  }

  changeStatus(student: Student, status: StudentStatus) {
    this.studentsService.setStatus(student.id, status).subscribe();
  }

  softDelete(student: Student) {
    if (!confirm(`Deactivate ${student.name}? This is a soft delete — the record is kept, just marked Deactivated.`))
      return;
    this.studentsService.softDelete(student.id).subscribe();
  }

  statusBadgeClass(status: StudentStatus) {
    return {
      Activated: "bg-emerald-100 text-emerald-700",
      Deactivated: "bg-slate-200 text-slate-600",
      Suspended: "bg-red-100 text-red-700",
    }[status];
  }
}
