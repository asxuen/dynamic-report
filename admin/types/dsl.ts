export interface GlobalParam {
  key: string;
  type: 'date' | 'string' | 'number';
  defaultValue: string | number;
}

export interface JoinDefinition {
  tableName: string;
  alias: string;
  joinType: 'Left' | 'Inner' | 'Right';
  on: Array<{ left: string; operator: string; right: string }>;
}

export interface QueryFilter {
  field: string;
  operator: string;
  value: string;
}

export interface DatasetField {
  source: string;
  alias: string;
  dataType: 'string' | 'decimal' | 'integer' | 'date';
}

export interface DatasetDefinition {
  id: string;
  dataSourceKey: string;
  mainTable: { name: string; alias: string };
  joins?: JoinDefinition[];
  queryLogic: {
    filters?: QueryFilter[];
    groupBy?: string[];
    orderBy?: Array<{ field: string; type: 'asc' | 'desc' }>;
  };
  fields: DatasetField[];
  // Mock data for the frontend prototype to function without a real backend
  mockData?: Record<string, any>[]; 
}

export interface ComponentLayout {
  x: number; // Grid column start (0-11)
  y: number; // Grid row start
  w: number; // Grid column span (1-12)
  h: number; // Height in pixels or grid rows
}

export interface DataBinding {
  datasetId: string;
  mappings: {
    xAxis?: string; // Field alias
    yAxis?: string; // Field alias
    category?: string;
    value?: string; 
    label?: string;
    trend?: string;
  };
}

export interface ReportComponent {
  id: string;
  type: 'bar_chart' | 'line_chart' | 'kpi_card' | 'data_table';
  title: string;
  layout: ComponentLayout;
  dataBinding: DataBinding;
}

export interface ReportSchema {
  reportId: string;
  title: string;
  globalParams: GlobalParam[];
  datasets: DatasetDefinition[];
  components: ReportComponent[];
}