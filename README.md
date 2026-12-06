# Soft Dashboard UI

[English](README.md) | [日本語](README.ja.md)

A Codex skill for building calm, data-first dashboards with soft surfaces, clear hierarchy, and restrained interaction.

[Repository](https://github.com/Sunwood-ai-labs/soft-dashboard-ui) · [Demo](https://sunwood-ai-labs.github.io/soft-dashboard-ui/) · MIT

## What it includes

- A reusable visual system for soft dashboard surfaces, spacing, type, color, and data hierarchy.
- Layout and interaction guidance for filters, progress views, date ranges, and compact status summaries.
- A Japanese sample dashboard that demonstrates the system in a real browser page.
- Reference material that explains the visual decisions behind the skill.

The skill lives at `skills/soft-dashboard-ui/SKILL.md`. The repository keeps the supporting files beside it:

| Path | Purpose |
| --- | --- |
| `skills/soft-dashboard-ui/SKILL.md` | Core Codex skill instructions |
| `skills/soft-dashboard-ui/agents/openai.yaml` | Agent metadata |
| `skills/soft-dashboard-ui/assets/dashboard.html` | Original sample dashboard |
| `skills/soft-dashboard-ui/references/reference-to-ui.md` | Visual reference and implementation notes |

## Install the skill

### Project scope (recommended)

Run this command from your project directory:

```bash
gh skill install Sunwood-ai-labs/soft-dashboard-ui soft-dashboard-ui --agent codex --scope project
```

This installs the skill under `.agents/skills/soft-dashboard-ui/` for the current project.

### Manual install

Download the [release ZIP](https://github.com/Sunwood-ai-labs/soft-dashboard-ui/releases/latest/download/soft-dashboard-ui.zip) and extract the `soft-dashboard-ui/` folder from the archive root to one of these locations:

- `.agents/skills/soft-dashboard-ui/` for one project.
- `~/.agents/skills/soft-dashboard-ui/` for your user account.

The installed folder must contain `SKILL.md` at its top level. The release ZIP preserves that folder at the archive root.

## Use it with Codex

After installation, ask Codex to apply the Soft Dashboard UI skill to a dashboard task. For example:

```text
Use $soft-dashboard-ui to design a weekly progress dashboard for this project.
```

The skill provides the visual rules and implementation guidance. Your project remains responsible for its data, routing, and application behavior.

## Demo

The GitHub Pages demo is available at [sunwood-ai-labs.github.io/soft-dashboard-ui](https://sunwood-ai-labs.github.io/soft-dashboard-ui/). It is an original Japanese sample project dashboard with:

- week and rolling-four-week views,
- task filtering,
- progress summaries, and
- completion state stored in the browser.

Check the live page for the current demo.

## Develop and test

From the repository root:

```bash
npm ci
npx playwright install chromium
npm test
```

## Visual reference

The soft-toned direction is informed by [Josh's original X post](https://x.com/uiuxjosh/status/2129113211160969489). The post is visual inspiration only; the sample UI and code in this repository are original.

## License

Released under the [MIT License](LICENSE).
