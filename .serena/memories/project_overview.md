# Project Overview

## Purpose
AI-driven low-code multi-dimensional report generation system. Allows users to generate reports through natural language ("one-sentence report generation") or drag-and-drop configuration.

## Tech Stack

### Backend (.NET 10)
- Framework: .NET 10 Web API
- ORM: SqlSugar (for dynamic queries with `Queryable<dynamic>`)
- Database Support: PostgreSQL (Npgsql), multi-database capable
- API Documentation: Swagger/OpenAPI (Swashbuckle)

### Frontend (React)
- Framework: React 19 + TypeScript
- Build Tool: Vite
- Router: React Router v7
- Styling: Tailwind CSS (CDN mode)
- Generated with: Google AI Studio

## Architecture Pattern
**Metadata-Driven System**: Everything is based on JSON DSL (Domain-Specific Language)
- **AI**: Generates DSL from natural language
- **Backend**: Parses and executes DSL using dynamic queries
- **Frontend**: Renders components based on DSL definitions

## Key Directories
- `DynamicReport/`: Backend .NET 10 API
  - `Domain/Dsl/`: DSL type definitions
  - `Infrastructure/Query/`: SqlSugar query executor
  - `Infrastructure/Database/Entities/`: Database entities (ReportDefinition, ReportDataSource, etc.)
  - `Application/`: Application services (AI, Query, Validation)
  - `Controllers/`: API endpoints
- `admin/`: React frontend
  - `components/renderer/`: Dynamic report rendering components
  - `types/`: TypeScript type definitions
  - `services/`: API client services
- `docs/`: Project requirements and design documents