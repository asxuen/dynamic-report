import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { generateReportFromPrompt } from '../services/mockAiService';
import { ReportSchema, ReportComponent } from '../types/dsl';
import { ReportRenderer } from '../components/renderer/ReportRenderer';

const DesignerV2: React.FC = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [schema, setSchema] = useState<ReportSchema | null>(null);
  const [prompt, setPrompt] = useState("显示季度销售预测，包含区域细分和增长率。");
  const [dragOverCanvas, setDragOverCanvas] = useState(false);
  const [isPreview, setIsPreview] = useState(false);

  const handleAiGenerate = async () => {
    setIsGenerating(true);
    try {
      const result = await generateReportFromPrompt(prompt);
      setSchema(result);
    } catch (error) {
      console.error("AI Generation failed", error);
    } finally {
      setIsGenerating(false);
    }
  };

  // Drag and Drop Handlers
  const handleDragStart = (e: React.DragEvent, type: string) => {
    e.dataTransfer.setData('componentType', type);
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // Essential to allow dropping
    e.dataTransfer.dropEffect = 'copy';
    if (!dragOverCanvas && !isPreview) setDragOverCanvas(true);
  };

  const handleDragLeave = () => {
    setDragOverCanvas(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOverCanvas(false);
    if (isPreview) return; // Disable drop in preview

    const type = e.dataTransfer.getData('componentType');
    
    if (type) {
        addComponent(type as any);
    }
  };

  const addComponent = (type: ReportComponent['type']) => {
    const newComponent: ReportComponent = {
        id: `comp_${Date.now()}`,
        type: type,
        title: `新${type === 'bar_chart' ? '柱状图' : type === 'line_chart' ? '折线图' : type === 'kpi_card' ? 'KPI卡片' : '组件'}`,
        layout: { 
            x: 0, 
            y: 0, // Logic below will find correct Y
            w: type === 'kpi_card' ? 3 : 6, 
            h: type === 'kpi_card' ? 150 : 300 
        },
        dataBinding: {
            datasetId: '', 
            mappings: {}
        }
    };

    if (schema) {
        setSchema({
            ...schema,
            components: [...schema.components, newComponent]
        });
    } else {
        // Initialize new schema if dropping onto empty canvas
        setSchema({
            reportId: `rpt_${Date.now()}`,
            title: '新报表草稿',
            globalParams: [],
            datasets: [],
            components: [newComponent]
        });
    }
  };

  const sidebarItems = [
    { icon: 'bar_chart', label: '柱状图', type: 'bar_chart' },
    { icon: 'show_chart', label: '折线图', type: 'line_chart' }, 
    { icon: 'pie_chart', label: '饼图', type: 'bar_chart' }, 
    { icon: 'map', label: '地理地图', type: 'bar_chart' } 
  ];

  const sidebarMetrics = [
    { icon: 'tag', title: 'KPI 卡片', desc: '单指标显示', type: 'kpi_card' },
    { icon: 'table_rows', title: '数据表', desc: '原始数据明细', type: 'data_table' },
    { icon: 'text_fields', title: '富文本', desc: 'Markdown 和笔记', type: 'kpi_card' } 
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 antialiased overflow-hidden h-screen flex flex-col w-full">
      {/* Top Navigation */}
      <header className="h-14 flex items-center justify-between px-4 border-b border-border-dark bg-panel-dark/50 backdrop-blur-md z-30">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <span className="material-symbols-outlined text-white !text-xl">dashboard_customize</span>
            </div>
            <h1 className="text-sm font-extrabold tracking-tight uppercase">设计器 <span className="text-primary">V2</span></h1>
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            <button className="px-3 py-1.5 text-xs font-medium rounded-md bg-white/5 text-white">项目: {schema ? schema.title : '新项目'}</button>
            <span className="text-slate-600 mx-1">/</span>
            <button className="px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors">草稿</button>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          {!isPreview && (
              <div className="flex items-center bg-background-dark border border-border-dark rounded-lg px-2 py-1 focus-within:ring-1 focus-within:ring-primary/50 transition-all w-96 animate-[fadeIn_0.3s]">
                <span className="material-symbols-outlined text-primary text-lg mr-2 animate-pulse">auto_awesome</span>
                <input 
                    className="bg-transparent border-none focus:ring-0 text-xs w-full placeholder:text-slate-500 outline-none text-white" 
                    placeholder="让 AI 构建您的报表..." 
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAiGenerate()}
                />
              </div>
          )}
          {isPreview && (
              <div className="px-4 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full text-green-500 text-xs font-bold uppercase tracking-wider animate-[fadeIn_0.3s]">
                  正在预览模式
              </div>
          )}
        </div>
      </header>

      <main className="flex flex-1 overflow-hidden">
        {/* Left Sidebar: Library - Hidden in Preview */}
        {!isPreview && (
        <aside className="w-72 flex flex-col border-r border-border-dark bg-panel-dark overflow-hidden z-20 animate-[slideInLeft_0.3s]">
          <div className="p-3">
            <div className="flex p-1 bg-background-dark rounded-lg border border-border-dark">
              <button className="flex-1 flex items-center justify-center gap-2 py-1.5 text-xs font-semibold rounded bg-primary text-white shadow-sm transition-colors">
                <span className="material-symbols-outlined !text-sm">category</span> 组件
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-1.5 text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors">
                <span className="material-symbols-outlined !text-sm">database</span> 数据
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto px-3 pb-4 custom-scroll">
            <div className="mb-6">
              <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-2 mb-3">可视化</h3>
              <div className="grid grid-cols-2 gap-2">
                {sidebarItems.map((item) => (
                    <div 
                        key={item.label} 
                        draggable={true}
                        onDragStart={(e) => handleDragStart(e, item.type)}
                        className="group flex flex-col items-center justify-center p-3 rounded-lg border border-border-dark bg-background-dark/50 hover:border-primary/50 hover:bg-primary/5 transition-all cursor-grab active:cursor-grabbing"
                    >
                        <span className="material-symbols-outlined text-slate-400 group-hover:text-primary mb-2 !text-2xl">{item.icon}</span>
                        <span className="text-[11px] font-medium text-slate-400 group-hover:text-slate-200">{item.label}</span>
                    </div>
                ))}
              </div>
            </div>
            
            <div className="mb-6">
              <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-2 mb-3">指标与内容</h3>
              <div className="space-y-2">
                {sidebarMetrics.map(item => (
                     <div 
                        key={item.title} 
                        draggable={true}
                        onDragStart={(e) => handleDragStart(e, item.type)}
                        className="group flex items-center gap-3 p-2 rounded-lg border border-border-dark bg-background-dark/50 hover:border-primary/50 cursor-grab active:cursor-grabbing transition-all"
                    >
                        <div className="size-8 rounded bg-slate-800 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                            <span className="material-symbols-outlined text-slate-400 !text-lg group-hover:text-primary">{item.icon}</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[11px] font-bold text-slate-300">{item.title}</span>
                            <span className="text-[9px] text-slate-500">{item.desc}</span>
                        </div>
                    </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
        )}

        {/* Center Canvas Area */}
        <section className="flex-1 flex flex-col bg-background-dark relative overflow-hidden transition-all duration-500">
          {/* Toolbar */}
          <div className={`h-14 flex items-center justify-between px-4 border-b border-border-dark bg-panel-dark/20 z-10 transition-all ${isPreview ? 'bg-panel-dark border-b-0' : ''}`}>
            
            <div className="flex items-center gap-2">
              {!isPreview && (
                <>
                  <div className="flex items-center bg-background-dark border border-border-dark rounded-md overflow-hidden">
                    <button className="p-1.5 hover:bg-white/5 text-slate-400 transition-colors"><span className="material-symbols-outlined">undo</span></button>
                    <button className="p-1.5 hover:bg-white/5 text-slate-400 transition-colors"><span className="material-symbols-outlined">redo</span></button>
                  </div>
                  <div className="h-4 w-[1px] bg-border-dark mx-1"></div>
                  <div className="flex items-center bg-background-dark border border-border-dark rounded-md overflow-hidden">
                    <button className="p-1.5 hover:bg-white/5 text-slate-400 transition-colors"><span className="material-symbols-outlined">zoom_in</span></button>
                    <button className="p-1.5 hover:bg-white/5 text-slate-400 transition-colors"><span className="material-symbols-outlined">zoom_out</span></button>
                    <button className="px-2 py-1 text-[10px] font-bold text-slate-500 hover:text-slate-300">100%</button>
                  </div>
                </>
              )}
            </div>
            
            {!isPreview && (
                <button 
                    onClick={handleAiGenerate}
                    disabled={isGenerating}
                    className="flex items-center gap-2 px-5 h-9 bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-bold rounded-lg shadow-[0_0_20px_rgba(0,178,178,0.3)] transition-all"
                >
                {isGenerating ? (
                    <span className="material-symbols-outlined animate-spin !text-lg">sync</span>
                ) : (
                    <span className="material-symbols-outlined !text-lg">auto_awesome</span>
                )}
                {isGenerating ? 'AI 思考中...' : 'AI 生成报表'}
                </button>
            )}
            
            <div className="flex items-center gap-2 ml-auto">
              <button 
                onClick={() => setIsPreview(!isPreview)}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${isPreview ? 'bg-slate-700 text-white hover:bg-slate-600 shadow-lg' : 'bg-background-dark border border-border-dark text-slate-300 hover:bg-white/5'}`}
              >
                <span className="material-symbols-outlined !text-sm">{isPreview ? 'close' : 'visibility'}</span> 
                {isPreview ? '退出预览' : '预览'}
              </button>
              {!isPreview && (
                  <button className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/20 border border-primary/30 text-primary text-xs font-semibold rounded-md hover:bg-primary/30 transition-colors">
                    <span className="material-symbols-outlined !text-sm">save</span> 保存
                  </button>
              )}
            </div>
          </div>

          {/* Canvas Workspace */}
          <div 
            className={`flex-1 relative overflow-auto p-12 flex justify-center custom-scroll ${!isPreview ? 'canvas-grid' : 'bg-background-dark'}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            {isGenerating ? (
                <div className="flex flex-col items-center justify-center h-full gap-4">
                    <div className="size-16 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
                    <div className="text-primary font-bold animate-pulse">正在通过 DSL 设计布局...</div>
                </div>
            ) : schema ? (
                <div className={`transition-all duration-300 ${dragOverCanvas ? 'scale-[0.99] opacity-80 ring-2 ring-primary ring-offset-2 ring-offset-background-dark' : ''} ${isPreview ? 'scale-100' : ''}`}>
                    <ReportRenderer schema={schema} readOnly={isPreview} />
                </div>
            ) : (
                <div className={`mx-auto w-[800px] min-h-[1000px] bg-white dark:bg-panel-dark rounded shadow-2xl relative border flex flex-col items-center justify-center gap-4 transition-all duration-300 ${dragOverCanvas ? 'border-primary bg-primary/5 scale-100 opacity-100' : 'border-border-dark/50 opacity-50'}`}>
                    <span className="material-symbols-outlined !text-6xl text-slate-600">
                        {dragOverCanvas ? 'arrow_downward' : 'auto_awesome'}
                    </span>
                    <p className="text-slate-500 font-medium">
                        {dragOverCanvas ? '拖放组件以开始' : '在上方输入提示词或将组件拖放到此处'}
                    </p>
                </div>
            )}
          </div>

          {/* Status Bar */}
          {!isPreview && (
          <div className="h-8 flex items-center justify-between px-4 border-t border-border-dark bg-panel-dark/80 text-[10px] text-slate-500 font-medium">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-primary">
                <div className={`size-1.5 rounded-full bg-primary ${isGenerating ? 'animate-ping' : ''}`}></div>
                {schema ? 'DSL 解析与渲染完成' : '等待输入'}
              </div>
              <div className="h-3 w-[1px] bg-border-dark"></div>
              <span>元素数: {schema?.components.length || 0}</span>
            </div>
            <div className="flex items-center gap-4">
              <span>桌面预览 (1440px)</span>
              <div className="h-3 w-[1px] bg-border-dark"></div>
              <span>JSON Schema v1.0</span>
            </div>
          </div>
          )}
        </section>

        {/* Right Sidebar: Properties - Hidden in Preview */}
        {!isPreview && (
        <aside className="w-80 border-l border-border-dark bg-panel-dark flex flex-col overflow-hidden z-20 animate-[slideInRight_0.3s]">
          <div className="p-4 border-b border-border-dark">
            <div className="flex items-center justify-between mb-1">
              <h2 className="text-sm font-bold text-white">属性</h2>
              <span className="text-[10px] font-bold bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded">
                {schema ? '报表根节点' : '无'}
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
                {schema ? `ID: ${schema.reportId}` : '选择一个项目'}
            </p>
          </div>
          <div className="flex-1 overflow-y-auto custom-scroll">
            {schema ? (
                <>
                {/* Section: General */}
                <div className="p-4 space-y-4 border-b border-border-dark/50">
                <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">标题</label>
                    <input className="w-full bg-background-dark border-border-dark rounded focus:ring-1 focus:ring-primary focus:border-primary text-xs text-white px-2 py-1.5 outline-none transition-all" type="text" defaultValue={schema.title}/>
                </div>
                </div>

                {/* Section: Data Sources */}
                <div className="p-4 space-y-4">
                <h3 className="text-[11px] font-bold text-white flex items-center justify-between cursor-pointer">
                    已绑定数据集
                    <span className="material-symbols-outlined !text-sm text-slate-500">keyboard_arrow_down</span>
                </h3>
                <div className="space-y-3">
                    {schema.datasets.length > 0 ? schema.datasets.map(ds => (
                        <div key={ds.id} className="p-2 bg-background-dark border border-border-dark rounded text-xs text-slate-400 font-mono">
                            {ds.id} ({ds.mainTable.name})
                        </div>
                    )) : (
                        <div className="text-xs text-slate-600 italic">尚未定义数据集。</div>
                    )}
                </div>
                </div>
                </>
            ) : (
                <div className="p-8 text-center text-slate-600 text-xs">
                    属性将在此显示。
                </div>
            )}
          </div>
          
          <div className="p-4 border-t border-border-dark bg-background-dark/30">
            <button className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-white text-[11px] font-bold rounded-lg border border-border-dark transition-colors shadow-lg">
              查看 JSON DSL
            </button>
          </div>
        </aside>
        )}
      </main>
    </div>
  );
};

export default DesignerV2;