import { ArrowUpRight, BriefcaseBusiness, CalendarCheck2, Clock3, UsersRound } from 'lucide-react';
import { attendanceRecords, employees } from '@/lib/data';

const present = attendanceRecords.filter((record) => record.status === 'present' || record.status === 'late').length;
const onLeave = employees.filter((employee) => employee.status === 'on_leave').length;

const stats = [
  { label: 'Tổng nhân sự', value: employees.length, change: '+12,5%', note: 'so với tháng trước', icon: UsersRound, tone: 'violet', positive: true },
  { label: 'Đang làm việc', value: employees.filter((employee) => employee.status === 'active').length, change: '+2', note: 'nhân viên mới tháng này', icon: BriefcaseBusiness, tone: 'blue', positive: true },
  { label: 'Có mặt hôm nay', value: `${present}/${employees.length}`, change: '87,5%', note: 'tỷ lệ hiện diện', icon: CalendarCheck2, tone: 'green', positive: true },
  { label: 'Đang nghỉ phép', value: onLeave, change: 'Ổn định', note: 'không thay đổi', icon: Clock3, tone: 'orange', positive: false },
];

export function DashboardStats() {
  return (
    <section className="stats-grid" aria-label="Thống kê nhân sự">
      {stats.map(({ label, value, change, note, icon: Icon, tone, positive }) => (
        <article className="stat-card" key={label}>
          <div className={`stat-icon ${tone}`}><Icon size={19} /></div>
          <div className="stat-heading"><span>{label}</span><button aria-label={`Thông tin ${label}`} className="more-button">···</button></div>
          <div className="stat-value">{value}</div>
          <div className="stat-foot">
            <span className={`stat-change ${positive ? 'up' : ''}`}>
              {positive && (label === 'Tổng nhân sự' || label === 'Đang làm việc') ? <ArrowUpRight size={14} /> : null}
              {change}
            </span>
            <span>{note}</span>
          </div>
        </article>
      ))}
    </section>
  );
}
