'use client';

import { useMemo, useState } from 'react';
import { Download, MoreHorizontal, Plus, Search, SlidersHorizontal } from 'lucide-react';
import { departments, employees } from '@/lib/data';

const statusNames: Record<string, string> = { active: 'Đang làm việc', inactive: 'Đã nghỉ việc', on_leave: 'Đang nghỉ phép' };

export function EmployeeTable() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const filteredEmployees = useMemo(() => employees.filter((employee) => {
    const matchesQuery = `${employee.name} ${employee.email} ${employee.role}`.toLocaleLowerCase('vi').includes(query.toLocaleLowerCase('vi'));
    return matchesQuery && (status === 'all' || employee.status === status);
  }), [query, status]);

  return (
    <div className="panel employee-panel">
      <div className="table-toolbar">
        <label className="table-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Tìm theo tên, email..." /></label>
        <div className="table-actions">
          <label className="filter-select"><SlidersHorizontal size={15} /><select aria-label="Lọc theo trạng thái" value={status} onChange={(event) => setStatus(event.target.value)}><option value="all">Tất cả trạng thái</option><option value="active">Đang làm việc</option><option value="on_leave">Đang nghỉ phép</option><option value="inactive">Đã nghỉ việc</option></select></label>
          <button className="button button-secondary"><Download size={15} /> Xuất</button>
          <button className="button button-primary"><Plus size={16} /> Thêm nhân viên</button>
        </div>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead><tr><th><input type="checkbox" aria-label="Chọn tất cả nhân viên" /></th><th>NHÂN VIÊN</th><th>PHÒNG BAN</th><th>VỊ TRÍ</th><th>TRẠNG THÁI</th><th>NGÀY VÀO LÀM</th><th /></tr></thead>
          <tbody>
            {filteredEmployees.map((employee, index) => {
              const department = departments.find((item) => item.id === employee.departmentId);
              const initials = employee.name.split(' ').slice(-2).map((part) => part[0]).join('');
              return <tr key={employee.id}>
                <td><input type="checkbox" aria-label={`Chọn ${employee.name}`} /></td>
                <td><div className="employee-identity"><span className={`avatar avatar-${index % 5}`}>{initials}</span><div><strong>{employee.name}</strong><small>{employee.email}</small></div></div></td>
                <td><span className="department-pill">{department?.name}</span></td>
                <td>{employee.role}</td>
                <td><span className={`status-pill status-${employee.status}`}><i />{statusNames[employee.status]}</span></td>
                <td>{new Date(`${employee.joinedAt}T00:00:00`).toLocaleDateString('vi-VN')}</td>
                <td><button className="more-button" aria-label={`Tùy chọn cho ${employee.name}`}><MoreHorizontal size={18} /></button></td>
              </tr>;
            })}
            {filteredEmployees.length === 0 && <tr><td className="empty-row" colSpan={7}>Không tìm thấy nhân viên phù hợp.</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="table-pagination"><span>Hiển thị <strong>{filteredEmployees.length}</strong> trên <strong>{employees.length}</strong> nhân viên</span><div><button disabled>Trước</button><button className="current-page">1</button><button disabled>Sau</button></div></div>
    </div>
  );
}
