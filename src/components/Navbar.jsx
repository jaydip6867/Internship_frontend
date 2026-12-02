import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LogOut, 
  GraduationCap, 
  LayoutDashboard, 
  Users, 
  Plus, 
  Menu, 
  X,
  PhoneCall,
  Sparkles,
  UserX
} from 'lucide-react';

const Navbar = ({ onOpenAddInquiry }) => {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/new-leads', label: 'New Leads', icon: Sparkles, highlight: true },
    { to: '/today-followups', label: "Today's Follow-ups", icon: PhoneCall },
    { to: '/inquiries', label: 'Inquiries', icon: Users },
    { to: '/not-interested', label: 'Not Interested', icon: UserX },
    { to: '/admissions', label: 'Admissions', icon: GraduationCap },
  ];

  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-30 shadow-md">
      <div className="w-full px-4 sm:px-8 xl:px-[80px]">
        <div className="h-16 flex items-center justify-between gap-2 sm:gap-4">
          
          {/* Left: Brand + Desktop Navigation */}
          <div className="flex items-center min-w-0 gap-4 2xl:gap-7">
            {/* Brand Logo & Name */}
            <NavLink to="/" className="flex items-center space-x-2.5 sm:space-x-3 group shrink-0">
              <div className="w-9 h-9 xl:w-10 xl:h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition-transform shrink-0">
                <GraduationCap className="w-5 h-5 xl:w-6 xl:h-6" />
              </div>
              <div className="min-w-0">
                <span className="font-bold text-white text-sm sm:text-base xl:text-lg tracking-tight block leading-tight whitespace-nowrap">
                  Internship Portal
                </span>
                <span className="hidden sm:block text-[9px] xl:text-[10px] text-indigo-300 font-medium tracking-wide uppercase whitespace-nowrap">
                  Admission & Inquiry Management
                </span>
              </div>
            </NavLink>

            {/* Desktop Navigation Links (1280px+ to prevent wrapping/crowding) */}
            <nav className="hidden xl:flex items-center space-x-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `flex items-center space-x-1.5 px-2.5 2xl:px-3.5 py-2 rounded-xl text-xs 2xl:text-[13px] font-semibold whitespace-nowrap transition-all ${
                        isActive
                          ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-500/40'
                          : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                      }`
                    }
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{link.label}</span>
                  </NavLink>
                );
              })}
            </nav>
          </div>

          {/* Right: Quick Action, User Menu & Mobile/Tablet Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* New Inquiry Action */}
            <button
              onClick={onOpenAddInquiry}
              title="Create New Inquiry"
              className="flex items-center space-x-1.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white px-2.5 sm:px-3.5 py-2 rounded-xl shadow-md shadow-indigo-600/30 transition-all active:scale-95 whitespace-nowrap"
            >
              <Plus className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">New Inquiry</span>
            </button>

            <div className="hidden sm:block h-6 w-px bg-slate-800"></div>

            {/* Admin Avatar & Info */}
            <div className="hidden sm:flex items-center space-x-2">
              <div
                title={`${user?.name || 'Administrator'} (${user?.role || 'Admin'})`}
                className="w-8 h-8 xl:w-9 xl:h-9 rounded-full bg-slate-800 border border-slate-700 text-indigo-400 flex items-center justify-center font-bold text-xs xl:text-sm shadow-inner shrink-0"
              >
                {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
              </div>
              <div className="hidden 2xl:block text-left text-xs">
                <p className="font-semibold text-white leading-tight whitespace-nowrap">{user?.name || 'Administrator'}</p>
                <p className="text-[11px] text-slate-400 whitespace-nowrap">{user?.role || 'Admin'}</p>
              </div>
            </div>

            {/* Logout button */}
            <button
              onClick={logout}
              title="Log Out"
              className="hidden sm:inline-flex p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors border border-transparent hover:border-rose-500/20"
            >
              <LogOut className="w-4 h-4" />
            </button>

            {/* Mobile & Tablet Hamburger Button (< 1280px) */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className="xl:hidden p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl border border-slate-800 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile & Tablet Navigation Drawer (< 1280px) */}
        {mobileMenuOpen && (
          <div className="xl:hidden py-4 border-t border-slate-800 space-y-3 animate-in fade-in duration-150">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center space-x-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                        isActive
                          ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-500/30'
                          : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                      }`
                    }
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{link.label}</span>
                  </NavLink>
                );
              })}
            </div>

            <div className="sm:hidden pt-3 border-t border-slate-800 flex items-center justify-between px-1">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 text-indigo-400 flex items-center justify-center font-bold text-xs">
                  {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
                </div>
                <div className="text-xs">
                  <p className="font-semibold text-white leading-tight">{user?.name || 'Admin'}</p>
                  <p className="text-[10px] text-slate-400">{user?.role || 'Administrator'}</p>
                </div>
              </div>
              <button
                onClick={logout}
                className="text-xs text-rose-400 font-semibold hover:bg-rose-500/10 px-3 py-1.5 rounded-lg border border-rose-500/20 flex items-center space-x-1"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Log Out</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
