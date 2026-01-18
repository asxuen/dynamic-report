import { ReportSchema } from '../types/dsl';

// This simulates the "Backend LLM" that converts text to the JSON DSL
export const generateReportFromPrompt = async (prompt: string): Promise<ReportSchema> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Return the specific JSON structure defined in your architecture document
  // Enriched with some mock data for the frontend renderer
  return {
    reportId: "rpt_ai_gen_001",
    title: "季度销售预测",
    globalParams: [
      { key: "start_date", type: "date", defaultValue: "2023-10-01" }
    ],
    datasets: [
      {
        id: "ds_sales_kpi",
        dataSourceKey: "erp_master_db",
        mainTable: { name: "sales_summary", alias: "t1" },
        queryLogic: {},
        fields: [
          { source: "t1.total_revenue", alias: "total_revenue", dataType: "decimal" },
          { source: "t1.growth_rate", alias: "growth_rate", dataType: "decimal" }
        ],
        mockData: [
           { total_revenue: "$4,250,000", growth_rate: 24.8, trend_desc: "高于目标 4.2%" }
        ]
      },
      {
        id: "ds_dept_performance",
        dataSourceKey: "erp_master_db",
        mainTable: { name: "orders", alias: "t1" },
        joins: [
          {
            tableName: "departments",
            alias: "t2",
            joinType: "Left",
            on: [{ left: "t1.dept_id", operator: "=", right: "t2.id" }]
          }
        ],
        queryLogic: {
          groupBy: ["t2.dept_name"],
          orderBy: [{ field: "total_amt", type: "desc" }]
        },
        fields: [
          { source: "t2.dept_name", alias: "department", dataType: "string" },
          { source: "sum(t1.amount)", alias: "total_amt", dataType: "decimal" }
        ],
        mockData: [
          { department: "企业版", total_amt: 85, color: "bg-primary" },
          { department: "中小企业", total_amt: 65, color: "bg-primary/80" },
          { department: "政府", total_amt: 45, color: "bg-primary/60" },
          { department: "教育", total_amt: 30, color: "bg-primary/40" },
          { department: "零售", total_amt: 20, color: "bg-primary/20" },
          { department: "其他", total_amt: 10, color: "bg-primary/10" }
        ]
      }
    ],
    components: [
      {
        id: "comp_chart_01",
        type: "bar_chart",
        title: "区域业绩分析",
        layout: { x: 0, y: 0, w: 8, h: 300 },
        dataBinding: {
          datasetId: "ds_dept_performance",
          mappings: {
            xAxis: "department",
            yAxis: "total_amt"
          }
        }
      },
      {
        id: "comp_kpi_01",
        type: "kpi_card",
        title: "增长率",
        layout: { x: 8, y: 0, w: 4, h: 150 }, // spans remaining 4 columns
        dataBinding: {
          datasetId: "ds_sales_kpi",
          mappings: {
            value: "growth_rate",
            label: "trend_desc"
          }
        }
      },
      {
        id: "comp_kpi_02", 
        type: "kpi_card",
        title: "预计总收入",
        layout: { x: 8, y: 0, w: 4, h: 150 },
        dataBinding: {
           datasetId: "ds_sales_kpi",
           mappings: {
             value: "total_revenue",
           }
        }
      }
    ]
  };
};