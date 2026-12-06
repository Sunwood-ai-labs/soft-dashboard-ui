# Soft Dashboard UI

[English](README.md) | [日本語](README.ja.md)

落ち着いた面、明快な情報階層、控えめな操作感を組み合わせたダッシュボードを作るためのCodexスキルです。

[リポジトリ](https://github.com/Sunwood-ai-labs/soft-dashboard-ui) · [デモ](https://sunwood-ai-labs.github.io/soft-dashboard-ui/) · MIT

## 含まれるもの

- 面の重なり、余白、書体、色、データの階層を定めた再利用可能なビジュアルシステム。
- フィルター、進捗表示、期間切り替え、コンパクトな状態サマリーのためのレイアウトと操作指針。
- ブラウザーで動く日本語のサンプルダッシュボード。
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

## 開発とテスト

リポジトリのルートで次を実行します。

```bash
npm ci
npx playwright install chromium
npm test
```

## ビジュアルの参考

柔らかな色調は、[JoshによるXの元投稿](https://x.com/uiuxjosh/status/2129113211160969489)をビジュアルの参考にしています。投稿は参考情報のみで、リポジトリ内のサンプルUIとコードはオリジナルです。

## ライセンス

[MIT License](LICENSE)で公開します。
