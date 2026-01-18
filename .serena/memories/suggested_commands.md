# Suggested Commands

## Frontend (React - admin/)

### Development
```bash
cd admin
npm install           # Install dependencies
npm run dev          # Start dev server (Vite)
npm run build        # Production build
npm run preview      # Preview production build
```

### Type Checking
```bash
npx tsc --noEmit     # TypeScript type check without compilation
```

## Backend (.NET 10 - DynamicReport/)

### Development
```bash
cd DynamicReport
dotnet restore       # Restore dependencies
dotnet run           # Run development server
dotnet build         # Build project
dotnet watch run     # Run with hot reload
```

### Testing & Validation
```bash
# Verify report API (requires running backend)
./scripts/verify-report.sh [BASE_URL]
# Default: http://localhost:5064
```

## Full Stack Development
Run both frontend and backend simultaneously:
```bash
# Terminal 1 - Backend
cd DynamicReport && dotnet run

# Terminal 2 - Frontend  
cd admin && npm run dev
```

## Environment Setup

### Frontend
- Set `GEMINI_API_KEY` in `admin/.env.local` for AI features

### Backend
- Configure database connection in `DynamicReport/appsettings.Development.json`
- Default port: 5064