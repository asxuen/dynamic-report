# Task Completion Checklist

## When Modifying Backend Code

1. **Type Safety**: Ensure all DSL types match between C# and TypeScript
2. **Validation**: Add appropriate validation in `Application/Validation/`
3. **API Testing**: Test endpoints using `DynamicReport.http` or the verify script
4. **Build**: Run `dotnet build` to check for compilation errors

## When Modifying Frontend Code

1. **Type Check**: Run `npx tsc --noEmit` to verify TypeScript types
2. **Build Test**: Run `npm run build` to ensure production build works
3. **Component Testing**: Verify rendering in dev mode with `npm run dev`

## When Changing DSL Schema

1. **Update Both Sides**: Modify both C# types (Domain/Dsl/) and TypeScript types (admin/types/)
2. **Update Executor**: Adjust SqlSugarQueryExecutor if query logic changes
3. **Update Renderer**: Modify rendering components if component schema changes
4. **Validate**: Use the verify script to test end-to-end flow

## Before Committing

1. Ensure backend builds: `cd DynamicReport && dotnet build`
2. Ensure frontend builds: `cd admin && npm run build`
3. Run type check: `cd admin && npx tsc --noEmit`
4. Test critical API endpoints if modified