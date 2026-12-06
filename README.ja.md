<h1 align="center"><img src="assets/readme/header.png" alt="Soft Dashboard UI" width="100%"></h1>

<p align="center">ダッシュボードの情報配置を決め、細いナビ、見やすい指標、期間切り替えやタスク操作まで実装するCodexスキルです。</p>

<p align="center">
  <a href="https://github.com/Sunwood-ai-labs/soft-dashboard-ui/actions/workflows/checks-and-pages.yml"><img src="https://github.com/Sunwood-ai-labs/soft-dashboard-ui/actions/workflows/checks-and-pages.yml/badge.svg?branch=main" alt="GitHub Actions"></a>
  <a href="https://github.com/Sunwood-ai-labs/soft-dashboard-ui/releases/latest"><img src="https://img.shields.io/github/v/release/Sunwood-ai-labs/soft-dashboard-ui" alt="Latest release"></a>
  <a href="https://github.com/Sunwood-ai-labs/soft-dashboard-ui/blob/main/LICENSE"><img src="https://img.shields.io/github/license/Sunwood-ai-labs/soft-dashboard-ui" alt="MIT License"></a>
</p>

<p align="center">
  <a href="README.md"><img src="https://img.shields.io/badge/English-465954" alt="English"></a>
  <a href="README.ja.md"><img src="https://img.shields.io/badge/%E6%97%A5%E6%9C%AC%E8%AA%9E-465954" alt="日本語"></a>
  <a href="https://sunwood-ai-labs.github.io/soft-dashboard-ui/"><img src="https://img.shields.io/badge/%E6%93%8D%E4%BD%9C%E3%81%A7%E3%81%8D%E3%82%8B%E3%83%87%E3%83%A2-22604F" alt="操作できるデモ"></a>
</p>

## 含まれるもの

- 面の重なり、余白、書体、色、データの階層を定めた再利用可能なビジュアルシステム。
- フィルター、進捗表示、期間切り替え、コンパクトな状態サマリーのためのレイアウトと操作指針。
- ブラウザーで動く日本語・英語のサンプルダッシュボード。
- ビジュアルの判断と実装上の注意点をまとめたリファレンス。

スキル本体は `skills/soft-dashboard-ui/SKILL.md` にあります。関連ファイルは次の場所にまとまっています。

| パス | 役割 |
| --- | --- |
| `skills/soft-dashboard-ui/SKILL.md` | Codexスキルの本体 |
| `skills/soft-dashboard-ui/agents/openai.yaml` | エージェント用メタデータ |
| `skills/soft-dashboard-ui/assets/dashboard.html` | オリジナルのサンプルダッシュボード |
| `skills/soft-dashboard-ui/references/reference-to-ui.md` | ビジュアルリファレンスと実装メモ |

## スキルをインストールする

### プロジェクト単位（推奨）

プロジェクトのディレクトリで次を実行します。

```bash
gh skill install Sunwood-ai-labs/soft-dashboard-ui soft-dashboard-ui --agent codex --scope project
```

現在のプロジェクトの `.agents/skills/soft-dashboard-ui/` にインストールされます。

### 手動インストール

[リリースZIP](https://github.com/Sunwood-ai-labs/soft-dashboard-ui/releases/latest/download/soft-dashboard-ui.zip) をダウンロードし、アーカイブ直下の `soft-dashboard-ui/` フォルダーを次のどちらかへ展開します。

- `.agents/skills/soft-dashboard-ui/`：1つのプロジェクトだけで使う場合。
- `~/.agents/skills/soft-dashboard-ui/`：ユーザー単位で使う場合。

インストール後のフォルダー直下に `SKILL.md` があることを確認してください。リリースZIPでも、アーカイブ直下にこのフォルダーが維持されます。

## Codexで使う

インストール後、ダッシュボードの作業でSoft Dashboard UIスキルを使うようCodexに伝えます。

```text
$soft-dashboard-ui を使って、このプロジェクトの週間進捗ダッシュボードを設計してください。
```

スキルはビジュアルのルールと実装の指針を提供します。データ、ルーティング、アプリケーションの動作は各プロジェクトで用意します。

## デモ

GitHub Pagesのデモは [sunwood-ai-labs.github.io/soft-dashboard-ui](https://sunwood-ai-labs.github.io/soft-dashboard-ui/) で確認できます。オリジナルの日本語サンプルプロジェクトで、次の要素を含みます。

- 週次表示と直近4週間の表示切り替え
- タスクの絞り込み
- 進捗サマリー
- ブラウザー内に保存する完了状態

現在のデモはリンク先で確認してください。

### PC版

<img src="assets/readme/demo-desktop.png" alt="PC版。左ナビの横に進捗と指標、下段にタスクとグラフを並べたダッシュボード。" width="100%">

### スマホ版

<img src="assets/readme/demo-mobile.png" alt="スマホ版。上部ナビの下に進捗、指標、タスク、グラフが縦に並ぶダッシュボード。" width="390">

公開デモの初期表示をChromiumで撮影しました。表示幅はPC版1440px、スマホ表示390pxです。

## 開発とテスト

READMEテストはPython 3.10以上だけで実行できます。チェックアウト先の親フォルダーから実行する場合は次のコマンドを使います。

```bash
python soft-dashboard-ui/scripts/test_readme.py
```

別の場所からは、`test_readme.py` の絶対パスを指定できます。リポジトリ内では `npm run test:readme` も使えます。以下のブラウザーテストはリポジトリのルートで実行します。

```bash
npm ci
npx playwright install chromium
npm test
```

## ビジュアルの参考

柔らかな色調は、[JoshによるXの元投稿](https://x.com/uiuxjosh/status/2129113211160969489)をビジュアルの参考にしています。投稿は参考情報のみで、リポジトリ内のサンプルUIとコードはオリジナルです。

## ライセンス

[MIT License](LICENSE)で公開します。
