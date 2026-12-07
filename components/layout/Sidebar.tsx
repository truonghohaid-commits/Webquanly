'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Activity, Building2, CalendarCheck2, LayoutDashboard, UsersRound } from 'lucide-react';

const navigation = [
  { href: '/dashboard', label: 'Tổng quan', icon: LayoutDashboard },
  { href: '/employees', label: 'Nhân viên', icon: UsersRound },
  { href: '/departments', label: 'Phòng ban', icon: Building2 },
  { href: '/attendance', label: 'Chấm công', icon: CalendarCheck2 },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <Link href="/dashboard" className="brand">
        <span className="brand-mark"><Activity size={21} /></span>
        <span className="brand-name">acme<span>people</span></span>
      </Link>
      <div className="nav-caption">KHÔNG GIAN LÀM VIỆC</div>
      <nav className="side-nav" aria-label="Điều hướng chính">
        {navigation.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} className={`nav-link${pathname === href ? ' active' : ''}`}>
            <Icon size={18} strokeWidth={1.8} />
            <span>{label}</span>
            {href === '/employees' && <span className="nav-count">08</span>}
          </Link>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="workspace-card">
          <div className="workspace-icon">A</div>
          <div><strong>Acme Corporation</strong><small>Gói doanh nghiệp</small></div>
          <span className="workspace-dots">···</span>
        </div>
      </div>
    </aside>
  );
}
