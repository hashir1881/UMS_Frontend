import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { StudentsService } from '../../../core/services/students.service';
import { CoursesService } from '../../../core/services/courses.service';
import { DepartmentsService } from '../../../core/services/departments.service';
import { StatCard } from '../../../shared/stat-card/stat-card';

@Component({
  selector: 'app-admin-dashboard',
  imports: [StatCard],
  templateUrl: './admin-dashboard.html',
})
export class AdminDashboard {
  private studentsService = inject(StudentsService);
  private coursesService = inject(CoursesService);
  private departmentsService = inject(DepartmentsService);

  students = toSignal(this.studentsService.getAll(), { initialValue: [] });
  courses = toSignal(this.coursesService.getAll(), { initialValue: [] });
  departments = toSignal(this.departmentsService.getAll(), { initialValue: [] });

  activatedCount = computed(() => this.students().filter((s) => s.status === 'Activated').length);

  activationRate = computed(() => {
    const total = this.students().length;
    return total ? Math.round((this.activatedCount() / total) * 100) : 0;
  });

  departmentStats = computed(() => {
    const students = this.students();
    const departments = this.departments();
    const counts = departments.map((department) => ({
      code: department.code,
      count: students.filter((student) => student.departmentId === department.id).length,
    }));
    const maximum = Math.max(...counts.map((department) => department.count), 1);
    return counts.map((department) => ({
      ...department,
      percentage: Math.round((department.count / maximum) * 100),
    }));
  });
}
