import type { Metadata } from 'next';
import { UsersRound } from 'lucide-react';
import { EmployeeTable } from './EmployeeTable';

export const metadata: Metadata = { title: 'Nhân viên' };

export default function EmployeesPage() {
  return (
    <div className="page-stack">
      <div className="page-heading compact-heading">
        <div><p className="eyebrow">QUẢN LÝ ĐỘI NGŨ</p><h1>Nhân viên</h1><p className="page-subtitle">Quản lý thông tin, vai trò và trạng thái của đội ngũ.</p></div>
        <div className="heading-summary"><span className="summary-icon"><UsersRound size={19} /></span><span><strong>08</strong><small>nhân viên mẫu</small></span></div>
      </div>
      <EmployeeTable />
    </div>
  );
}
