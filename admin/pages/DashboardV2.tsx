import React from 'react';
import { Link } from 'react-router-dom';
import { DashboardHeader } from '../components/DashboardHeader';

const DashboardV2: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-gray-900 dark:text-gray-100 min-h-screen">
      <DashboardHeader variant="v2" />

      <main className="max-w-[1200px] mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight">我的报表</h1>
            <p className="text-gray-500 dark:text-gray-400 text-base">管理和分析您的 AI 驱动的运营洞察。</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 h-10 px-4 bg-gray-100 dark:bg-surface-alt hover:bg-gray-200 dark:hover:bg-border-dark rounded-lg font-semibold text-sm transition-colors border border-gray-200 dark:border-border-dark">
              <span className="material-symbols-outlined !text-[18px]">filter_list</span>
              筛选
            </button>
            <Link to="/designer" className="flex items-center gap-2 h-10 px-5 bg-primary hover:bg-primary/90 text-white rounded-lg font-bold text-sm transition-all shadow-sm shadow-primary/20">
              <span className="material-symbols-outlined !text-[18px]">add</span>
              新建报表
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 no-scrollbar">
          <button className="px-4 py-1.5 rounded-full bg-primary text-white text-xs font-bold whitespace-nowrap">全部报表</button>
          <button className="px-4 py-1.5 rounded-full bg-gray-100 dark:bg-surface-alt text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-border-dark text-xs font-semibold whitespace-nowrap transition-colors">最近</button>
          <button className="px-4 py-1.5 rounded-full bg-gray-100 dark:bg-surface-alt text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-border-dark text-xs font-semibold whitespace-nowrap transition-colors">与我共享</button>
        </div>

        <div className="flex items-center gap-2 mb-6">
          <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">实时洞察</h2>
          <div className="h-[1px] flex-1 bg-gray-200 dark:bg-border-dark"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="group flex flex-col bg-white dark:bg-surface-alt border border-gray-200 dark:border-border-dark rounded-xl overflow-hidden transition-all duration-300 hover:border-primary">
            <div className="aspect-[16/9] w-full bg-gray-50 dark:bg-[#181a1e] relative p-4 overflow-hidden border-b border-gray-200 dark:border-border-dark">
              <div className="w-full h-full flex items-end gap-1.5">
                <div className="flex-1 bg-primary/20 rounded-t-sm h-[40%]"></div>
                <div className="flex-1 bg-primary/40 rounded-t-sm h-[65%]"></div>
                <div className="flex-1 bg-primary/30 rounded-t-sm h-[50%]"></div>
                <div className="flex-1 bg-primary/60 rounded-t-sm h-[85%]"></div>
                <div className="flex-1 bg-primary/40 rounded-t-sm h-[55%]"></div>
              </div>
              <div className="absolute top-3 right-3">
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-green-500/10 text-green-500 uppercase">实时</span>
              </div>
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <div className="mb-4">
                <h3 className="font-bold text-base group-hover:text-primary transition-colors">Q4 营收分析</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">2小时前更新 • 由 AI 引擎生成</p>
              </div>
              <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100 dark:border-border-dark">
                <Link to="/designer" className="text-xs font-bold text-gray-500 hover:text-primary flex items-center gap-1.5 transition-colors">
                  <span className="material-symbols-outlined !text-[16px]">edit</span> 编辑
                </Link>
                <button className="text-xs font-bold text-gray-500 hover:text-primary flex items-center gap-1.5 transition-colors">
                  <span className="material-symbols-outlined !text-[16px]">visibility</span> 预览
                </button>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group flex flex-col bg-white dark:bg-surface-alt border border-gray-200 dark:border-border-dark rounded-xl overflow-hidden transition-all duration-300 hover:border-primary">
            <div className="aspect-[16/9] w-full bg-gray-50 dark:bg-[#181a1e] relative p-4 border-b border-gray-200 dark:border-border-dark">
              <div className="w-full h-full flex items-center justify-center">
                <div className="size-24 rounded-full border-[6px] border-primary/20 border-t-primary/60 rotate-45"></div>
              </div>
              <div className="absolute top-3 right-3">
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-primary/10 text-primary uppercase">草稿</span>
              </div>
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <div className="mb-4">
                <h3 className="font-bold text-base group-hover:text-primary transition-colors">用户留存群组</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">5小时前修改</p>
              </div>
              <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100 dark:border-border-dark">
                <Link to="/designer" className="text-xs font-bold text-gray-500 hover:text-primary flex items-center gap-1.5 transition-colors">
                  <span className="material-symbols-outlined !text-[16px]">edit</span> 编辑
                </Link>
                <button className="text-xs font-bold text-gray-500 hover:text-primary flex items-center gap-1.5 transition-colors">
                  <span className="material-symbols-outlined !text-[16px]">visibility</span> 预览
                </button>
              </div>
            </div>
          </div>

          {/* Card 4 (Empty/Add) */}
          <Link to="/designer" className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 dark:border-border-dark rounded-xl p-8 hover:bg-gray-50 dark:hover:bg-surface-alt transition-colors cursor-pointer group">
            <div className="size-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined !text-[28px]">auto_awesome</span>
            </div>
            <h3 className="font-bold text-base mb-1">使用 AI 生成</h3>
            <p className="text-xs text-gray-500 text-center max-w-[160px]">描述您的报表，让 AI 构建数据结构。</p>
          </Link>
        </div>

        {/* System Logs Table */}
        <div className="flex items-center gap-2 mt-16 mb-6">
          <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">系统日志</h2>
          <div className="h-[1px] flex-1 bg-gray-200 dark:bg-border-dark"></div>
        </div>
        <div className="bg-white dark:bg-surface-alt border border-gray-200 dark:border-border-dark rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead className="bg-gray-50 dark:bg-background-dark/50 text-gray-500 font-semibold">
                <tr>
                  <th className="px-6 py-4 border-b border-gray-200 dark:border-border-dark">事件</th>
                  <th className="px-6 py-4 border-b border-gray-200 dark:border-border-dark">报表</th>
                  <th className="px-6 py-4 border-b border-gray-200 dark:border-border-dark">用户</th>
                  <th className="px-6 py-4 border-b border-gray-200 dark:border-border-dark">时间</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-border-dark">
                <tr className="hover:bg-gray-50 dark:hover:bg-background-dark/30 transition-colors">
                  <td className="px-6 py-4 font-medium flex items-center gap-2">
                    <span className="material-symbols-outlined !text-[18px] text-primary">sync</span>
                    同步完成
                  </td>
                  <td className="px-6 py-4">Q4 营收分析</td>
                  <td className="px-6 py-4">系统引擎</td>
                  <td className="px-6 py-4 text-gray-500">12分钟前</td>
                </tr>
                <tr className="hover:bg-gray-50 dark:hover:bg-background-dark/30 transition-colors">
                  <td className="px-6 py-4 font-medium flex items-center gap-2">
                    <span className="material-symbols-outlined !text-[18px] text-primary">edit_square</span>
                    模版已修改
                  </td>
                  <td className="px-6 py-4">用户留存群组</td>
                  <td className="px-6 py-4">Felix A.</td>
                  <td className="px-6 py-4 text-gray-500">5小时前</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Floating Action Button */}
      <div className="fixed bottom-8 right-8 z-40">
        <button className="size-14 bg-primary text-white rounded-full shadow-xl shadow-primary/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-all">
          <span className="material-symbols-outlined !text-[28px]">magic_button</span>
        </button>
      </div>
    </div>
  );
};

export default DashboardV2;