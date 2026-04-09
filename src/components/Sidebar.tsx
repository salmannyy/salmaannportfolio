import * as LucideIcons from 'lucide-react';
import { NavItem as NavItemType } from '../data/portfolio';

interface SidebarProps {
  activeSection: string;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

export function Sidebar({ activeSection, mobileOpen, setMobileOpen }: SidebarProps) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  const navItems: NavItemType[] = [
    { id: 'home', label: 'Home', icon: 'Home' },
    { id: 'about', label: 'About', icon: 'User' },
    { id: 'skills', label: 'Skills', icon: 'Code2' },
    { id: 'education', label: 'Education', icon: 'GraduationCap' },
    { id: 'portfolio', label: 'Portfolio', icon: 'Briefcase' },
    { id: 'contact', label: 'Contact', icon: 'Mail' },
  ];

  const Logo = () => (
    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
      S
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex fixed left-0 top-0 h-full w-[240px] flex-col glass z-40">
        <div className="p-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <Logo />
            <div>
              <div className="font-semibold text-sm text-zinc-100">Salman</div>
              <div className="text-[10px] text-zinc-500 uppercase tracking-wider">Portfolio</div>
            </div>
          </div>
        </div>
        <nav className="flex-1 py-4 px-3 space-y-1">
          {navItems.map((item) => {
            const IconComponent = LucideIcons[item.icon as keyof typeof LucideIcons] as React.FC<{ width: number }>;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`nav-item w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${
                  activeSection === item.id
                    ? 'active text-blue-400'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {IconComponent && <IconComponent width={18} />}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
        <div className="p-4 border-t border-white/5">
          <div className="text-[10px] text-zinc-600 text-center">© 2025 Mr. Salman</div>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          onClick={() => setMobileOpen(false)}
        ></div>
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`sidebar-mobile lg:hidden fixed left-0 top-0 h-full w-[260px] glass-strong z-50 ${
          mobileOpen ? 'open' : ''
        }`}
      >
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo />
            <div>
              <div className="font-semibold text-sm text-zinc-100">Salman</div>
              <div className="text-[10px] text-zinc-500 uppercase tracking-wider">Portfolio</div>
            </div>
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            <LucideIcons.X width={20} />
          </button>
        </div>
        <nav className="flex-1 py-4 px-3 space-y-1">
          {navItems.map((item) => {
            const IconComponent = LucideIcons[item.icon as keyof typeof LucideIcons] as React.FC<{ width: number }>;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`nav-item w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${
                  activeSection === item.id
                    ? 'active text-blue-400'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {IconComponent && <IconComponent width={18} />}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Top Bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 glass z-30 px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => setMobileOpen(true)}
          className="text-zinc-400 hover:text-zinc-200 transition-colors"
        >
          <LucideIcons.Menu width={24} />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
            S
          </div>
          <span className="font-semibold text-sm text-zinc-200">Salman</span>
        </div>
        <div className="w-6"></div>
      </div>
    </>
  );
}
