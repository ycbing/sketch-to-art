---
name: openclaw-ui-ops
description: OpenClaw-specific UI development workflow for multi-agent frontend tasks. Use when building, refactoring, or reviewing UI code with OpenClaw's agent system.
---

# OpenClaw UI Operations

Leverage OpenClaw's agent orchestration, model routing, and session system for systematic frontend work.

## How to use

- `/openclaw-ui-ops`
  Load these patterns before starting UI work in an OpenClaw session.

- `/openclaw-ui-ops plan <task>`
  Plan a multi-agent UI task: break it into sub-tasks, assign model priorities, and estimate session overhead.

## Model routing

OpenClaw connects to 200+ models. Pick the right tier for each job:

- **Cheap / fast models** (e.g., Gemini Flash, Claude Haiku, GPT-4o-mini) for:
  - Quick linting, code review, and formatting passes
  - Component boilerplate generation
  - Small targeted refactors (renames, extractions, moves)
  - CSS/Tailwind token adjustments

- **Powerful / reasoning models** (e.g., Claude Opus, Gemini Ultra, DeepSeek R1) for:
  - Architecture decisions and component tree design
  - Complex state management logic
  - Accessibility audits with WCAG reasoning
  - Performance optimization with root-cause analysis
  - Design-system-level decisions (spacing scales, color tokens)

```markdown
// Example: cheap model for a color tweak
openclaw pick-model cheap
> "Change the primary button hover from blue-600 to blue-700"
```

```markdown
// Example: powerful model for a form system
openclaw pick-model powerful
> "Design a reusable form system with validation, error states, and async submit"
```

## Sub-agent orchestration

Break complex UI tasks into parallel sub-agents. Each sub-agent owns one concern:

### Pattern: design → build → audit → polish

```
main session
├── Agent 1: Design review
│   → Spawn with powerful model
│   → Review mockup or spec for spacing, hierarchy, color
│   → Output: structured design brief
│
├── Agent 2: Component implementation
│   → Spawn with cheap or fast model
│   → Build the component from the design brief
│   → Output: TSX component file
│
├── Agent 3: Accessibility audit
│   → Spawn with powerful model
│   → Review component against WCAG 2.2
│   → Output: fix list
│
└── Agent 4: Polish pass
    → Spawn with fast model
    → Apply a11y fixes, add transitions, clean up
    → Output: final component
```

### Pattern: split by route/page

For multi-page apps, spawn one sub-agent per page/route:

```
main session (app shell + routing)
├── Sub-agent /dashboard  — dashboard page
├── Sub-agent /settings   — settings page
├── Sub-agent /profile    — profile page
└── Sub-agent /checkout   — checkout flow
```

Each sub-agent:
- Receives the shared design system tokens (colors, spacing, typography)
- Works independently on its page
- Reports back its output and file list
- Main session does final consistency check

## Session management

### Context budgeting

OpenClaw sessions have finite context. Optimize for UI work:

1. **Seed with design tokens** at session start — share tokens via file or memory
2. **Use session memory** for cross-UI decisions (color palettes, component hierarchy)
3. **Close and reopen** for completely new UI tasks (prevents context pollution)
4. **Use sub-agents** for heavy computation — they get fresh context

### File operations

- Use `read` to load existing component files
- Use `edit` for surgical changes (prefer minimal diffs)
- Use `write` only for new files or complete rewrites
- After a batch of edits, trigger `openclaw review` to lint the diff

## MCP integration

When MCP tools are available, use them for:

- **Figma MCP**: Load design tokens, export component specs, compare implementation to design
- **Supabase MCP**: Check database schema when building data-bound UI (forms, lists)
- **Browser MCP**: Live-preview the UI and take screenshots for visual comparison
- **Image generation MCP**: Generate placeholder images, icons, or hero graphics

```markdown
// Example: load Figma tokens
openclaw mcp figma get-tokens
// → Imports color, spacing, and typography tokens into the session
```

## Quality gates

Before marking UI work complete, run these checks:

1. [ ] **Visual**: spacing consistent, hierarchy clear, no orphans/widows
2. [ ] **Accessibility**: keyboard navigable, adequate contrast, screen-reader labels
3. [ ] **Responsive**: test at 320px, 768px, 1024px, 1440px
4. [ ] **Performance**: no layout-triggering animations, compositor-only properties
5. [ ] **Motion**: prefers-reduced-motion respected, durations under 200ms for feedback
6. [ ] **Code**: no unused imports, proper TypeScript types, export all public components

Use a dedicated sub-agent for each gate to parallelize.

## Integration with other skills

OpenClaw can load multiple skills in the same session. Layer them deliberately:

```
Primary skill: baseline-ui        → Basic UI constraints
Stack skill:  shadcn (shadcn-ui)  → Component primitives
Quality:      fixing-accessibility → WCAG compliance
Motion:       improve-animations   → Animation review (Emil Kowalski)
```

Load only the skills needed for the current task — too many can conflict or bloat context.
