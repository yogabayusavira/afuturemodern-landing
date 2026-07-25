# Graph Report - afuturemodern-landing  (2026-07-25)

## Corpus Check
- 27 files · ~1,567,979 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 196 nodes · 193 edges · 20 communities (17 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9b7930f0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]
- [[_COMMUNITY_Community 4|Community 4]]
- [[_COMMUNITY_Community 5|Community 5]]
- [[_COMMUNITY_Community 6|Community 6]]
- [[_COMMUNITY_Community 7|Community 7]]
- [[_COMMUNITY_Community 8|Community 8]]
- [[_COMMUNITY_Community 9|Community 9]]
- [[_COMMUNITY_Community 10|Community 10]]
- [[_COMMUNITY_Community 11|Community 11]]
- [[_COMMUNITY_Community 12|Community 12]]
- [[_COMMUNITY_Community 13|Community 13]]
- [[_COMMUNITY_Community 16|Community 16]]
- [[_COMMUNITY_Community 17|Community 17]]
- [[_COMMUNITY_Community 18|Community 18]]

## God Nodes (most connected - your core abstractions)
1. `AFuture Modern Knowledge Base` - 24 edges
2. `compilerOptions` - 18 edges
3. `compilerOptions` - 16 edges
4. `6b9895cc-9bd2-4987-8fc6-f482c91b6ca2 implementation handoff` - 14 edges
5. `scripts` - 9 edges
6. `Ponytail` - 8 edges
7. `Getting Started` - 5 edges
8. `ProjectModal()` - 3 edges
9. `TalentModal()` - 3 edges
10. `PortfolioItem` - 3 edges

## Surprising Connections (you probably didn't know these)
- `Props` --references--> `PortfolioItem`  [EXTRACTED]
  src/components/ExperimentShowcase.tsx → src/data/portfolio.ts
- `ProjectModal()` --calls--> `useProjectFormStore()`  [EXTRACTED]
  src/components/ProjectModal.tsx → src/hooks/useProjectFormStore.ts
- `TalentModal()` --calls--> `useTalentFormStore()`  [EXTRACTED]
  src/components/TalentModal.tsx → src/hooks/useTalentFormStore.ts

## Import Cycles
- None detected.

## Communities (20 total, 3 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.08
Nodes (24): Additional Venture Labor Terms, Advantages, AFuture Modern Knowledge Base, Brand, Values, and Strategic Direction, Comparison With Upwork, Fiverr, and Similar Platforms, Cooperative Structure and Venture Labor OS, Direct Labor versus Administration, Executive Summary (+16 more)

### Community 1 - "Community 1"
Cohesion: 0.17
Nodes (11): devDependencies, @types/react, @types/react-dom, typescript, @vercel/toolbar, vite, @vitejs/plugin-react, name (+3 more)

### Community 2 - "Community 2"
Cohesion: 0.15
Nodes (10): ScrollCueProps, PILLARS, TalentModal(), TalentModalProps, wordCount(), defaultData, storedData, TalentFormData (+2 more)

### Community 3 - "Community 3"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, isolatedModules, jsx, lib, module, moduleDetection, moduleResolution (+11 more)

### Community 4 - "Community 4"
Cohesion: 0.14
Nodes (12): ENGAGEMENT_LENGTHS, PILLARS, ProjectModal(), ProjectModalProps, TagInputProps, wordCount(), WORK_ARRANGEMENTS, defaultData (+4 more)

### Community 5 - "Community 5"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, isolatedModules, lib, module, moduleDetection, moduleResolution, noEmit (+9 more)

### Community 6 - "Community 6"
Cohesion: 0.13
Nodes (14): 6b9895cc-9bd2-4987-8fc6-f482c91b6ca2 implementation handoff, Assets and supporting files, Brand Colors, CJX-ready UX contract, Coding checklist for AI tools, Color and brand contract, Design fidelity contract, Entry points (+6 more)

### Community 7 - "Community 7"
Cohesion: 0.18
Nodes (10): Deployment, Environment variables, Getting Started, Install, Prerequisites, Project Structure, Run (dev), Scripts (+2 more)

### Community 8 - "Community 8"
Cohesion: 0.22
Nodes (8): Boundaries, Intensity, Output, Persistence, Ponytail, Rules, The ladder, When NOT to be lazy

### Community 9 - "Community 9"
Cohesion: 0.23
Nodes (6): ExperimentShowcase(), Props, bentoItems, experimentItems, PortfolioItem, portfolioItems

### Community 10 - "Community 10"
Cohesion: 0.33
Nodes (5): app, __dirname, __filename, resend, upload

### Community 16 - "Community 16"
Cohesion: 0.20
Nodes (10): dependencies, concurrently, cors, dotenv, express, gsap, multer, react (+2 more)

### Community 17 - "Community 17"
Cohesion: 0.22
Nodes (9): scripts, build, dev, dev:client, dev:server, prebuild, preview, start (+1 more)

### Community 18 - "Community 18"
Cohesion: 0.50
Nodes (3): builds, routes, version

## Knowledge Gaps
- **142 isolated node(s):** `name`, `private`, `version`, `type`, `dev` (+137 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `dependencies` connect `Community 16` to `Community 1`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Why does `scripts` connect `Community 17` to `Community 1`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **What connects `name`, `private`, `version` to the rest of the system?**
  _142 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.14705882352941177 - nodes in this community are weakly interconnected._
- **Should `Community 3` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `Community 4` be split into smaller, more focused modules?**
  _Cohesion score 0.13725490196078433 - nodes in this community are weakly interconnected._