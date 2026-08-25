export type StudentStatus = 'Activated' | 'Deactivated' | 'Suspended';
export type ProgramType = 'Bachelors' | 'Masters';

export interface Student {
  id: number;
  name: string;
  email: string;
  phone: string;
  dateOfBirth?: string;
  gender?: string;
  address?: string;
  city?: string;
  country?: string;
  programType?: ProgramType;
  bachelorProgram?: string;
  masterProgram?: string;
  departmentId: number;
  status: StudentStatus;
  enrolledCourseIds: number[];
  semester: number;
  cgpa: number;
  creditHoursCompleted: number;
  isTransfer: boolean;
  previousUniversity?: string;
  previousRollNumber?: string;
  registeredOn: string;
  semesterHistory?: { semester: number; cgpa: number }[];
}

export interface RegisterStudentPayload {
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  city: string;
  country: string;
  departmentId: number;
  programType: ProgramType;
  bachelorProgram?: string;
  masterProgram?: string;
  password: string;
  isTransfer: boolean;
  previousUniversity?: string;
  previousRollNumber?: string;
}
