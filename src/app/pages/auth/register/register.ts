import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DepartmentsService } from '../../../core/services/departments.service';
import { AdmissionService } from '../../../core/services/admission.service';
import { AdmissionSessionService } from '../../../core/services/admission-session.service';
import { RegisterStudentPayload } from '../../../core/models/student.model';
import { ProgramType } from '../../../core/models/student.model';
import { MigrationRecord } from '../../../core/models/admission.model';
import { sign } from 'chart.js/helpers';

type ProgramOption = { type: ProgramType; name: string };

const PROGRAMS_BY_DEPARTMENT: Record<string, ProgramOption[]> = {
  'Computer Science': [
    { type: 'Bachelors', name: 'Bachelor of Computer Science' },
    { type: 'Bachelors', name: 'Bachelor of Software Engineering' },
    { type: 'Masters', name: 'Master of Computer Science' },
    { type: 'Masters', name: 'Master of Data Science' },
  ],
  'Electrical Engineering': [
    { type: 'Bachelors', name: 'Bachelor of Electrical Engineering' },
    { type: 'Bachelors', name: 'Bachelor of Electronics Engineering' },
    { type: 'Masters', name: 'Master of Electrical Engineering' },
    { type: 'Masters', name: 'Master of Electronics Engineering' },
  ],
  'Business Administration': [
    { type: 'Bachelors', name: 'Bachelor of Business Administration' },
    { type: 'Bachelors', name: 'Bachelor of Commerce' },
    { type: 'Masters', name: 'Master of Business Administration' },
    { type: 'Masters', name: 'Master of Finance' },
  ],
  Mathematics: [
    { type: 'Bachelors', name: 'Bachelor of Mathematics' },
    { type: 'Bachelors', name: 'Bachelor of Statistics' },
    { type: 'Masters', name: 'Master of Mathematics' },
    { type: 'Masters', name: 'Master of Applied Mathematics' },
  ],
};

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
})
export class Register {
  private departmentsService = inject(DepartmentsService);
  private admissionService = inject(AdmissionService);
  private session = inject(AdmissionSessionService);
  private router = inject(Router);

  departments = toSignal(this.departmentsService.getAll(), { initialValue: [] });

  name = signal('');
  email = signal('');
  phone = signal('');
  dateOfBirth = signal('');
  gender = signal('');
  address = signal('');
  city = signal('');
  country = signal('');
  departmentId = signal<number | null>(null);
  programType = signal<ProgramType | ''>('');
  bachelorProgram = signal('');
  masterProgram = signal('');
  password = signal('');
  confirmPassword = signal('');

  isTransfer = signal(false);
  previousUniversity = signal('');
  previousRollNumber = signal('');
  previousSemester = signal('');
  migrationResult = signal<MigrationRecord | 'not-found' | null>(null);
  checkingMigration = signal(false);

  error = signal('');

  availablePrograms = computed(() => {
    const department = this.departments().find((item) => item.id === this.departmentId());
    return (
      (department ? PROGRAMS_BY_DEPARTMENT[department.name] : undefined)?.filter(
        (program) => program.type === this.programType(),
      ) ?? []
    );
  });

  private emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  private phonePattern = /^\+?[0-9][0-9\s-]{7,14}$/;

  selectDepartment(departmentId: number | null) {
    this.departmentId.set(departmentId);
    this.bachelorProgram.set('');
    this.masterProgram.set('');
  }

  selectProgramType(programType: ProgramType | '') {
    this.programType.set(programType);
    this.bachelorProgram.set('');
    this.masterProgram.set('');
  }

  checkMigrationRecord() {
    if (!this.previousUniversity() || !this.previousRollNumber()) return;
    this.checkingMigration.set(true);
    this.admissionService
      .lookupMigrationRecord(this.previousUniversity(), this.previousRollNumber())
      .subscribe((record) => {
        this.migrationResult.set(record ?? 'not-found');
        this.checkingMigration.set(false);
      });
  }

  submit() {
    this.error.set('');
    if (
      !this.name() ||
      !this.email() ||
      !this.phone() ||
      !this.dateOfBirth() ||
      !this.gender() ||
      !this.address() ||
      !this.city() ||
      !this.country() ||
      !this.departmentId() ||
      !this.programType() ||
      !this.password() ||
      !this.confirmPassword()
    ) {
      this.error.set('Please fill all required fields.');
      return;
    }
    if (!this.emailPattern.test(this.email())) {
      this.error.set('Please enter a valid email address.');
      return;
    }
    if (!this.phonePattern.test(this.phone())) {
      this.error.set('Please enter a valid phone number.');
      return;
    }
    if (this.programType() === 'Bachelors' && !this.bachelorProgram()) {
      this.error.set('Please select a Bachelor program.');
      return;
    }
    if (this.programType() === 'Masters' && !this.masterProgram()) {
      this.error.set('Please select a Master program.');
      return;
    }
    if (this.password().length < 8) {
      this.error.set('Password must be at least 8 characters.');
      return;
    }
    if (this.password() !== this.confirmPassword()) {
      this.error.set('Passwords do not match.');
      return;
    }
    if (this.isTransfer() && this.migrationResult() === 'not-found') {
      this.error.set(
        'Migration record not found — check university name & roll number, or uncheck transfer student.',
      );
      return;
    }

    const payload: RegisterStudentPayload = {
      name: this.name(),
      email: this.email(),
      phone: this.phone(),
      dateOfBirth: this.dateOfBirth(),
      gender: this.gender(),
      address: this.address(),
      city: this.city(),
      country: this.country(),
      departmentId: this.departmentId()!,
      programType: this.programType() as ProgramType,
      ...(this.programType() === 'Bachelors' ? { bachelorProgram: this.bachelorProgram() } : {}),
      ...(this.programType() === 'Masters' ? { masterProgram: this.masterProgram() } : {}),
      password: this.password(),
      isTransfer: this.isTransfer(),
      ...(this.isTransfer()
        ? {
            previousUniversity: this.previousUniversity(),
            previousRollNumber: this.previousRollNumber(),
            previousSemester : this.previousSemester(),
          }
        : {}),
    };

    this.session.startApplication(payload);
    this.router.navigateByUrl('/admission-test');
  }
}
