<h1 align="center"><img src="assets/readme/en/header.png" alt="Soft Dashboard UI" width="100%"></h1>

<p align="center">A Codex skill for designing and implementing dashboards with soft surfaces, compact navigation, clear metrics, and working filters.</p>

<p align="center">
  <a href="https://github.com/Sunwood-ai-labs/soft-dashboard-ui/actions/workflows/checks-and-pages.yml"><img src="https://github.com/Sunwood-ai-labs/soft-dashboard-ui/actions/workflows/checks-and-pages.yml/badge.svg?branch=main" alt="GitHub Actions"></a>
  <a href="https://github.com/Sunwood-ai-labs/soft-dashboard-ui/releases/latest"><img src="https://img.shields.io/github/v/release/Sunwood-ai-labs/soft-dashboard-ui" alt="Latest release"></a>
  <a href="https://github.com/Sunwood-ai-labs/soft-dashboard-ui/blob/main/LICENSE"><img src="https://img.shields.io/github/license/Sunwood-ai-labs/soft-dashboard-ui" alt="MIT License"></a>
</p>

<p align="center">
  <a href="README.md"><img src="https://img.shields.io/badge/English-465954" alt="English"></a>
  <a href="README.ja.md"><img src="https://img.shields.io/badge/%E6%97%A5%E6%9C%AC%E8%AA%9E-465954" alt="日本語"></a>
  <a href="https://sunwood-ai-labs.github.io/soft-dashboard-ui/en/"><img src="https://img.shields.io/badge/Open%20the%20live%20demo-22604F" alt="Open the live demo"></a>
</p>

## What it includes

- A reusable visual system for soft dashboard surfaces, spacing, type, color, and data hierarchy.
- Layout and interaction guidance for filters, progress views, date ranges, and compact status summaries.
- An interactive sample dashboard in US English and Japanese.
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

The GitHub Pages demo is available at [sunwood-ai-labs.github.io/soft-dashboard-ui](https://sunwood-ai-labs.github.io/soft-dashboard-ui/en/). It is an original English-language sample project dashboard with:

- week and rolling-four-week views,
- task filtering,
- progress summaries, and
- completion state stored in the browser.

Check the live page for the current demo.

### Desktop

<img src="assets/readme/en/demo-desktop.png" alt="Desktop dashboard with a left navigation rail, progress metrics, a task list, and a chart." width="100%">

### Mobile

<img src="assets/readme/en/demo-mobile.png" alt="Mobile dashboard with top navigation and a single-column stack of metrics, tasks, and the chart." width="390">

Both images show the live demo’s initial state in Chromium, at a desktop width of 1440 px and an emulated mobile width of 390 px.

## Develop and test

The README check only requires Python 3.10 or later. From the parent directory of the checkout, run:

```bash
python soft-dashboard-ui/scripts/test_readme.py
```

Use the absolute path to `test_readme.py` to run it from elsewhere. Inside the repository, `npm run test:readme` is also available. Run the browser tests below from the repository root.

```bash
npm ci
npx playwright install chromium
npm test
```

## Visual reference

The soft-toned direction is informed by [Josh's original X post](https://x.com/uiuxjosh/status/2129113211160969489). The post is visual inspiration only; the sample UI and code in this repository are original.

## License

Released under the [MIT License](LICENSE).
