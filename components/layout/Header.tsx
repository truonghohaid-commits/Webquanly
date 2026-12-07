'use client';

import { Bell, ChevronDown, Search } from 'lucide-react';
import { usePathname } from 'next/navigation';

const pageNames: Record<string, string> = {
  '/dashboard': 'Tổng quan',
  '/employees': 'Nhân viên',
  '/departments': 'Phòng ban',
  '/attendance': 'Chấm công',
};

export function Header() {
  const pathname = usePathname();

  return (
    <header className="topbar">
      <div className="breadcrumbs"><span>Acme Corporation</span><span className="breadcrumb-separator">/</span><strong>{pageNames[pathname] ?? 'Tổng quan'}</strong></div>
      <div className="topbar-actions">
        <label className="global-search">
          <Search size={16} />
          <input aria-label="Tìm kiếm nhanh" placeholder="Tìm kiếm..." />
          <kbd>⌘ K</kbd>
        </label>
        <button className="icon-button notification-button" aria-label="Thông báo"><Bell size={19} /><i /></button>
        <button className="profile-button" aria-label="Tài khoản của Nguyễn Minh Anh">
          <span className="avatar avatar-indigo">MA</span>
          <span className="profile-copy"><strong>Minh Anh</strong><small>Quản trị viên</small></span>
          <ChevronDown size={15} />
        </button>
      </div>
    </header>
  );
}
