import React from 'react';
import { Link } from 'react-router-dom';

const DesignerLegacy: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 overflow-hidden h-screen flex flex-col">
      {/* Top Navigation Bar */}
      <header className="flex h-14 items-center justify-between border-b border-slate-200 dark:border-border-dark bg-white dark:bg-surface-dark px-4 z-50">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex h-8 w-8 items-center justify-center rounded bg-primary text-white hover:opacity-90 transition-opacity">
            <span className="material-symbols-outlined !text-2xl">analytics</span>
          </Link>
          <h1 className="text-sm font-bold tracking-tight uppercase">报表引擎 <span className="text-primary">旧版</span></h1>
          <div className="ml-4 flex items-center gap-1 rounded-md bg-slate-100 dark:bg-background-dark p-1">
            <button className="rounded px-3 py-1 text-xs font-semibold bg-white dark:bg-surface-dark shadow-sm">设计器</button>
            <button className="rounded px-3 py-1 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-slate-200">资产</button>
            <button className="rounded px-3 py-1 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-slate-200">历史</button>
          </div>
        </div>
        <div className="flex items-center gap-4">
          {/* Removed Avatar group, Notification, and User Avatar */}
        </div>
      </header>

      <main className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <aside className="flex w-72 flex-col border-r border-slate-200 dark:border-border-dark bg-white dark:bg-surface-dark">
          <div className="flex border-b border-slate-200 dark:border-border-dark">
            <button className="flex-1 py-3 text-xs font-bold border-b-2 border-primary text-primary transition-colors hover:bg-slate-50 dark:hover:bg-white/5">组件</button>
            <button className="flex-1 py-3 text-xs font-bold text-slate-400 hover:text-slate-200 transition-colors hover:bg-slate-50 dark:hover:bg-white/5">数据源</button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scroll">
            <div>
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">图表</h3>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { icon: 'bar_chart', label: '柱状图' },
                  { icon: 'show_chart', label: '折线图' },
                  { icon: 'pie_chart', label: '饼图' },
                  { icon: 'scatter_plot', label: '散点图' }
                ].map(item => (
                  <div key={item.label} className="group flex flex-col items-center justify-center rounded-lg border border-slate-200 dark:border-border-dark bg-slate-50 dark:bg-background-dark/50 p-3 hover:border-primary/50 cursor-grab active:cursor-grabbing transition-colors">
                    <span className="material-symbols-outlined text-slate-400 group-hover:text-primary mb-1">{item.icon}</span>
                    <span className="text-[11px] font-medium">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">布局与数据</h3>
              <div className="space-y-1">
                {[
                  { icon: 'table_rows', label: '数据表' },
                  { icon: 'square_foot', label: 'KPI 卡片' },
                  { icon: 'title', label: '文本块' }
                ].map(item => (
                  <div key={item.label} className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-100 dark:hover:bg-border-dark cursor-pointer text-sm transition-colors">
                    <span className="material-symbols-outlined !text-lg text-slate-400">{item.icon}</span>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl bg-primary/5 border border-primary/20 p-4">
              <div className="flex items-center gap-2 text-primary mb-2">
                <span className="material-symbols-outlined !text-lg">auto_awesome</span>
                <span className="text-xs font-bold uppercase tracking-tight">AI 洞察</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">拖动组件开始，或让 AI 分析您的 'sales_q4' 数据集以建议布局。</p>
            </div>
          </div>
        </aside>

        {/* Center Canvas Area */}
        <section className="relative flex flex-1 flex-col bg-slate-50 dark:bg-background-dark">
          {/* Canvas Toolbar */}
          <div className="flex h-12 items-center justify-between border-b border-slate-200 dark:border-border-dark bg-white/80 dark:bg-surface-dark/80 px-4 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-border-dark rounded transition-colors">
                <span className="material-symbols-outlined !text-base">cloud_upload</span>
                保存
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-border-dark rounded transition-colors">
                <span className="material-symbols-outlined !text-base">visibility</span>
                预览
              </button>
            </div>
            <button className="group relative flex items-center gap-2 overflow-hidden rounded-full bg-primary px-5 py-1.5 text-xs font-bold text-white shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
              <span className="material-symbols-outlined !text-sm">auto_awesome</span>
              AI 生成报表
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 rounded bg-slate-100 dark:bg-background-dark px-2 py-1">
                <button className="material-symbols-outlined !text-base text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">remove</button>
                <span className="text-[10px] font-bold min-w-[30px] text-center">100%</span>
                <button className="material-symbols-outlined !text-base text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">add</button>
              </div>
              <button className="material-symbols-outlined !text-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">fullscreen</button>
            </div>
          </div>

          {/* Actual Canvas */}
          <div className="flex-1 overflow-auto p-12 canvas-grid flex justify-center custom-scroll">
            <div className="h-[1056px] w-[816px] bg-white dark:bg-surface-dark shadow-2xl rounded-sm p-10 border border-slate-200 dark:border-border-dark relative">
              {/* Mock Report Content */}
              <div className="mb-10 flex items-end justify-between border-b-2 border-primary pb-4">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight">Q4 业绩执行摘要</h2>
                  <p className="text-sm text-slate-500">生成于 2023年10月24日 • 数据: Sales_Prod_v2</p>
                </div>
                <div className="h-10 w-10 bg-slate-100 dark:bg-border-dark rounded flex items-center justify-center">
                  <span className="material-symbols-outlined text-slate-400">corporate_fare</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="rounded-lg border border-primary/30 bg-primary/5 p-4 relative group cursor-pointer ring-1 ring-transparent hover:ring-primary/50 transition-all">
                  <span className="text-[10px] font-bold text-primary uppercase mb-1 block">总收入</span>
                  <div className="text-2xl font-bold">$4.2M</div>
                  <div className="text-[10px] text-emerald-500 font-bold flex items-center gap-1">
                    <span className="material-symbols-outlined !text-[10px]">trending_up</span> +12.4%
                  </div>
                  <div className="absolute -top-2 -right-2 hidden group-hover:flex gap-1">
                    <button className="h-6 w-6 bg-white dark:bg-slate-800 border border-border-dark rounded-full shadow-md flex items-center justify-center">
                      <span className="material-symbols-outlined !text-xs">edit</span>
                    </button>
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 dark:border-border-dark p-4">
                  <span className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">活跃用户</span>
                  <div className="text-2xl font-bold">12,842</div>
                  <div className="text-[10px] text-emerald-500 font-bold flex items-center gap-1">
                    <span className="material-symbols-outlined !text-[10px]">trending_up</span> +5.2%
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 dark:border-border-dark p-4">
                  <span className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">流失率</span>
                  <div className="text-2xl font-bold">1.2%</div>
                  <div className="text-[10px] text-rose-500 font-bold flex items-center gap-1">
                    <span className="material-symbols-outlined !text-[10px]">trending_down</span> -0.4%
                  </div>
                </div>
              </div>

              <div className="rounded-lg border-2 border-dashed border-slate-200 dark:border-border-dark h-64 flex flex-col items-center justify-center text-slate-400 group hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer">
                <span className="material-symbols-outlined !text-3xl mb-2 group-hover:scale-110 transition-transform">add_circle</span>
                <p className="text-sm font-medium">将图表拖到此处以扩展分析</p>
              </div>
            </div>
          </div>
        </section>

        {/* Right Sidebar: Properties */}
        <aside className="w-72 border-l border-slate-200 dark:border-border-dark bg-white dark:bg-surface-dark overflow-y-auto custom-scroll">
          <div className="p-4 border-b border-slate-200 dark:border-border-dark">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400">属性检查器</h2>
          </div>
          <div className="p-4 space-y-6">
            {/* General Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between cursor-pointer">
                <h3 className="text-xs font-bold">常规</h3>
                <span className="material-symbols-outlined !text-sm text-slate-400">expand_more</span>
              </div>
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">报表标题</label>
                  <input className="w-full bg-slate-50 dark:bg-background-dark border-slate-200 dark:border-border-dark rounded-md px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all" type="text" defaultValue="Q4 业绩摘要"/>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">宽度</label>
                    <select className="w-full bg-slate-50 dark:bg-background-dark border-slate-200 dark:border-border-dark rounded-md px-2 py-1.5 text-xs outline-none focus:ring-1 focus:ring-primary">
                      <option>816px (A4)</option>
                      <option>1024px</option>
                      <option>自动</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">内边距</label>
                    <input className="w-full bg-slate-50 dark:bg-background-dark border-slate-200 dark:border-border-dark rounded-md px-3 py-1.5 text-xs outline-none focus:ring-1 focus:ring-primary" type="number" defaultValue="40"/>
                  </div>
                </div>
              </div>
            </div>

            {/* Data Binding Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between cursor-pointer">
                <h3 className="text-xs font-bold">数据绑定</h3>
                <span className="material-symbols-outlined !text-sm text-slate-400">database</span>
              </div>
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">主要来源</label>
                  <div className="flex items-center gap-2 rounded-md border border-slate-200 dark:border-border-dark bg-slate-50 dark:bg-background-dark px-3 py-1.5">
                    <span className="material-symbols-outlined !text-sm text-primary">storage</span>
                    <span className="text-xs truncate">Sales_Prod_v2.sql</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">刷新率</label>
                  <div className="flex items-center justify-between rounded-md border border-slate-200 dark:border-border-dark bg-slate-50 dark:bg-background-dark px-3 py-1.5">
                    <span className="text-xs">实时</span>
                    <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Style Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between cursor-pointer">
                <h3 className="text-xs font-bold">外观</h3>
                <span className="material-symbols-outlined !text-sm text-slate-400">palette</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                <button className="aspect-square rounded border-2 border-primary bg-primary"></button>
                <button className="aspect-square rounded bg-slate-800 hover:ring-2 hover:ring-slate-500"></button>
                <button className="aspect-square rounded bg-indigo-600 hover:ring-2 hover:ring-indigo-400"></button>
                <button className="aspect-square rounded bg-rose-500 hover:ring-2 hover:ring-rose-400"></button>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-xs">网格线</span>
                <div className="relative inline-flex h-5 w-9 items-center rounded-full bg-primary cursor-pointer">
                  <span className="inline-block h-3.5 w-3.5 translate-x-4.5 transform rounded-full bg-white transition"></span>
                </div>
              </div>
            </div>
            
            <div className="pt-4">
              <button className="w-full flex items-center justify-center gap-2 py-2 border border-slate-200 dark:border-border-dark rounded text-[11px] font-bold hover:bg-slate-50 dark:hover:bg-background-dark transition-colors">
                <span className="material-symbols-outlined !text-sm">code</span>
                编辑原始 JSON
              </button>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
};

export default DesignerLegacy;