import React from 'react';
import { Link } from 'react-router-dom';
import { DashboardHeader } from '../components/DashboardHeader';

const DashboardHome: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100">
      <DashboardHeader />
      
      <main className="flex-1 max-w-[1200px] mx-auto w-full px-6 py-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight">我的报表</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1">管理和监控您的自动化数据洞察。</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 h-10 rounded-lg border border-slate-200 dark:border-border-dark bg-white dark:bg-surface-dark hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-sm font-semibold">
              <span className="material-symbols-outlined text-primary text-lg">auto_awesome</span>
              AI 生成
            </button>
            <Link to="/designer" className="flex items-center gap-2 px-4 h-10 rounded-lg bg-primary text-white hover:bg-primary/90 transition-all text-sm font-semibold shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined text-lg">add</span>
              新建报表
            </Link>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-4 no-scrollbar">
          <button className="px-4 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider transition-all hover:bg-primary/20">全部报表</button>
          <button className="px-4 py-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-surface-dark text-slate-500 dark:text-slate-400 border border-transparent text-xs font-bold uppercase tracking-wider transition-colors">最近</button>
          <button className="px-4 py-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-surface-dark text-slate-500 dark:text-slate-400 border border-transparent text-xs font-bold uppercase tracking-wider transition-colors">共享</button>
          <button className="px-4 py-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-surface-dark text-slate-500 dark:text-slate-400 border border-transparent text-xs font-bold uppercase tracking-wider transition-colors">归档</button>
          
          <div className="ml-auto flex items-center gap-2 pl-4">
            <button className="p-1.5 rounded-md border border-slate-200 dark:border-border-dark bg-white dark:bg-surface-dark text-slate-400 hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-lg">grid_view</span>
            </button>
            <button className="p-1.5 rounded-md border border-slate-200 dark:border-border-dark bg-white dark:bg-surface-dark text-slate-400 hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-lg">list</span>
            </button>
          </div>
        </div>

        {/* Report Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-[fadeIn_0.5s_ease-out]">
          
          {/* Card 1: Sales Analysis */}
          <div className="group flex flex-col bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark rounded-xl overflow-hidden transition-all duration-300 hover:border-primary hover:shadow-[0_4px_20px_-12px_rgba(0,178,178,0.5)]">
            <div className="relative h-40 bg-slate-50 dark:bg-background-dark/50 flex items-center justify-center overflow-hidden border-b border-slate-200 dark:border-border-dark">
              <div className="absolute inset-0 opacity-20 flex items-end justify-center px-4 py-2 gap-1">
                <div className="w-full bg-primary h-1/2 rounded-t-sm"></div>
                <div className="w-full bg-primary h-3/4 rounded-t-sm"></div>
                <div className="w-full bg-primary h-2/3 rounded-t-sm"></div>
                <div className="w-full bg-primary h-5/6 rounded-t-sm"></div>
                <div className="w-full bg-primary h-1/2 rounded-t-sm"></div>
                <div className="w-full bg-primary h-2/3 rounded-t-sm"></div>
              </div>
              <span className="material-symbols-outlined text-slate-300 dark:text-slate-700 text-5xl">bar_chart</span>
            </div>
            <div className="p-5 flex-1">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">Q3 销售分析</h3>
                <span className="text-[10px] font-bold bg-green-500/10 text-green-500 px-2 py-0.5 rounded-full uppercase tracking-widest">实时</span>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">深入分析区域业绩和收入分布。</p>
              <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                <span className="material-symbols-outlined text-sm">schedule</span>
                2小时前修改
              </div>
            </div>
            <div className="px-5 py-3 bg-slate-50/50 dark:bg-background-dark/20 border-t border-slate-200 dark:border-border-dark flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Link to="/designer" className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary flex items-center gap-1 transition-colors uppercase tracking-wider">
                  <span className="material-symbols-outlined text-base">edit_note</span>
                  编辑
                </Link>
                <button className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary flex items-center gap-1 transition-colors uppercase tracking-wider">
                  <span className="material-symbols-outlined text-base">visibility</span>
                  预览
                </button>
              </div>
              <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <span className="material-symbols-outlined text-lg">more_horiz</span>
              </button>
            </div>
          </div>

          {/* Card 2: User Retention */}
          <div className="group flex flex-col bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark rounded-xl overflow-hidden transition-all duration-300 hover:border-primary hover:shadow-[0_4px_20px_-12px_rgba(0,178,178,0.5)]">
            <div className="relative h-40 bg-slate-50 dark:bg-background-dark/50 flex items-center justify-center overflow-hidden border-b border-slate-200 dark:border-border-dark">
              <div className="absolute inset-0 opacity-20 flex items-center justify-center">
                <svg className="w-full h-full px-8" fill="none" viewBox="0 0 100 40">
                  <path d="M0 35 Q 25 5, 50 20 T 100 10" fill="none" stroke="#00b2b2" strokeWidth="2"></path>
                </svg>
              </div>
              <span className="material-symbols-outlined text-slate-300 dark:text-slate-700 text-5xl">show_chart</span>
            </div>
            <div className="p-5 flex-1">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">用户留存指标</h3>
                <span className="text-[10px] font-bold bg-slate-500/10 text-slate-500 px-2 py-0.5 rounded-full uppercase tracking-widest">草稿</span>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">跟踪每周群组和功能采用率。</p>
              <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                <span className="material-symbols-outlined text-sm">schedule</span>
                5小时前修改
              </div>
            </div>
            <div className="px-5 py-3 bg-slate-50/50 dark:bg-background-dark/20 border-t border-slate-200 dark:border-border-dark flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Link to="/designer-legacy" className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary flex items-center gap-1 transition-colors uppercase tracking-wider">
                  <span className="material-symbols-outlined text-base">edit_note</span>
                  编辑
                </Link>
                <button className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary flex items-center gap-1 transition-colors uppercase tracking-wider">
                  <span className="material-symbols-outlined text-base">visibility</span>
                  预览
                </button>
              </div>
               <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <span className="material-symbols-outlined text-lg">more_horiz</span>
              </button>
            </div>
          </div>

          {/* Card 3: Inventory */}
          <div className="group flex flex-col bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark rounded-xl overflow-hidden transition-all duration-300 hover:border-primary hover:shadow-[0_4px_20px_-12px_rgba(0,178,178,0.5)]">
            <div className="relative h-40 bg-slate-50 dark:bg-background-dark/50 flex items-center justify-center overflow-hidden border-b border-slate-200 dark:border-border-dark">
                <div className="absolute inset-0 opacity-20 flex items-center justify-center">
                    <div className="grid grid-cols-4 gap-2 w-1/2">
                    <div className="size-4 bg-primary rounded-sm"></div>
                    <div className="size-4 bg-primary/40 rounded-sm"></div>
                    <div className="size-4 bg-primary rounded-sm"></div>
                    <div className="size-4 bg-primary/60 rounded-sm"></div>
                    <div className="size-4 bg-primary/50 rounded-sm"></div>
                    <div className="size-4 bg-primary rounded-sm"></div>
                    <div className="size-4 bg-primary/20 rounded-sm"></div>
                    <div className="size-4 bg-primary/80 rounded-sm"></div>
                    </div>
                </div>
                <span className="material-symbols-outlined text-slate-300 dark:text-slate-700 text-5xl">inventory</span>
            </div>
            <div className="p-5 flex-1">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">库存跟踪</h3>
                <span className="text-[10px] font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-full uppercase tracking-widest">同步中</span>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">全球仓库实时库存水平监控。</p>
              <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                <span className="material-symbols-outlined text-sm">schedule</span>
                1天前修改
              </div>
            </div>
             <div className="px-5 py-3 bg-slate-50/50 dark:bg-background-dark/20 border-t border-slate-200 dark:border-border-dark flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary flex items-center gap-1 transition-colors uppercase tracking-wider">
                  <span className="material-symbols-outlined text-base">edit_note</span>
                  编辑
                </button>
                <button className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary flex items-center gap-1 transition-colors uppercase tracking-wider">
                  <span className="material-symbols-outlined text-base">visibility</span>
                  预览
                </button>
              </div>
               <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <span className="material-symbols-outlined text-lg">more_horiz</span>
              </button>
            </div>
          </div>
          
           {/* Card 4: Marketing ROI */}
          <div className="group flex flex-col bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark rounded-xl overflow-hidden transition-all duration-300 hover:border-primary hover:shadow-[0_4px_20px_-12px_rgba(0,178,178,0.5)]">
            <div className="relative h-40 bg-slate-50 dark:bg-background-dark/50 flex items-center justify-center overflow-hidden border-b border-slate-200 dark:border-border-dark">
                <div className="absolute inset-0 opacity-20 flex items-center justify-center">
                    <div className="size-20 rounded-full border-4 border-primary border-t-transparent animate-spin-slow"></div>
                </div>
                <span className="material-symbols-outlined text-slate-300 dark:text-slate-700 text-5xl">pie_chart</span>
            </div>
            <div className="p-5 flex-1">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">营销投资回报率</h3>
                <span className="text-[10px] font-bold bg-green-500/10 text-green-500 px-2 py-0.5 rounded-full uppercase tracking-widest">实时</span>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">归因模型和活动支出效率。</p>
              <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                <span className="material-symbols-outlined text-sm">schedule</span>
                2天前修改
              </div>
            </div>
             <div className="px-5 py-3 bg-slate-50/50 dark:bg-background-dark/20 border-t border-slate-200 dark:border-border-dark flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary flex items-center gap-1 transition-colors uppercase tracking-wider">
                  <span className="material-symbols-outlined text-base">edit_note</span>
                  编辑
                </button>
                <button className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary flex items-center gap-1 transition-colors uppercase tracking-wider">
                  <span className="material-symbols-outlined text-base">visibility</span>
                  预览
                </button>
              </div>
               <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <span className="material-symbols-outlined text-lg">more_horiz</span>
              </button>
            </div>
          </div>

          {/* New Report Slot */}
          <Link to="/designer" className="group flex flex-col items-center justify-center border-2 border-dashed border-slate-200 dark:border-border-dark hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-primary/5 rounded-xl transition-all duration-300 cursor-pointer min-h-[300px]">
            <div className="size-12 rounded-full bg-slate-100 dark:bg-surface-dark group-hover:bg-primary group-hover:text-white flex items-center justify-center transition-all duration-300 mb-4 text-slate-400 group-hover:scale-110">
              <span className="material-symbols-outlined text-2xl">add</span>
            </div>
            <p className="text-sm font-bold text-slate-500 dark:text-slate-400 group-hover:text-primary uppercase tracking-wider transition-colors">创建新报表</p>
          </Link>

        </div>
      </main>

      <footer className="mt-auto border-t border-slate-200 dark:border-border-dark py-6">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 dark:text-slate-500 font-medium">© 2024 智能报表引擎 • 低代码平台</p>
          <div className="flex items-center gap-6">
            <a className="text-xs text-slate-400 hover:text-primary transition-colors font-bold uppercase tracking-widest" href="#">文档</a>
            <a className="text-xs text-slate-400 hover:text-primary transition-colors font-bold uppercase tracking-widest" href="#">API</a>
            <a className="text-xs text-slate-400 hover:text-primary transition-colors font-bold uppercase tracking-widest" href="#">状态</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default DashboardHome;