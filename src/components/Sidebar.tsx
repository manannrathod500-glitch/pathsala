import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Receipt, 
  CalendarCheck, 
  Settings, 
  GraduationCap
} from 'lucide-react';

interface SidebarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ currentView, setCurrentView, isOpen, onClose }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'students', name: 'Students', icon: Users },
    { id: 'fees', name: 'Fee Management', icon: Receipt },
    { id: 'attendance', name: 'Attendance', icon: CalendarCheck },
    { id: 'settings', name: 'Settings', icon: Settings },
  ];

  const handleNavClick = (id: string) => {
    setCurrentView(id);
    if (onClose) onClose();
  };

  return (
    <>
      {/* Desktop Sidebar (Fixed left) */}
      <aside 
        id="desktop-sidebar"
        className="hidden md:flex flex-col h-full w-[240px] fixed left-0 top-0 bg-art-bg text-art-text border-r border-art-border shadow-lg z-40 p-5 select-none"
      >
        <div className="mb-8 px-2 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-art-card border border-art-border flex items-center justify-center text-art-accent shadow-md">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight leading-none text-white uppercase font-mono">Pathshala<span className="text-art-accent">.</span></h1>
            <span className="text-[9px] text-white/40 uppercase font-mono tracking-[0.2em] font-semibold">Volume // 04</span>
          </div>
        </div>

        <nav className="flex-grow space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id || 
                             (item.id === 'students' && currentView === 'add_student') ||
                             (item.id === 'students' && currentView === 'student_details');
            return (
              <button
                key={item.id}
                id={`sidebar-nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-150 ${
                  isActive 
                    ? 'bg-art-card text-art-accent border-l-2 border-art-accent shadow-sm font-semibold' 
                    : 'text-white/55 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-auto pt-4 border-t border-art-border">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-full bg-white/5 overflow-hidden border border-art-border">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKwMitM6ztlzbP795o4cprqISF3AvvdLmfZJveqrLXDaagmtv27xrQT0mUWU3TTiwfgQDQivC38CQGrnJZPVjKWPQ3YnuHnCTpN7bzUemziX8P8eep0VKu0vdi_Y7QGgcyHdAv9MYyTYV_quo5g0rCpmS99nfwKAtR0d5f9VYXEWXqgoc0z14paBMJAX_-NqlAR30CtLHy8ULTujb6u8-FWUho2CjcsYI8MevMufj1kyykUhUfcgrE7u6GbaZykW1S4xdWnVVnH5o" 
                alt="Admin Profile" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">Arun Kumar</p>
              <p className="text-[10px] text-white/40 font-mono uppercase tracking-wider">Owner & Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer Backdrop */}
      {isOpen && (
        <div 
          id="mobile-drawer-backdrop"
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden transition-opacity"
        />
      )}

      {/* Mobile Drawer (Sliding menu) */}
      <aside
        id="mobile-drawer"
        className={`fixed inset-y-0 left-0 w-[240px] bg-art-bg text-art-text border-r border-art-border shadow-xl z-50 p-5 transform transition-transform duration-250 ease-in-out md:hidden flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-8 px-2 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-art-card border border-art-border flex items-center justify-center text-art-accent shadow">
              <GraduationCap className="w-4 h-4" />
            </div>
            <div>
              <h1 className="font-bold text-md leading-none text-white uppercase font-mono">Pathshala<span className="text-art-accent">.</span></h1>
              <span className="text-[9px] text-white/40 uppercase font-mono tracking-widest font-semibold">Volume // 04</span>
            </div>
          </div>
        </div>

        <nav className="flex-grow space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id || 
                             (item.id === 'students' && currentView === 'add_student') ||
                             (item.id === 'students' && currentView === 'student_details');
            return (
              <button
                key={item.id}
                id={`drawer-nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  isActive 
                    ? 'bg-art-card text-art-accent border-l-2 border-art-accent font-semibold' 
                    : 'text-white/55 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-auto pt-4 border-t border-art-border">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-white/5 overflow-hidden border border-art-border">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKwMitM6ztlzbP795o4cprqISF3AvvdLmfZJveqrLXDaagmtv27xrQT0mUWU3TTiwfgQDQivC38CQGrnJZPVjKWPQ3YnuHnCTpN7bzUemziX8P8eep0VKu0vdi_Y7QGgcyHdAv9MYyTYV_quo5g0rCpmS99nfwKAtR0d5f9VYXEWXqgoc0z14paBMJAX_-NqlAR30CtLHy8ULTujb6u8-FWUho2CjcsYI8MevMufj1kyykUhUfcgrE7u6GbaZykW1S4xdWnVVnH5o" 
                alt="Admin Profile" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">Arun Kumar</p>
              <p className="text-[10px] text-white/40 font-mono uppercase tracking-wider">Owner & Admin</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
