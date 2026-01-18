import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface DashboardHeaderProps {
  variant?: 'v1' | 'v2';
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({ variant = 'v1' }) => {
  const location = useLocation();
  const isV2 = variant === 'v2';

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-border-dark bg-white/80 dark:bg-background-dark/80 backdrop-blur-md">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white transition-transform group-hover:scale-105">
              <span className="material-symbols-outlined text-xl">analytics</span>
            </div>
            <h1 className="text-lg font-bold tracking-tight">
              {isV2 ? '报表引擎 V2' : '智能报表引擎'}
            </h1>
          </Link>
          
          {!isV2 && (
             <div className="hidden md:flex items-center gap-4 ml-6">
                <Link to="/dashboard-v2" className="text-xs font-bold text-slate-500 hover:text-primary uppercase tracking-wider transition-colors">
                  查看 V2 布局
                </Link>
             </div>
          )}
           {isV2 && (
             <div className="hidden md:flex items-center gap-6 ml-6 text-sm font-medium text-gray-500 dark:text-gray-400">
                <Link to="/" className="hover:text-primary transition-colors">首页</Link>
                <a className="hover:text-primary transition-colors cursor-pointer">模版</a>
                <a className="hover:text-primary transition-colors cursor-pointer">用量</a>
             </div>
          )}
        </div>

        <div className="flex items-center gap-4">
          {/* Removed Search, Notifications, and Avatar */}
        </div>
      </div>
    </header>
  );
};