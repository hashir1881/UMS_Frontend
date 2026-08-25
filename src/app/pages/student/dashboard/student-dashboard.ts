import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { StudentsService } from '../../../core/services/students.service';
import { CoursesService } from '../../../core/services/courses.service';
import { AdmissionSessionService } from '../../../core/services/admission-session.service';
import { StatCard } from '../../../shared/stat-card/stat-card';

@Component({
  selector: 'app-student-dashboard',
  imports: [StatCard],
  templateUrl: './student-dashboard.html',
})
export class StudentDashboard {
  private studentsService = inject(StudentsService);
  private coursesService = inject(CoursesService);
  private session = inject(AdmissionSessionService);

  studentId = computed(() => this.session.admittedStudentId());

  student = toSignal(this.studentsService.getAll().pipe(), { initialValue: [] });

  currentStudent = computed(() => {
    const id = this.studentId();
    return this.student().find((s) => s.id === id) ?? null;
  });

  courses = toSignal(this.coursesService.getAll(), { initialValue: [] });

  enrolledCourses = computed(() => {
    const s = this.currentStudent();
    if (!s) return [];
    return this.courses().filter((c) => s.enrolledCourseIds.includes(c.id));
  });

  totalFee = computed(() => this.enrolledCourses().reduce((sum, c) => sum + c.fee, 0));

  coursePerformance = computed(() =>
    this.enrolledCourses().map((course) => ({
      ...course,
      markPercentage: course.marks ?? 0,
    })),
  );

  averageMarks = computed(() => {
    const markedCourses = this.enrolledCourses().filter((course) => course.marks !== undefined);
    return markedCourses.length
      ? Math.round(
          markedCourses.reduce((sum, course) => sum + (course.marks ?? 0), 0) /
            markedCourses.length,
        )
      : 0;
  });
}
