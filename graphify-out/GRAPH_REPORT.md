# Graph Report - code2  (2027-01-01)

## Corpus Check
- 61 files · ~9,083 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 17 file(s) not represented in the graph (top: (none) 15, .example 1, .tsbuildinfo 1)

## Summary
- 243 nodes · 491 edges · 17 communities (11 shown, 6 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- package.json
- AppRoutes.tsx
- dependencies
- SiteHeader.tsx
- products.ts
- react-router-dom
- UtilityBar.tsx
- compilerOptions
- contact.mjs
- compilerOptions
- Smith Design Studio
- tsconfig.json
- AGENTS.md
- EnquirySection.tsx

## God Nodes (most connected - your core abstractions)
1. `react-router-dom` - 25 edges
2. `lucide-react` - 16 edges
3. `useDocumentTitle()` - 15 edges
4. `AppRoutes()` - 15 edges
5. `compilerOptions` - 15 edges
6. `SectionHeading()` - 13 edges
7. `LandingPage()` - 11 edges
8. `react` - 11 edges
9. `contact()` - 8 edges
10. `AuthForm()` - 7 edges

## Surprising Connections (you probably didn't know these)
- `configurePreviewServer()` --calls--> `contact()`  [EXTRACTED]
  vite.config.js → api/contact.mjs
- `configureServer()` --calls--> `contact()`  [EXTRACTED]
  vite.config.js → api/contact.mjs
- `configurePreviewServer()` --calls--> `contact()`  [EXTRACTED]
  vite.config.ts → api/contact.mjs
- `configureServer()` --calls--> `contact()`  [EXTRACTED]
  vite.config.ts → api/contact.mjs
- `AuthForm()` --calls--> `useAuthStore`  [EXTRACTED]
  src/features/auth/AuthForm.tsx → src/stores/authStore.ts

## Import Cycles
- None detected.

## Communities (17 total, 6 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.08
Nodes (33): devDependencies, eslint@latest, @eslint/js@latest, eslint-plugin-react-hooks@latest, eslint-plugin-react-refresh@latest, globals@latest, prettier@latest, @types/react@latest (+25 more)

### Community 1 - "AppRoutes.tsx"
Cohesion: 0.15
Nodes (21): App(), LoadingSkeleton(), AuthForm(), useBagStore, useDocumentTitle(), FeatureDetailPage(), LoginPage(), NotFoundPage() (+13 more)

### Community 2 - "dependencies"
Cohesion: 0.09
Nodes (20): dependencies, @hookform/resolvers@latest, lucide-react@latest, react@^19.0.0, react-dom@^19.0.0, react-hook-form@latest, react-router-dom@^7.0.0, tailwindcss@latest (+12 more)

### Community 3 - "SiteHeader.tsx"
Cohesion: 0.20
Nodes (11): react, react-router-dom, MainNavigation(), MobileDrawer(), navigationItems, NavigationScroll(), policies, SiteFooter() (+3 more)

### Community 4 - "products.ts"
Cohesion: 0.18
Nodes (3): features, heroSlides, FeatureDetail

### Community 5 - "react-router-dom"
Cohesion: 0.12
Nodes (18): SectionHeading(), HeroCarousel(), EnquirySection(), AboutSection(), milestones, ContactSection(), ProductSection(), StorySection() (+10 more)

### Community 6 - "UtilityBar.tsx"
Cohesion: 0.18
Nodes (15): zustand@latest, lucide-react, zustand, UtilityBar(), BagDrawer(), BagState, ProtectedRoute(), AuthState (+7 more)

### Community 7 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowSyntheticDefaultImports, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, jsx, lib, module (+8 more)

### Community 8 - "contact.mjs"
Cohesion: 0.21
Nodes (11): attempts, contact(), reply(), schema, @tailwindcss/vite, vite, @vitejs/plugin-react, configurePreviewServer() (+3 more)

### Community 9 - "compilerOptions"
Cohesion: 0.25
Nodes (7): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, skipLibCheck, include

### Community 10 - "Smith Design Studio"
Cohesion: 0.50
Nodes (3): Commands, Contact email, Smith Design Studio

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-router-dom` connect `SiteHeader.tsx` to `package.json`, `AppRoutes.tsx`, `dependencies`, `products.ts`, `react-router-dom`, `UtilityBar.tsx`, `EnquirySection.tsx`?**
  _High betweenness centrality (0.226) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08067226890756303 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `UtilityBar.tsx` to `package.json`, `AppRoutes.tsx`, `dependencies`, `SiteHeader.tsx`, `products.ts`, `react-router-dom`, `EnquirySection.tsx`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Should `AppRoutes.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14919354838709678 - nodes in this community are weakly interconnected._
- **Why does `react` connect `SiteHeader.tsx` to `package.json`, `AppRoutes.tsx`, `dependencies`, `products.ts`, `react-router-dom`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.09420289855072464 - nodes in this community are weakly interconnected._
- **Should `react-router-dom` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._