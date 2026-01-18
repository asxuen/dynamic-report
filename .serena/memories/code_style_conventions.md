# Code Style and Conventions

## Global Convention
- **All enum members start from 1** (not 0)

## Backend (.NET 10)

### C# Conventions
- Nullable reference types enabled (`<Nullable>enable</Nullable>`)
- Implicit usings enabled
- PascalCase for classes, methods, properties
- camelCase for local variables and parameters

### Project Structure
- **Domain/Dsl/**: Core DSL type definitions (ReportDsl.cs)
- **Infrastructure/**: Implementation details (SqlSugarQueryExecutor)
- **Application/**: Application services and business logic
- **Controllers/**: API endpoints following REST conventions
- **Contracts/**: Request/response DTOs

### Database
- Use SqlSugar ORM for dynamic queries
- Return `DataTable` for dynamic column handling
- Implement pagination for large datasets
- Use parameterized queries to prevent SQL injection

## Frontend (React + TypeScript)

### TypeScript Conventions
- Strict type checking
- Define interfaces for all DSL structures
- Use TypeScript 5.8+ features

### Component Structure
- **components/renderer/**: Dynamic rendering components
  - `ReportRenderer.tsx`: Main renderer
  - `DynamicWidget.tsx`: Widget factory
- Functional components with hooks
- Props interfaces defined inline or exported

### Naming
- PascalCase for components and types
- camelCase for functions and variables
- kebab-case for CSS classes (Tailwind utilities)

## API Conventions

### Endpoints
- `/api/report/execute`: Execute report with DSL
- `/api/reports`: CRUD for report definitions
- `/api/config/data-sources`: Manage data sources
- `/api/ai/*`: AI-related endpoints

### Response Format
- Use standard HTTP status codes (200, 201, 404, 409, etc.)
- Return JSON for all API responses