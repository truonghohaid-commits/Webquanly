import type { Metadata } from 'next';
import { ArrowDownToLine, Plus } from 'lucide-react';
import { DashboardStats } from './DashboardStats';
import { DepartmentChart } from './DepartmentChart';

export const metadata: Metadata = { title: 'Tổng quan' };

export default function DashboardPage() {
  return (
    <div className="page-stack">
      <div className="page-heading">
        <div><p className="eyebrow">DỮ LIỆU MẪU · 18/06/2024</p><h1>Chào buổi sáng, Minh Anh <span className="wave">✦</span></h1><p className="page-subtitle">Đây là những gì đang diễn ra với đội ngũ của bạn hôm nay.</p></div>
        <div className="heading-actions"><button className="button button-secondary"><ArrowDownToLine size={16} /> Xuất báo cáo</button><button className="button button-primary"><Plus size={17} /> Thêm nhân viên</button></div>
      </div>
      <DashboardStats />
      <DepartmentChart />
    </div>
  );
}
