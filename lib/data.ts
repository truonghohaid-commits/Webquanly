import type { AttendanceRecord, Department, Employee } from '@/types';

export const departments: Department[] = [
  { id: 'engineering', name: 'Công nghệ', employeeCount: 2 },
  { id: 'marketing', name: 'Marketing', employeeCount: 2 },
  { id: 'sales', name: 'Kinh doanh', employeeCount: 2 },
  { id: 'human-resources', name: 'Nhân sự', employeeCount: 1 },
  { id: 'finance', name: 'Tài chính', employeeCount: 1 },
];

export const employees: Employee[] = [
  { id: 'EMP-001', name: 'Nguyễn Minh Anh', email: 'minhanh.nguyen@acme.vn', departmentId: 'engineering', role: 'Trưởng nhóm kỹ thuật', status: 'active', joinedAt: '2021-03-15' },
  { id: 'EMP-002', name: 'Trần Quốc Bảo', email: 'quocbao.tran@acme.vn', departmentId: 'marketing', role: 'Chuyên viên Marketing', status: 'active', joinedAt: '2022-06-20' },
  { id: 'EMP-003', name: 'Lê Hoàng Yến', email: 'hoangyen.le@acme.vn', departmentId: 'human-resources', role: 'Chuyên viên nhân sự', status: 'on_leave', joinedAt: '2020-11-02' },
  { id: 'EMP-004', name: 'Phạm Đức Long', email: 'duclong.pham@acme.vn', departmentId: 'sales', role: 'Quản lý kinh doanh', status: 'active', joinedAt: '2019-08-12' },
  { id: 'EMP-005', name: 'Võ Thu Hà', email: 'thuha.vo@acme.vn', departmentId: 'finance', role: 'Kế toán viên', status: 'active', joinedAt: '2023-01-09' },
  { id: 'EMP-006', name: 'Đặng Gia Huy', email: 'giahuy.dang@acme.vn', departmentId: 'engineering', role: 'Lập trình viên', status: 'active', joinedAt: '2022-09-05' },
  { id: 'EMP-007', name: 'Bùi Khánh Linh', email: 'khanhlinh.bui@acme.vn', departmentId: 'marketing', role: 'Thiết kế sản phẩm', status: 'inactive', joinedAt: '2021-05-24' },
  { id: 'EMP-008', name: 'Đỗ Nhật Nam', email: 'nhatnam.do@acme.vn', departmentId: 'sales', role: 'Chuyên viên kinh doanh', status: 'active', joinedAt: '2023-04-17' },
];

export const attendanceRecords: AttendanceRecord[] = [
  { id: 'ATT-001', employeeId: 'EMP-001', date: '2024-06-18', status: 'present', checkIn: '08:42', checkOut: '17:36' },
  { id: 'ATT-002', employeeId: 'EMP-002', date: '2024-06-18', status: 'late', checkIn: '09:18', checkOut: '18:02' },
  { id: 'ATT-003', employeeId: 'EMP-003', date: '2024-06-18', status: 'leave' },
  { id: 'ATT-004', employeeId: 'EMP-004', date: '2024-06-18', status: 'present', checkIn: '08:51', checkOut: '17:45' },
  { id: 'ATT-005', employeeId: 'EMP-005', date: '2024-06-18', status: 'present', checkIn: '08:36', checkOut: '17:28' },
  { id: 'ATT-006', employeeId: 'EMP-006', date: '2024-06-18', status: 'late', checkIn: '09:12', checkOut: '18:10' },
  { id: 'ATT-007', employeeId: 'EMP-007', date: '2024-06-18', status: 'absent' },
  { id: 'ATT-008', employeeId: 'EMP-008', date: '2024-06-18', status: 'present', checkIn: '08:47', checkOut: '17:32' },
];
