import React from 'react';
import { ReportSchema } from '../../types/dsl';
import { DynamicWidget } from './DynamicWidget';

interface ReportRendererProps {
  schema: ReportSchema;
  readOnly?: boolean;
}

export const ReportRenderer: React.FC<ReportRendererProps> = ({ schema, readOnly }) => {
  return (
    <div className={`w-[800px] min-h-[1000px] bg-panel-dark rounded shadow-2xl relative border ${readOnly ? 'border-transparent shadow-none !bg-transparent' : 'border-border-dark/50'} mx-auto transition-all animate-[fadeIn_0.5s_ease-out]`}>
      <div className="p-8 space-y-8">
        {/* Report Header */}
        <div className="flex flex-col gap-1 border-b border-border-dark pb-6">
          <h2 className="text-2xl font-bold tracking-tight text-white">{schema.title}</h2>
          <p className="text-slate-500 text-sm flex items-center gap-2">
            <span className="material-symbols-outlined !text-sm">auto_awesome</span>
            由 AI 引擎生成 • ID: {schema.reportId}
          </p>
        </div>

        {/* Dynamic Grid Layout */}
        <div className="grid grid-cols-12 gap-6">
          {schema.components.map((component) => {
            const dataset = schema.datasets.find(ds => ds.id === component.dataBinding.datasetId);
            
            return (
              <div 
                key={component.id}
                className="relative"
                style={{
                  gridColumn: `span ${component.layout.w}`,
                  height: component.layout.h ? `${component.layout.h}px` : 'auto'
                }}
              >
                <DynamicWidget component={component} dataset={dataset} readOnly={readOnly} />
              </div>
            );
          })}
        </div>

        {/* Empty State / Dropzone (Visual Flair) - Hidden in Preview */}
        {!readOnly && (
            <div className="p-6 bg-background-dark/20 border border-border-dark rounded-xl h-32 flex items-center justify-center group cursor-pointer hover:bg-background-dark/40 border-dashed border-2 hover:border-primary/30 transition-all">
                <div className="text-center">
                <div className="size-8 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-2 text-slate-400 group-hover:text-primary transition-colors">
                    <span className="material-symbols-outlined !text-lg">add</span>
                </div>
                <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest group-hover:text-slate-400">添加组件</span>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};