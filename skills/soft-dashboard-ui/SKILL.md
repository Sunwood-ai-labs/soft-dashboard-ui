---
name: soft-dashboard-ui
description: Design and implement dashboards and planners with soft surfaces, compact navigation, clear metric hierarchy, and useful interactions. Use for polished admin screens, light analytics UIs, project dashboards, or requests for 淡いレイヤー・細いナビのおしゃれな管理画面.
license: MIT
---

# Soft Dashboard UI

## Decide what the user should notice first

- Identify the main question and the action it leads to. Put progress beside the next tasks, a trend beside its breakdown, or a calendar beside its to-do list.
- On wide screens, give the work area room and keep navigation narrow. Give icon links usable names. Stack the main panels when their contents would become cramped, and put navigation above the content on phone widths.
- Use [reference-to-UI.md](references/reference-to-ui.md) when comparing the original reference or choosing between a project dashboard, analytics layout, and planner. Adapt the underlying layout to the task and make the screen distinct from the reference.

## Build the surfaces and states

- Start with a cool, light canvas, a bright work surface, and subtle boundaries. A translucent outer layer can introduce depth. Keep dense content on a surface with enough contrast.
- Save the strongest color for the main metric, selection, and the current data point. Use labels or shapes as additional state cues. Use tabular numerals, clear units, and explicit periods where they help comparison.
- Use the project’s existing design tokens or define shared values for the canvas, text, borders, accent, radius, and spacing. Give interactive controls visible focus and selected states, and make their results observable.

## Implement and verify

- In an existing app, keep its data model, components, and state management. For a standalone prototype, copy [the bilingual single-file dashboard](assets/dashboard.html). Japanese is the default. Open it with `?lang=en` for US English, or choose English in the UI. Keep project copy, task wording, date formats, and accessible names current in both locales. Adapt the periods, task fixtures, and storage key to the project. Use stable task IDs across languages and label fictional data visibly.
- The starter demonstrates project tracking with a week and rolling four-week view, task filtering, and browser-local completion. Give a planner an actual date-to-task relationship and give an analytics view data series with meaningful units.
- When documenting both languages, show the matching locale in the demo URL, hero image, and desktop and mobile screenshots of each README.
- Check the real browser at desktop and phone widths. Inspect clipping, long labels, units, and focus. Complete a task and confirm the relevant metrics and chart update. Reload to verify any state the product promises to retain.
