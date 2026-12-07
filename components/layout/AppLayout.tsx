import type { ReactNode } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-column">
        <Header />
        <main className="page-content">{children}</main>
        <footer className="site-footer">Acme People · Bản demo giao diện</footer>
      </div>
    </div>
  );
}
