import type { Metadata } from 'next';
import { ArrowUpRight, Building2, MoreHorizontal, UsersRound } from 'lucide-react';
import { departments, employees } from '@/lib/data';

export const metadata: Metadata = { title: 'Phòng ban' };

const colors = ['violet', 'blue', 'green', 'orange', 'pink'];
const descriptions = ['Phát triển sản phẩm và hạ tầng công nghệ.', 'Xây dựng thương hiệu và kết nối khách hàng.', 'Phát triển đối tác và tăng trưởng doanh thu.', 'Phát triển con người và văn hóa doanh nghiệp.', 'Quản lý ngân sách và hoạt động tài chính.'];

export default function DepartmentsPage() {
  return (
    <div className="page-stack">
      <div className="page-heading compact-heading">
        <div><p className="eyebrow">CƠ CẤU TỔ CHỨC</p><h1>Phòng ban</h1><p className="page-subtitle">Các nhóm và bộ phận trong tổ chức của bạn.</p></div>
        <button className="button button-primary"><Building2 size={16} /> Tạo phòng ban</button>
      </div>
      <section className="department-card-grid">
        {departments.map((department, index) => {
          const members = employees.filter((employee) => employee.departmentId === department.id);
          const lead = members[0];
          return <article className="panel department-card" key={department.id}>
            <div className="department-card-top"><span className={`large-department-icon ${colors[index]}`}><Building2 size={20} /></span><button className="more-button" aria-label={`Tùy chọn phòng ban ${department.name}`}><MoreHorizontal size={19} /></button></div>
            <h2>{department.name}</h2><p>{descriptions[index]}</p>
            <div className="department-card-meta"><span><UsersRound size={15} />{members.length} nhân viên</span><span className="department-status"><i /> Đang hoạt động</span></div>
            <div className="department-card-footer"><div className="manager-avatar">{lead?.name.split(' ').slice(-2).map((part) => part[0]).join('')}</div><span>Trưởng nhóm</span><strong>{lead?.name ?? 'Chưa phân công'}</strong><ArrowUpRight size={15} className="department-arrow" /></div>
          </article>;
        })}
      </section>
    </div>
  );
}
