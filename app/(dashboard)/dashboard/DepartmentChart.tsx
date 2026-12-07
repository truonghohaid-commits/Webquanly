import { ArrowUpRight } from 'lucide-react';
import { departments, employees } from '@/lib/data';

const colors = ['#7158e2', '#22a06b', '#3991e8', '#e7a43a', '#ef7188'];

export function DepartmentChart() {
  const counts = departments.map((department) => ({
    ...department,
    count: employees.filter((employee) => employee.departmentId === department.id).length,
  }));
  const max = Math.max(...counts.map((department) => department.count));

  return (
    <section className="content-grid">
      <article className="panel department-panel">
        <div className="panel-heading">
          <div><h2>Nhân sự theo phòng ban</h2><p>Phân bổ nhân viên trong tổ chức</p></div>
          <button className="select-button">Tháng này <span>⌄</span></button>
        </div>
        <div className="department-bars">
          {counts.map((department, index) => (
            <div className="department-row" key={department.id}>
              <div className="department-label"><span className="department-dot" style={{ backgroundColor: colors[index] }} />{department.name}</div>
              <div className="bar-track"><div className="bar-fill" style={{ width: `${Math.max(14, (department.count / max) * 100)}%`, backgroundColor: colors[index] }} /></div>
              <strong className="department-count">{department.count}</strong>
            </div>
          ))}
        </div>
        <div className="chart-footnote"><span><i className="legend-dot" /> Nhân viên</span><strong>{employees.length} người</strong></div>
      </article>
      <article className="panel activity-panel">
        <div className="panel-heading">
          <div><h2>Hoạt động gần đây</h2><p>Cập nhật mới nhất trong tổ chức</p></div>
          <button className="more-button" aria-label="Xem thêm">···</button>
        </div>
        <div className="activity-list">
          <div className="activity-item"><span className="activity-avatar purple">MA</span><div><strong>Minh Anh Nguyễn</strong><p>đã thêm nhân viên mới vào nhóm</p><small>10 phút trước</small></div></div>
          <div className="activity-item"><span className="activity-avatar green">QB</span><div><strong>Quốc Bảo Trần</strong><p>đã hoàn thành cập nhật hồ sơ</p><small>1 giờ trước</small></div></div>
          <div className="activity-item"><span className="activity-avatar orange">HL</span><div><strong>Hoàng Yến Lê</strong><p>đã gửi yêu cầu nghỉ phép</p><small>3 giờ trước</small></div></div>
        </div>
        <button className="text-link">Xem tất cả hoạt động <ArrowUpRight size={14} /></button>
      </article>
    </section>
  );
}
