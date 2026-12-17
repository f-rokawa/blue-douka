# douka v0.2 for Tomos GitHub

## ファイル構成

- `theme.json`: Theme ID `douka-v02` / Version `0.2.0`
- `templates/layout.html`: 共通ナビ・フッター・SEO head
- `templates/home.html`: トップページ専用のバナー・本文・最新記事
- `templates/page.html`: 記事・固定ページ (GitHub版の `/all/` でも使用される場合があります)
- `templates/list.html`: 一般の一覧ページ
- `assets/style.css`: v0.2 の全体スタイルと記事一覧
- `assets/banner.jpg`: 仮バナー画像
- `assets/favicon.svg`: 仮アイコン

## 導入方法

1. このZIPファイルのまま、Tomos Theme Validatorで事前検証してください。
2. Tomos GitHub版管理画面の「テーマ」→「独自テーマの追加」からZIPを登録します。
3. `douka v0.2` を選択して「テーマを保存」します。
4. Home、Archive (`/all/`)、記事、About の表示を確認してください。

過去に `douka` と `douka-preview` を登録済みでも重複しないよう、Theme IDを `douka-v02` にしています。

## 既知の制限

- 記事一覧の日付は `data-published-date` をCSSで表示するため、現状 `2026-12-05` のようなハイフン表記です。Homeの `2026.12.05`、Archiveの `12.05` の書き分け、およびArchiveの年別グループ表示は未実装です。
- Archiveで `data-published-date` を持たない固定ページを隠すCSSは、GitHub版で確認された `/all/` の構造に合わせています。固定ページはナビから引き続きアクセスできます。
- バナーはHome専用です。トップページの文章はTomosのMarkdownコンテンツとして別途編集してください。
- Google Fontsを使うため、外部スタイルシートに関するValidator警告が出る可能性があります。
- ダークモードはOS設定に追従します。手動切替ボタンは実装していません。
- Tomosの実サイトでのレンダリングとTheme Validatorでの最終判定は未実施です。

## 画像の出典

Visual in this file was generated with Microsoft Copilot.
