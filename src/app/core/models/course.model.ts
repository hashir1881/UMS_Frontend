export interface Course {
  id: number;
  code: string;
  title: string;
  departmentId: number;
  creditHours: number;
  fee: number;
  semester: number;
  marks?: number;
}
