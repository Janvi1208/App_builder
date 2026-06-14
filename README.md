# App Graph Builder

A responsive "App Graph Builder" UI built with React, ReactFlow, TanStack Query, and Zustand.

## Setup Instructions

```bash
npm install
npm run dev       # Start dev server at http://localhost:5173
npm run build     # Production build
npm run preview   # Preview production build
npm run lint      # ESLint
npm run typecheck # TypeScript strict check
```

## Key Decisions

- **Mock API**: Simple `setTimeout`-based Promise wrappers in `/src/mocks/api.ts` — no external service worker needed, ~10% random error rate to demonstrate error/retry UI.
- **Zustand**: Minimal store (`selectedAppId`, `selectedNodeId`, `isMobilePanelOpen`, `activeInspectorTab`). Node data lives in ReactFlow state; Zustand only holds UI state.
- **TanStack Query**: `useApps` and `useGraph(appId)` hooks with stale-time caching. Changing apps triggers a new `queryKey`, auto-refetching the graph.
- **ReactFlow**: Custom `serviceNode` type renders rich cards. Delete/Backspace handled via `onKeyDown` on the canvas wrapper. `fitView` is exposed via a `ref` callback to the `TopBar`.
- **Responsive**: Right panel is a fixed slide-over drawer on `< lg` screens, controlled by `isMobilePanelOpen` in Zustand.

## Known Limitations

- No persistence — edits to node names/sliders reset on app switch.
- Edge creation via drag is supported but not styled as a creation affordance.
- The ~10% API error simulation can occasionally fire on first load; hit "Retry".
