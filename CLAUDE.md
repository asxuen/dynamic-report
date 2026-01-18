# CLAUDE.md

本文件为 Claude Code (claude.ai/code) 在此代码仓库中工作时提供指导。

## 项目概述

这是一个具有 AI 能力的全栈低代码报表生成系统。项目包含：
- **前端**: Vue 3 + TypeScript + Vite + shadcn-vue (管理界面)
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

### 前端架构 (Vue 3)
位于 `admin/` 目录：
- 使用 **shadcn-vue** 组件库，配合 Tailwind CSS
- 实现三个主要模块：
  - **Core**: TypeScript 类型定义和 DSL 状态的 Pinia 存储
  - **Renderer**: 基于 DSL 的动态组件渲染
  - **Designer**: 拖拽式报表配置界面
- 集成 AI 实现自然语言到 DSL 的生成

## 开发命令

### 前端 (Vue 3 - admin/)
```bash
cd admin

# 开发服务器
npm run dev

# 生产环境构建
npm run build

# 预览生产构建
npm run preview

# 类型检查
npx vue-tsc --noEmit
```

### 后端 (.NET 10 - DynamicReport/)
```bash
cd DynamicReport

# 运行开发服务器
dotnet run

# 生产环境构建
dotnet build

# 运行测试（添加后）
dotnet test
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
2. **第二阶段**: 前端核心 - Vue 组件和状态管理
3. **第三阶段**: AI 集成 - 用于演示的 Mock AI 服务

## 重要文件

- `docs/需求.md`: 包含技术规范的综合项目设计文档
- `DynamicReport/Program.cs`: 后端主要入口点
- `admin/src/App.vue`: 前端主要组件
- `admin/src/components/ui/`: shadcn-vue 组件库