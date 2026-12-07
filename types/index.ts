export interface Employee {
  id: string;
  name: string;
  email: string;
  departmentId: string;
  role: string;
  status: 'active' | 'inactive' | 'on_leave';
  joinedAt: string;
}

export interface Department {
  id: string;
  name: string;
  managerId?: string;
  employeeCount: number;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'leave';
  checkIn?: string;
  checkOut?: string;
}
