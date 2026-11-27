import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { FloatingAction } from './FloatingAction';

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  const isWorkspaceRoute = pathname.startsWith('/dashboard') || pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col bg-[#101010] text-white">
      {!isWorkspaceRoute && <Navbar />}
      <main className="flex-1">{children}</main>
      {!isWorkspaceRoute && <Footer />}
      <FloatingAction />
    </div>
  );
}
