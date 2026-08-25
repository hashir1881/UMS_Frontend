export interface McqQuestion {
  id: number;
  text: string;
  options: string[];
  correctIndex: number;
}

export interface MigrationRecord {
  university: string;
  rollNumber: string;
  studentName: string;
  EarnedCreditHours: number;
  lastCgpa: number;
  department: string;
  previousSemester : string | number;
}
