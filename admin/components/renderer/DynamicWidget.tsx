import React from 'react';
import { ReportComponent, DatasetDefinition } from '../../types/dsl';

interface DynamicWidgetProps {
  component: ReportComponent;
  dataset?: DatasetDefinition;
  readOnly?: boolean;
}

// Visual Primitive: Bar Chart (CSS-based implementation for demo)
const BarChartWidget: React.FC<{ data: any[], mappings: any }> = ({ data, mappings }) => {
  const maxVal = Math.max(...data.map(d => d[mappings.yAxis] || 0));
  
  return (
    <div className="flex items-end gap-3 h-full px-2 pb-2">
      {data.map((item, idx) => {
        const heightPct = (item[mappings.yAxis] / maxVal) * 100;
        return (
          <div key={idx} className="flex-1 flex flex-col items-center group">
            <div 
              className={`w-full rounded-t ${item.color || 'bg-primary/60'} transition-all duration-500 hover:bg-primary relative`}
              style={{ height: `${heightPct}%` }}
            >
                <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-surface-dark text-white text-[10px] px-2 py-1 rounded whitespace-nowrap z-10 pointer-events-none">
                    ${item[mappings.yAxis]}k
                </div>
            </div>
            <span className="text-[10px] text-slate-500 mt-2 truncate w-full text-center">{item[mappings.xAxis]}</span>
          </div>
        )
      })}
    </div>
  );
};

// Visual Primitive: KPI Card
const KpiWidget: React.FC<{ data: any[], mappings: any }> = ({ data, mappings }) => {
  const record = data[0] || {};
  const value = record[mappings.value];
  const label = record[mappings.label];
  const isPositive = typeof value === 'number' && value > 0;

  return (
    <div className="flex flex-col justify-center h-full">
      <div className="flex items-baseline gap-1">
        <span className="text-4xl font-extrabold text-white">
            {typeof value === 'number' ? `${isPositive ? '+' : ''}${value}%` : value}
        </span>
      </div>
      {label && (
        <div className="flex items-center text-primary text-xs mt-2 font-medium">
          <span className="material-symbols-outlined !text-sm mr-1">trending_up</span>
          {label}
        </div>
      )}
    </div>
  );
};

export const DynamicWidget: React.FC<DynamicWidgetProps> = ({ component, dataset, readOnly }) => {
  // If no dataset is bound or no data exists (newly dropped component)
  if (!dataset || !dataset.mockData) {
      return (
        <div className="w-full h-full bg-background-dark/40 border border-border-dark rounded-xl relative overflow-hidden flex flex-col">
            <div className="p-4 border-b border-white/5 flex justify-between items-start">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">{component.title}</h3>
                {!readOnly && <span className="material-symbols-outlined text-slate-600 !text-sm">warning</span>}
            </div>
            <div className="flex-1 flex flex-col items-center justify-center gap-2 text-slate-600">
                <span className="material-symbols-outlined !text-3xl opacity-50">
                    {component.type === 'bar_chart' ? 'bar_chart' : 
                     component.type === 'line_chart' ? 'show_chart' :
                     component.type === 'kpi_card' ? 'tag' : 'grid_on'}
                </span>
                <span className="text-[10px] font-medium uppercase tracking-wide">未绑定数据</span>
            </div>
        </div>
      );
  }

  return (
    <div className={`w-full h-full bg-background-dark/40 border border-border-dark rounded-xl relative overflow-hidden group flex flex-col ${!readOnly ? 'hover:border-primary/30 transition-colors' : ''}`}>
      <div className="p-4 border-b border-white/5 flex justify-between items-start">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">{component.title}</h3>
        {!readOnly && (
            <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                <button className="text-slate-500 hover:text-primary"><span className="material-symbols-outlined !text-sm">edit</span></button>
            </div>
        )}
      </div>
      
      <div className="flex-1 p-4">
        {component.type === 'bar_chart' && (
            <BarChartWidget data={dataset.mockData} mappings={component.dataBinding.mappings} />
        )}
        {component.type === 'kpi_card' && (
            <KpiWidget data={dataset.mockData} mappings={component.dataBinding.mappings} />
        )}
      </div>
    </div>
  );
};