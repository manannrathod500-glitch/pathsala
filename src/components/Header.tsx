import React, { useState } from 'react';
import { Menu, Bell, HelpCircle, Search, ChevronDown, User, LogOut } from 'lucide-react';

interface HeaderProps {
  currentView: string;
  onMenuToggle: () => void;
  setCurrentView: (view: string) => void;
  searchQuery?: string;
  setSearchQuery?: (query: string) => void;
}

export default function Header({ 
  currentView, 
  onMenuToggle, 
  setCurrentView,
  searchQuery = '',
  setSearchQuery 
}: HeaderProps) {
  const [dropdownOpen, setDropdownDropdown] = useState(false);

  // Derive human-readable page titles
  const getViewTitle = () => {
    switch (currentView) {
      case 'dashboard':
        return 'Dashboard Overview';
      case 'students':
        return 'Students List';
      case 'add_student':
        return 'Add Student';
      case 'student_details':
        return 'Student Profile';
      case 'fees':
        return 'Fees Management';
      case 'attendance':
        return 'Daily Attendance';
      case 'settings':
        return 'Settings';
      default:
        return 'Pathshala CRM';
    }
  };

  const handleLogout = () => {
    setCurrentView('settings');
    setDropdownDropdown(false);
  };

  return (
    <header 
      id="app-header"
      className="bg-art-bg/95 backdrop-blur-md border-b border-art-border h-16 fixed top-0 right-0 w-full md:w-[calc(100%-240px)] z-30 transition-colors flex justify-between items-center px-4 md:px-8 select-none text-art-text"
    >
      {/* Left Area: Mobile Drawer Trigger & Title */}
      <div className="flex items-center gap-3">
        <button 
          id="mobile-menu-trigger"
          onClick={onMenuToggle}
          className="p-1.5 -ml-1 text-white/60 hover:bg-white/5 rounded-lg md:hidden transition-colors"
          aria-label="Toggle Navigation Menu"
        >
          <Menu className="w-5 h-5 text-art-accent" />
        </button>
        
        {/* Desktop Navigation Title / Breadcrumbs */}
        <div className="hidden md:flex flex-col">
          <h2 id="header-view-title" className="font-bold text-lg text-white font-mono uppercase tracking-wider">
            {getViewTitle()}
          </h2>
        </div>

        {/* Mobile Navigation Title */}
        <h2 id="header-view-title-mobile" className="font-bold text-md text-white md:hidden font-mono uppercase tracking-wider">
          {getViewTitle()}
        </h2>
      </div>

      {/* Center Area: Functional Search (only on students/fees list on desktop) */}
      <div className="hidden lg:flex items-center flex-1 max-w-md mx-8">
        {setSearchQuery && (currentView === 'students' || currentView === 'fees') && (
          <div className="relative w-full">
            <Search className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="header-global-search"
              type="text"
              placeholder="Search students, roll numbers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-4 rounded-lg bg-art-card border border-art-border text-sm text-white placeholder-white/30 focus:border-art-accent focus:ring-1 focus:ring-art-accent outline-none transition-all"
            />
          </div>
        )}
      </div>

      {/* Right Area: Action Icons & Profile Info */}
      <div className="flex items-center gap-2">
        {/* Notifications */}
        <button 
          id="header-notif-btn"
          className="p-2 text-white/60 hover:bg-white/5 hover:text-art-accent rounded-full transition-colors relative"
          title="Notifications"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-art-accent rounded-full" />
        </button>

        {/* Help Center */}
        <button 
          id="header-help-btn"
          className="p-2 text-white/60 hover:bg-white/5 hover:text-art-accent rounded-full transition-colors hidden sm:block"
          title="Help & Support"
        >
          <HelpCircle className="w-5 h-5" />
        </button>

        <div className="h-8 w-px bg-white/10 mx-2 hidden sm:block" />

        {/* Profile Avatar Dropdown */}
        <div className="relative">
          <button 
            id="header-profile-menu-trigger"
            onClick={() => setDropdownDropdown(!dropdownOpen)}
            className="flex items-center gap-2 hover:bg-white/5 p-1.5 rounded-lg transition-all focus:outline-none cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full overflow-hidden border border-art-border bg-white/5 flex-shrink-0">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKwMitM6ztlzbP795o4cprqISF3AvvdLmfZJveqrLXDaagmtv27xrQT0mUWU3TTiwfgQDQivC38CQGrnJZPVjKWPQ3YnuHnCTpN7bzUemziX8P8eep0VKu0vdi_Y7QGgcyHdAv9MYyTYV_quo5g0rCpmS99nfwKAtR0d5f9VYXEWXqgoc0z14paBMJAX_-NqlAR30CtLHy8ULTujb6u8-FWUho2CjcsYI8MevMufj1kyykUhUfcgrE7u6GbaZykW1S4xdWnVVnH5o" 
                alt="Rajesh Kumar" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-semibold text-white leading-tight">Arun Kumar</span>
              <span className="text-[10px] text-white/40 font-mono uppercase tracking-wider">Super Admin</span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-white/40 hidden sm:block shrink-0" />
          </button>

          {dropdownOpen && (
            <>
              <div 
                id="profile-dropdown-backdrop"
                onClick={() => setDropdownDropdown(false)}
                className="fixed inset-0 z-30" 
              />
              <div 
                id="profile-dropdown-menu"
                className="absolute right-0 mt-2 w-48 bg-art-card border border-art-border rounded-xl shadow-lg z-40 py-1.5 text-white"
              >
                <button
                  id="profile-menu-settings"
                  onClick={() => {
                    setCurrentView('settings');
                    setDropdownDropdown(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-white/80 hover:bg-white/5 hover:text-art-accent flex items-center gap-2"
                >
                  <User className="w-4 h-4 text-white/40" />
                  <span>My Profile</span>
                </button>
                <hr className="border-art-border my-1" />
                <button
                  id="profile-menu-logout"
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-red-950/30 flex items-center gap-2 font-medium"
                >
                  <LogOut className="w-4 h-4 text-red-400" />
                  <span>Logout</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
