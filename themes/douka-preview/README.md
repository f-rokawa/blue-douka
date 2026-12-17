# douka v0.1

静かな個人記録用 Tomos Theme。テーマZIPにはサンプルの風景バナーを同梱しています。

## 設置
1. ZIP内の構成を保ち、TomosのTheme Validatorで確認してください。
2. Tomosのテーマ管理画面からZIPを登録してください。
3. サイト設定の「サイト名」を douka、「サイト説明」を「日々の記録です。」などに設定してください。
4. トップページの `index.md` はTomos側の既存コンテンツを使います。テーマZIPでは上書きしません。

## トップページ限定バナー
`templates/home.html` はTomosの **Home専用** テンプレートです。
このファイルだけが `assets/banner.jpg` を読み込むため、記事・About・Archiveにはバナーが出ません。
`assets/banner.jpg` を好きな写真に差し替えるとトップの写真を変更できます。
`home.html` は `list.latest_pages` を使い、Core生成の最新記事一覧を表示します。
`index.md` の本文は `page.content` を通じてバナーの下、記事一覧の上に表示されます。
従来の `index.md` に画像や説明を書いていた場合は重複に注意してください。

## 注意
- Archive は `/all/`（Tomos v1.1.0以降の全公開ページ一覧）です。年月別の独自Archiveではありません。
- ライト/ダークはOS設定に追従します。手動切替ボタンは実装していません（配布ThemeではJSを使わない方針）。
- Google Fonts はネット接続が必要です。読み込めない場合は端末のsans-serifにフォールバックします。
- ローカルではTomos Coreのレンダリングを動かしていないため、実サイトのHTMLの細部分は調整余地があります。

## 画像クレジット
Visual in this file was generated with Microsoft Copilot.

## Validator修正（v0.1.1検証用）
- `requires_tomos` を `0.6.2` に指定し、Validatorの下限条件に揃えました。これはValidator対応用の値であり、実際の動作を保証するものではありません。
- `.wiki-link` の装飾を追加しました。
- Google Fontsは指定どおり残しているため、外部stylesheet警告は残る見込みです。指定フォントをローカル配布に置き換える場合は追加作業が必要です。
- `nav.all_url` など実行時の機能が使えることはTomos稼働環境で確認してください。

## GitHub版への追加
GitHub版では登録済みのTheme名で上書きできないため、Theme IDを `douka-preview` に変更しました。既存の `douka` は残ります。テーマ管理画面の「独自テーマの追加」から新規登録し、テーマ一覧で `douka (preview)` を選択して「テーマを保存」してください。
