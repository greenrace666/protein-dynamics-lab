# Graph Report - protein-dynamics-lab  (2026-12-01)

## Corpus Check
- 100 files · ~32,627 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .lock 1, .toml 1)

## Summary
- 764 nodes · 1625 edges · 56 communities (38 shown, 18 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 41 edges (avg confidence: 0.82)
- Token cost: 86,914 input · 0 output

## Graph Freshness
- Built from commit: `cbf418b9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Radix UI Component Library
- shadcn Base Components
- Form & Layout Primitives
- dependencies
- Site Footer & Lab Logo
- class-variance-authority
- lenis
- Dev Tooling Config
- Command Search Palette
- Research Figures & Science
- pageHead
- TanStack Router Tree
- TypeScript Config
- SSR Error Handling
- package.json
- Form Input Primitives
- React Hook Form Wiring
- Docs: Design Brief & Rules
- shadcn Components Config
- Menubar Components
- ESLint Tooling
- Recharts Chart Primitives
- Protein Folding Game
- team.tsx
- Research Theme Data
- Mol* 3D Viewer
- Select Components
- Drawer Components
- alert-dialog.tsx
- Sheet & Sidebar
- footer.tsx
- NPM Scripts
- Lovable AI Gateway Types
- navigation-menu.tsx
- publications.tsx
- Vitest Config
- breadcrumb.tsx
- overrides
- avatar.tsx
- @radix-ui/react-aspect-ratio
- @radix-ui/react-collapsible
- @radix-ui/react-alert-dialog
- @radix-ui/react-avatar
- Popover Package
- Progress Package
- @radix-ui/react-radio-group
- react-day-picker
- react-dom@^19.3.1
- @radix-ui/react-tabs
- Akhilesh Portrait
- Dulal Portrait
- @radix-ui/react-toggle-group
- tailwindcss@^4.3.5
- @radix-ui/react-tooltip
- @tanstack/router-plugin@1.168.43

## God Nodes (most connected - your core abstractions)
1. `cn()` - 220 edges
2. `react` - 58 edges
3. `lucide-react` - 34 edges
4. `compilerOptions` - 22 edges
5. `Button` - 19 edges
6. `@tanstack/react-router` - 19 edges
7. `SectionTitle()` - 18 edges
8. `Reveal()` - 17 edges
9. `pageHead()` - 17 edges
10. `Doodle()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `Protein Trajectory Motif` --semantically_similar_to--> `His-64 Proton Shuttle Residue`  [INFERRED] [semantically similar]
  public/favicon.svg → src/assets/fig-his64.jpg
- `CA IX Glycosylation Free-Energy-Landscape Paper (bioRxiv, open access)` --conceptually_related_to--> `Srabani Taraphder (PI)`  [INFERRED]
  docs/RESEARCH_IMAGES.md → README.md
- `llms.txt Site Map for LLM Crawlers` --conceptually_related_to--> `TanStack Start File-Based Routing Conventions`  [INFERRED]
  public/llms.txt → src/routes/README.md
- `"Ask the Lab" AI Assistant` --conceptually_related_to--> `AI-Native Searchable and LLM-Readable Site`  [INFERRED]
  .lovable/plan/visual-direction-2026-11-30.md → README.md
- `In-Browser Protein-Folding Mini-Game (Foldit Alternative)` --conceptually_related_to--> `Protein Dynamics Lab Website Brief`  [EXTRACTED]
  .lovable/plan/visual-direction-2026-11-30.md → README.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Research Figure Provenance and Open Questions** — docs_research_images_research_figure_slots, docs_research_images_ca_ix_glycosylation_paper, docs_research_images_confined_water_theme_mismatch [EXTRACTED 1.00]
- **Water Network Reshaping by Extended Glycan Chains** — src_assets_fig_glywater_water_network, src_assets_fig_glywater_extended_glycan, src_assets_fig_glywater_active_site_water_network, src_assets_fig_his64_his_64_proton_shuttle_residue [INFERRED 0.75]
- **AI-Native and Machine-Readable Web Presence** — readme_ai_native_site, lovable_plan_visual_direction_2026_11_30_ask_the_lab_assistant, lovable_plan_visual_direction_2026_11_30_typed_data_content_layer, public_llms_lab_site_map, public_robots_crawler_policy [INFERRED 0.85]
- **Website Visual and Technical Plan** — lovable_plan_visual_direction_2026_11_30_molecular_depth, readme_group_photo_parallax_hero, readme_molstar_6fe2_catalytic_site, readme_modern_frontend_stack, lovable_plan_visual_direction_2026_11_30_foldit_minigame [INFERRED 0.85]
- **Glycan Conformations, Rare Backfolded States and Glu-106 H-Bonds** — src_assets_fig_glycan_conformations, src_assets_fig_rare_glycan_conformations, src_assets_fig_hbonds_hbond_count_table, src_assets_fig_glycan_backfolded_conformations, src_assets_fig_hbonds_glu_106_hbonding, src_assets_fig_rare_rare_backfolded_state [INFERRED 0.85]
- **His-64 Conformational Sampling in Carbonic Anhydrase** — src_assets_fig_his64_proton_shuttle, src_assets_fig_fluct_his_64_fluctuations, src_assets_fig_fes_free_energy_profile, src_assets_fig_his64_his_64_proton_shuttle_residue, src_assets_fig_fluct_in_out_conformers [INFERRED 0.85]

## Communities (56 total, 18 thin omitted)

### Community 0 - "Radix UI Component Library"
Cohesion: 0.05
Nodes (52): lucide-react, react, AskAI(), askPrompt(), ASSISTANTS, CopyPageButton(), Msg, pageAsText() (+44 more)

### Community 1 - "shadcn Base Components"
Cohesion: 0.08
Nodes (39): AccordionContent, AccordionItem, AccordionTrigger, Card, CardContent, CardDescription, CardFooter, CardHeader (+31 more)

### Community 2 - "Form & Layout Primitives"
Cohesion: 0.07
Nodes (31): Input, Separator, SidebarContent, SidebarContext, SidebarContextProps, SidebarFooter, SidebarGroup, SidebarGroupAction (+23 more)

### Community 3 - "dependencies"
Cohesion: 0.06
Nodes (34): dependencies, class-variance-authority@^0.7.1, embla-carousel-react@^8.6.0, @hookform/resolvers@^5.9.2, input-otp@^1.5.0, lucide-react@^0.575.0, motion@^14.14.0, @radix-ui/react-accordion@^1.3.1 (+26 more)

### Community 4 - "Site Footer & Lab Logo"
Cohesion: 0.15
Nodes (9): answerQuestion(), siteContext(), Publication, publications, COURSES, LAB, MEMBERS, PI (+1 more)

### Community 5 - "class-variance-authority"
Cohesion: 0.16
Nodes (13): class-variance-authority, Alert, AlertDescription, AlertTitle, alertVariants, Badge(), BadgeProps, badgeVariants (+5 more)

### Community 7 - "Dev Tooling Config"
Cohesion: 0.07
Nodes (27): devDependencies, eslint@^9.39.5, eslint-config-prettier@^10.1.9, jsdom@^20.0.3, @lovable.dev/vite-tanstack-config@2.28.0, nitro@3.0.260603-beta, prettier@^3.10.1, @testing-library/jest-dom@^6.9.1 (+19 more)

### Community 8 - "Command Search Palette"
Cohesion: 0.14
Nodes (21): cmdk@^1.1.1, @radix-ui/react-dialog@^1.3.1, cmdk, @radix-ui/react-dialog, openAsk(), CommandSearch(), Command, CommandDialog() (+13 more)

### Community 9 - "Research Figures & Science"
Cohesion: 0.10
Nodes (24): Lab Logo Mark (favicon), Protein Trajectory Motif, Ball-and-Stick Molecular Model Hero Image, Ball-and-Stick Molecular Representation, Free Energy Profile and Kinetic Macrostates of His-64 Rotation Figure, His-64 Sidechain Rotation, Kinetic Macrostates, Chi-1 Sidechain Dihedral Angle (+16 more)

### Community 10 - "pageHead"
Cohesion: 0.19
Nodes (11): pageHead(), PDF, PHD, Route, Route, Route, Route, Route (+3 more)

### Community 11 - "TanStack Router Tree"
Cohesion: 0.08
Nodes (27): @tanstack/react-query@^5.108.4, @tanstack/react-query, @tanstack/react-router, getRouter(), Route, ContactRoute, FileRoutesByFullPath, FileRoutesById (+19 more)

### Community 12 - "TypeScript Config"
Cohesion: 0.08
Nodes (23): compilerOptions, allowImportingTsExtensions, exactOptionalPropertyTypes, jsx, lib, module, moduleResolution, noEmit (+15 more)

### Community 13 - "SSR Error Handling"
Cohesion: 0.11
Nodes (20): @tanstack/react-start@1.168.61, zod@^4.6.7, @tanstack/react-start, zod, askLab, schema, consumeLastCapturedError(), describeError() (+12 more)

### Community 14 - "package.json"
Cohesion: 0.10
Nodes (20): clsx@^2.1.1, date-fns@^4.4.0, @radix-ui/react-dropdown-menu@^2.2.1, @radix-ui/react-hover-card@^1.2.1, @radix-ui/react-switch@^1.4.1, react-resizable-panels@^4.27.0, sonner@^2.0.8, tailwind-merge@^3.7.1 (+12 more)

### Community 15 - "Form Input Primitives"
Cohesion: 0.08
Nodes (15): HoverCardContent, InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot, PopoverContent, Progress, RadioGroup (+7 more)

### Community 16 - "React Hook Form Wiring"
Cohesion: 0.13
Nodes (18): @radix-ui/react-label@^2.1.17, @radix-ui/react-slot@^1.5.0, react-hook-form@^7.92.0, @radix-ui/react-label, @radix-ui/react-slot, react-hook-form, FormControl, FormDescription (+10 more)

### Community 17 - "Docs: Design Brief & Rules"
Cohesion: 0.23
Nodes (16): AGENTS.md Bun Tooling Rule, CA IX Glycosylation Free-Energy-Landscape Paper (bioRxiv, open access), "Confined Water" Theme / Publication Topic Mismatch, Research Figure Slots and Source-Paper Plan, "Ask the Lab" AI Assistant, In-Browser Protein-Folding Mini-Game (Foldit Alternative), Molecular Depth Visual Direction Plan, "Proton" Mascot and Cartoon Markers (+8 more)

### Community 18 - "shadcn Components Config"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 19 - "Menubar Components"
Cohesion: 0.12
Nodes (11): Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarLabel, MenubarRadioItem, MenubarSeparator, MenubarShortcut() (+3 more)

### Community 20 - "ESLint Tooling"
Cohesion: 0.15
Nodes (12): @eslint/js@^9.39.5, eslint-plugin-prettier@^5.5.7, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.26, globals@^15.15.0, typescript-eslint@^8.74.0, @eslint/js, eslint-plugin-prettier (+4 more)

### Community 21 - "Recharts Chart Primitives"
Cohesion: 0.22
Nodes (12): recharts@^2.15.4, recharts, ChartConfig, ChartContainer, ChartContext, ChartContextProps, ChartLegendContent, ChartStyle() (+4 more)

### Community 22 - "Protein Folding Game"
Cohesion: 0.40
Nodes (10): FoldGame(), canPlace(), Cell, contacts(), energy(), freeNeighbours(), isAdjacent(), isValidPath() (+2 more)

### Community 23 - "team.tsx"
Cohesion: 0.21
Nodes (15): motion, HeroCarousel(), SLIDES, Doodle(), Reveal(), SectionTitle(), Member, Contact() (+7 more)

### Community 24 - "Research Theme Data"
Cohesion: 0.12
Nodes (9): Citation, CITATIONS, resolveCitation(), Theme, THEMES, Route, PIPE, Research() (+1 more)

### Community 25 - "Mol* 3D Viewer"
Cohesion: 0.23
Nodes (10): load(), MolstarViewer(), PdbePlugin, reduceClipping(), REDUCED_CLIPPING, Step, TOUR, Window (+2 more)

### Community 26 - "Select Components"
Cohesion: 0.24
Nodes (9): @radix-ui/react-select@^2.4.1, @radix-ui/react-select, SelectContent, SelectItem, SelectLabel, SelectScrollDownButton, SelectScrollUpButton, SelectSeparator (+1 more)

### Community 27 - "Drawer Components"
Cohesion: 0.22
Nodes (8): vaul@^1.1.2, vaul, DrawerContent, DrawerDescription, DrawerFooter(), DrawerHeader(), DrawerOverlay, DrawerTitle

### Community 28 - "alert-dialog.tsx"
Cohesion: 0.25
Nodes (8): AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter(), AlertDialogHeader(), AlertDialogOverlay, AlertDialogTitle

### Community 29 - "Sheet & Sidebar"
Cohesion: 0.31
Nodes (9): SheetContent, SheetContentProps, SheetDescription, SheetFooter(), SheetHeader(), SheetOverlay, SheetTitle, sheetVariants (+1 more)

### Community 30 - "footer.tsx"
Cohesion: 0.25
Nodes (7): SiteFooter(), LabLogo(), LABEL, MAP, SocialLink(), NAV, SocialKind

### Community 31 - "NPM Scripts"
Cohesion: 0.22
Nodes (9): scripts, build, build:dev, dev, format, lint, preview, test (+1 more)

### Community 32 - "Lovable AI Gateway Types"
Cohesion: 0.25
Nodes (6): @lovable.dev/ai-gateway@^0.1.18, @lovable.dev/ai-gateway, @lovable.dev/ai-gateway, GeneratedModelsBySurface, @lovable.dev/ai-gateway, GeneratedModelsBySurface

### Community 33 - "navigation-menu.tsx"
Cohesion: 0.24
Nodes (9): @radix-ui/react-navigation-menu@^1.4.1, @radix-ui/react-navigation-menu, NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle (+1 more)

### Community 34 - "publications.tsx"
Cohesion: 0.29
Nodes (6): LOGO, Pubs(), Route, S, TOPICS, TYPES

### Community 35 - "Vitest Config"
Cohesion: 0.33
Nodes (4): @vitejs/plugin-react@^5.2.0, vitest@^4.1.12, @vitejs/plugin-react, vitest

### Community 36 - "breadcrumb.tsx"
Cohesion: 0.25
Nodes (7): Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator()

### Community 37 - "overrides"
Cohesion: 0.67
Nodes (3): overrides, rolldown, shell-quote

### Community 38 - "avatar.tsx"
Cohesion: 0.50
Nodes (3): Avatar, AvatarFallback, AvatarImage

## Ambiguous Edges - Review These
- `AGENTS.md Bun Tooling Rule` → `Protein Dynamics Lab Website Brief`  [AMBIGUOUS]
  AGENTS.md · relation: conceptually_related_to

## Knowledge Gaps
- **8 isolated node(s):** `"Confined Water" Theme / Publication Topic Mismatch`, `"Proton" Mascot and Cartoon Markers`, `Akhilesh Jaiswar Portrait Photo`, `Dulal Mondal Portrait Photo`, `Active-Site Water Network` (+3 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 186 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `shadcn Base Components` to `Radix UI Component Library`, `navigation-menu.tsx`, `Form & Layout Primitives`, `breadcrumb.tsx`, `class-variance-authority`, `avatar.tsx`, `Command Search Palette`, `Form Input Primitives`, `React Hook Form Wiring`, `Menubar Components`, `Recharts Chart Primitives`, `Select Components`, `Drawer Components`, `alert-dialog.tsx`, `Sheet & Sidebar`?**
  _High betweenness centrality (0.196) - this node is a cross-community bridge._
- **What connects `"Confined Water" Theme / Publication Topic Mismatch`, `"Proton" Mascot and Cartoon Markers`, `Akhilesh Jaiswar Portrait Photo` to the rest of the system?**
  _8 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Radix UI Component Library` be split into smaller, more focused modules?**
  _Cohesion score 0.05472837022132797 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Radix UI Component Library` to `shadcn Base Components`, `Form & Layout Primitives`, `dependencies`, `Site Footer & Lab Logo`, `class-variance-authority`, `Command Search Palette`, `package.json`, `Form Input Primitives`, `React Hook Form Wiring`, `Menubar Components`, `Recharts Chart Primitives`, `Protein Folding Game`, `team.tsx`, `Research Theme Data`, `Mol* 3D Viewer`, `Select Components`, `Drawer Components`, `alert-dialog.tsx`, `Sheet & Sidebar`, `navigation-menu.tsx`, `publications.tsx`, `breadcrumb.tsx`, `avatar.tsx`?**
  _High betweenness centrality (0.186) - this node is a cross-community bridge._
- **Should `shadcn Base Components` be split into smaller, more focused modules?**
  _Cohesion score 0.08282828282828283 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Radix UI Component Library` to `shadcn Base Components`, `navigation-menu.tsx`, `dependencies`, `breadcrumb.tsx`, `Form & Layout Primitives`, `Site Footer & Lab Logo`, `publications.tsx`, `Command Search Palette`, `pageHead`, `package.json`, `Form Input Primitives`, `Menubar Components`, `Protein Folding Game`, `team.tsx`, `Mol* 3D Viewer`, `Select Components`, `Sheet & Sidebar`, `footer.tsx`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `AGENTS.md Bun Tooling Rule` and `Protein Dynamics Lab Website Brief`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._