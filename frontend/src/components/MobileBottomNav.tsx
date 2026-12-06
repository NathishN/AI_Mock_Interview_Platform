import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BarChart3, Code2, HelpCircle, Mic, BookOpen, Home } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const MobileBottomNav: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  const items = isAuthenticated
    ? [
        { name: 'Home', path: '/dashboard', icon: BarChart3 },
        { name: 'DSA 150', path: '/dsa-path', icon: Code2 },
        { name: 'MCQs 300', path: '/technical-mcq', icon: HelpCircle },
        { name: 'Mock AI', path: '/interview/new', icon: Mic },
        { name: 'Library', path: '/library', icon: BookOpen },
      ]
    : [
        { name: 'Home', path: '/', icon: Home },
        { name: 'DSA 150', path: '/dsa-path', icon: Code2 },
        { name: 'MCQs 300', path: '/technical-mcq', icon: HelpCircle },
        { name: 'Companies', path: '/company-prep', icon: BookOpen },
      ];

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-t border-slate-200/80 dark:border-slate-800/80 pb-safe"
    >
      <div className={`grid ${isAuthenticated ? 'grid-cols-5' : 'grid-cols-4'} h-16 px-1`}>
        {items.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.path === '/'
              ? location.pathname === '/'
              : location.pathname === item.path || location.pathname.startsWith(`${item.path}/`);

          return (
            <Link
              key={item.name}
              to={item.path}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-1 rounded-xl mx-0.5 my-1 text-[10px] font-semibold transition-colors ${
                isActive
                  ? 'text-brand-600 dark:text-brand-400 bg-brand-50/70 dark:bg-brand-950/50'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white active:bg-slate-100 dark:active:bg-slate-800/60'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.25]' : 'stroke-[1.75]'}`} />
              <span className="truncate max-w-full px-1">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
