import type { Metadata } from 'next';
import { CalendarDays, Clock3, Download, UserCheck, UserX } from 'lucide-react';
import { attendanceRecords, departments, employees } from '@/lib/data';

export const metadata: Metadata = { title: 'Chấm công' };

const attendanceLabels: Record<string, string> = { present: 'Có mặt', late: 'Đi muộn', absent: 'Vắng mặt', leave: 'Nghỉ phép' };

export default function AttendancePage() {
  const present = attendanceRecords.filter((record) => record.status === 'present').length;
  const late = attendanceRecords.filter((record) => record.status === 'late').length;
  const leave = attendanceRecords.filter((record) => record.status === 'leave').length;
  const absent = attendanceRecords.filter((record) => record.status === 'absent').length;
  const summary = [
    { label: 'Có mặt', value: present, icon: UserCheck, tone: 'green' },
    { label: 'Đi muộn', value: late, icon: Clock3, tone: 'orange' },
    { label: 'Nghỉ phép', value: leave, icon: CalendarDays, tone: 'blue' },
    { label: 'Vắng mặt', value: absent, icon: UserX, tone: 'pink' },
  ];

  return (
    <div className="page-stack">
      <div className="page-heading compact-heading">
        <div><p className="eyebrow">THEO DÕI THỜI GIAN</p><h1>Chấm công</h1><p className="page-subtitle">Tình hình chấm công của nhân viên hôm nay.</p></div>
        <button className="button button-secondary"><Download size={15} /> Xuất bảng công</button>
      </div>
      <section className="attendance-stats">{summary.map(({ label, value, icon: Icon, tone }) => <article className="panel attendance-stat" key={label}><span className={`stat-icon ${tone}`}><Icon size={18} /></span><div><strong>{value}</strong><small>{label}</small></div></article>)}</section>
      <section className="panel employee-panel">
        <div className="panel-heading attendance-heading"><div><h2>Bảng chấm công</h2><p>Thứ Ba, 18 tháng 6, 2024 · {employees.length} nhân viên</p></div><button className="select-button"><CalendarDays size={15} /> 18/06/2024 <span>⌄</span></button></div>
        <div className="table-wrap"><table className="data-table">
          <thead><tr><th>NHÂN VIÊN</th><th>PHÒNG BAN</th><th>GIỜ VÀO</th><th>GIỜ RA</th><th>TRẠNG THÁI</th></tr></thead>
          <tbody>{attendanceRecords.map((record, index) => {
            const employee = employees.find((item) => item.id === record.employeeId);
            if (!employee) return null;
            const initials = employee.name.split(' ').slice(-2).map((part) => part[0]).join('');
            const department = departments.find((item) => item.id === employee.departmentId);
            return <tr key={record.id}><td><div className="employee-identity"><span className={`avatar avatar-${index % 5}`}>{initials}</span><div><strong>{employee.name}</strong><small>{employee.role}</small></div></div></td><td>{department?.name ?? '—'}</td><td>{record.checkIn ?? '—'}</td><td>{record.checkOut ?? '—'}</td><td><span className={`status-pill attendance-${record.status}`}><i />{attendanceLabels[record.status]}</span></td></tr>;
          })}</tbody>
        </table></div>
        <div className="table-pagination"><span>Đang hiển thị <strong>{attendanceRecords.length}</strong> bản ghi</span><span className="attendance-note">Dữ liệu minh họa</span></div>
      </section>
    </div>
  );
}
