# Graph Report - code2  (2027-01-01)

## Corpus Check
- 61 files · ~9,734 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 17 file(s) not represented in the graph (top: (none) 15, .example 1, .jsonc 1)

## Summary
- 253 nodes · 503 edges · 17 communities (12 shown, 5 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6606410b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- AppRoutes.tsx
- dependencies
- SiteHeader.tsx
- products.ts
- react-router-dom
- UtilityBar.tsx
- compilerOptions
- contact-worker.test.mjs
- compilerOptions
- Smith Design Studio
- tsconfig.json
- AGENTS.md
- scripts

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

## Communities (17 total, 5 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.07
Nodes (40): attempts, contact(), reply(), schema, zod@latest, devDependencies, eslint@latest, @eslint/js@latest (+32 more)

### Community 1 - "AppRoutes.tsx"
Cohesion: 0.13
Nodes (22): App(), LoadingSkeleton(), AuthForm(), FormValues, schema, useDocumentTitle(), AboutPage(), FeatureDetailPage() (+14 more)

### Community 2 - "dependencies"
Cohesion: 0.11
Nodes (16): dependencies, @hookform/resolvers@latest, lucide-react@latest, react@^19.0.0, react-dom@^19.0.0, react-hook-form@latest, react-router-dom@^7.0.0, tailwindcss@latest (+8 more)

### Community 3 - "SiteHeader.tsx"
Cohesion: 0.20
Nodes (11): react, react-router-dom, MainNavigation(), MobileDrawer(), navigationItems, NavigationScroll(), policies, SiteFooter() (+3 more)

### Community 4 - "products.ts"
Cohesion: 0.18
Nodes (3): features, heroSlides, FeatureDetail

### Community 5 - "react-router-dom"
Cohesion: 0.10
Nodes (18): SectionHeading(), HeroCarousel(), EnquirySection(), services, AboutSection(), milestones, ContactSection(), ProductSection() (+10 more)

### Community 6 - "UtilityBar.tsx"
Cohesion: 0.17
Nodes (17): zustand@latest, lucide-react, zustand, UtilityBar(), BagDrawer(), BagState, useBagStore, ProductDetailPage() (+9 more)

### Community 7 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowSyntheticDefaultImports, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, jsx, lib, module (+8 more)

### Community 8 - "contact-worker.test.mjs"
Cohesion: 0.28
Nodes (4): fetch(), reply(), schema, configured

### Community 9 - "compilerOptions"
Cohesion: 0.25
Nodes (7): compilerOptions, allowSyntheticDefaultImports, composite, module, moduleResolution, skipLibCheck, include

### Community 10 - "Smith Design Studio"
Cohesion: 0.40
Nodes (4): Cloudflare production, Commands, Contact email, Smith Design Studio

### Community 15 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, preview, typecheck

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-router-dom` connect `SiteHeader.tsx` to `package.json`, `AppRoutes.tsx`, `dependencies`, `products.ts`, `react-router-dom`, `UtilityBar.tsx`?**
  _High betweenness centrality (0.224) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06938020351526364 - nodes in this community are weakly interconnected._
- **Why does `zod` connect `package.json` to `AppRoutes.tsx`, `contact-worker.test.mjs`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Should `AppRoutes.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1319073083778966 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `UtilityBar.tsx` to `package.json`, `AppRoutes.tsx`, `dependencies`, `SiteHeader.tsx`, `products.ts`, `react-router-dom`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Should `react-router-dom` be split into smaller, more focused modules?**
  _Cohesion score 0.09815078236130868 - nodes in this community are weakly interconnected._