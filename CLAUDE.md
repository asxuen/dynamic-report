# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

这是一个具有 AI 能力的全栈低代码报表生成系统。项目包含：
- **前端**: React 19 + TypeScript + Vite (Google AI Studio 生成)
- **后端**: .NET 10 Web API，支持 OpenAPI

## Architecture

### 核心概念：元数据驱动系统
系统采用元数据驱动架构，所有功能都基于 JSON DSL（领域特定语言）：
- **AI**: 从自然语言生成 DSL
- **Backend**: 使用动态查询解析和执行 DSL
- **Frontend**: 基于 DSL 定义渲染组件

### 后端架构 (.NET 10)
位于 `DynamicReport/` 目录：
- 使用 **SqlSugar ORM** 实现动态查询能力
- 实现 `IQueryExecutor` 接口，提供 `SqlSugarQueryExecutor` 实现
- 返回 `DataTable` 以处理动态列
- API 端点位于 `/api/report/`

### 前端架构 (React)
位于 `admin/` 目录：
- 使用 **React 19** + **Tailwind CSS** (CDN 模式)
- 实现模块：
  - **types/**: TypeScript 类型定义和 DSL 接口
  - **components/renderer/**: 基于 DSL 的动态组件渲染
    - `ReportRenderer.tsx`: 主渲染器
    - `DynamicWidget.tsx`: 组件工厂
  - **services/**: API 客户端服务
  - **pages/**: 页面组件
- 集成 AI 实现自然语言到 DSL 的生成 (需配置 `GEMINI_API_KEY`)

## 开发命令

### 前端 (React - admin/)
```bash
cd admin

# 安装依赖
npm install

# 开发服务器 (Vite)
npm run dev

# 生产环境构建
npm run build

# 预览生产构建
npm run preview

# TypeScript 类型检查
npx tsc --noEmit
```

### 后端 (.NET 10 - DynamicReport/)
```bash
cd DynamicReport

# 恢复依赖
dotnet restore

# 运行开发服务器 (默认端口 5064)
dotnet run

# 带热重载运行
dotnet watch run

# 生产环境构建
dotnet build
```

### 验证和测试
```bash
# 验证报表 API (需要后端运行中)
./DynamicReport/scripts/verify-report.sh [BASE_URL]
# 默认: http://localhost:5064

# 该脚本会:
# - 创建示例数据源 (PostgreSQL)
# - 创建示例报表定义
# - 执行报表查询验证完整流程
```

### 全栈开发
```bash
# 终端 1 - 启动后端
cd DynamicReport && dotnet run

# 终端 2 - 启动前端
cd admin && npm run dev
```

## 关键技术细节

### DSL Schema
JSON DSL 定义了：
- **Datasets**: 包含连接、筛选和分组的数据源
- **Components**: 具有数据绑定的 UI 组件（图表、表格）
- **Global Parameters**: 运行时筛选器和参数

### 动态查询执行
- 使用 SqlSugar 的 `Queryable<dynamic>` 进行类型安全的动态查询
- 基于 DSL 定义实现连接逻辑
- 支持分页和完整结果查询
- 通过参数化查询防止 SQL 注入

### 组件架构
- 原子化组件（SimpleTable、SimpleChart）
- 基于组件类型的递归渲染
- 数据层和视图层的严格分离

## 开发优先级

根据项目要求，重点关注：
1. **第一阶段**: 后端核心 - DSL 类型定义和 SqlSugar 执行器
2. **第二阶段**: 前端核心 - React 组件和渲染器
3. **第三阶段**: AI 集成 - 自然语言生成 DSL

## 项目结构

### 后端关键目录
- `DynamicReport/Domain/Dsl/`: DSL 类型定义 (ReportDsl.cs)
- `DynamicReport/Infrastructure/`:
  - `Query/SqlSugarQueryExecutor.cs`: 动态查询执行器
  - `Database/Entities/`: 数据库实体 (ReportDefinition, ReportDataSource, etc.)
- `DynamicReport/Application/`: 应用服务层
  - `Ai/`: AI 服务
  - `Query/`: 查询服务
  - `Validation/`: 验证服务
- `DynamicReport/Controllers/`: API 控制器
  - `ReportController.cs`: 报表执行 API
  - `ReportsController.cs`: 报表定义 CRUD
  - `DataSourcesController.cs`: 数据源管理
  - `AiController.cs`: AI 功能

### 前端关键目录
- `admin/components/renderer/`: 动态渲染组件
- `admin/types/`: TypeScript 类型定义
- `admin/services/`: API 客户端
- `admin/pages/`: 页面组件

### 重要文件
- `docs/需求.md`: 包含技术规范的综合项目设计文档
- `DynamicReport/Program.cs`: 后端主要入口点
- `DynamicReport/appsettings.json`: 配置文件
- `admin/App.tsx`: 前端主要组件
- `admin/.env.local`: 前端环境变量 (需配置 GEMINI_API_KEY)

## 代码规范

### 全局约定
- **所有枚举成员从 1 开始** (不是 0)

### 后端 (.NET)
- 启用可空引用类型 (`Nullable: enable`)
- 使用 PascalCase 命名类、方法、属性
- 使用 camelCase 命名局部变量和参数
- 使用 SqlSugar 参数化查询防止 SQL 注入
- 返回 `DataTable` 处理动态列

### 前端 (TypeScript)
- 严格类型检查
- 为所有 DSL 结构定义接口
- 函数式组件 + Hooks
- PascalCase 命名组件和类型
- camelCase 命名函数和变量

## API 端点

### 核心端点
- `POST /api/report/execute`: 执行报表查询
- `GET/POST/PUT/DELETE /api/reports`: 报表定义 CRUD
- `GET/POST/PUT/DELETE /api/config/data-sources`: 数据源管理
- `POST /api/ai/*`: AI 相关功能

### 响应规范
- 成功创建: 201
- 成功查询: 200
- 资源冲突: 409
- 未找到: 404

## 环境配置

### 后端
- 配置数据库连接: `DynamicReport/appsettings.Development.json`
- 默认端口: 5064
- 数据库支持: PostgreSQL (可扩展其他数据库)

### 前端
- 在 `admin/.env.local` 设置 `GEMINI_API_KEY`
- Vite 开发服务器默认端口: 5173