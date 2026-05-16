# Contributing

## Setup

```bash
git clone https://github.com/Stellar-Soroban-Sdk/create-soroban-app-web
cd create-soroban-app-web
npm install
npm run dev
```

## Adding a Template

1. Add a new `TemplateId` to `types/index.ts`
2. Add metadata to `TEMPLATES` array in `lib/templates.ts`
3. Add file map to `TEMPLATE_FILES` in `lib/templates.ts`
4. Add icon/color to `TemplateCard.tsx`

## Commit Style

```
feat: add multisig template
fix: validate project name on blur
chore: update dependencies
```

## Pull Requests

- One feature per PR
- All form fields must have inline validation
- No API routes — everything must run in the browser
- Dark mode must be preserved
