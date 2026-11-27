import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FitoraLogo } from './FitoraLogo';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Programs', to: '/programs' },
  { label: 'Trainers', to: '/trainers' },
  { label: 'Membership', to: '/membership' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const solidHeader = !isHome || scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        solidHeader
          ? 'bg-[#101010]/95 backdrop-blur-md border-b border-[#343434]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
        <FitoraLogo />

        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-white after:absolute after:inset-x-0 after:-bottom-1 after:h-[2px] after:bg-[#FF7626]'
                    : 'text-[#B5B5B5] hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/dashboard"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#FF7626] text-[#101010] hover:bg-[#FF9A45] transition-colors whitespace-nowrap shrink-0"
          >
            Member Dashboard
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#343434] bg-[#191919] text-white hover:border-[#FF7626] transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#101010] border-t border-[#343434] px-4 py-5 space-y-2">
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#222222] text-[#FF7626]'
                      : 'text-[#B5B5B5] hover:bg-[#191919] hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="pt-3 border-t border-[#343434] grid grid-cols-2 gap-3">
            <Link
              to="/book"
              className="inline-flex items-center justify-center py-3 px-4 rounded-lg border border-[#343434] bg-[#191919] text-sm font-semibold text-white hover:border-[#FF7626]"
            >
              Book Session
            </Link>
            <Link
              to="/dashboard"
              className="inline-flex items-center justify-center py-3 px-4 rounded-lg bg-[#FF7626] text-sm font-semibold text-[#101010] hover:bg-[#FF9A45]"
            >
              Dashboard
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
