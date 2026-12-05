# ITIL 5で挑むジュラシック・パーク

> 〜馬木まき、恐竜よりシステム障害が怖いです！〜

映画『ジュラシック・パーク』（1993年）の出来事を手がかりに、ITIL Foundation (Version 5) を学ぶ技術同人誌の原稿リポジトリです。馬木まきは、架空のパーク運営担当・ナビゲーターとして登場します。

## 現在の状態

**著者コメント記入用ページ・自動目次を追加し、全章初稿・2回の全体校正を経て、本文の重複説明・表・理解度チェックを圧縮しました。** A5判PDFの組版確認、映画本編の直接照合、権利確認は引き続き必要です。原稿はMarkdownで管理します。映画で描かれた事実、ITILに基づく考察、架空の改善事例を区別します。

- [著者コメント記入用ページ（本文は未記入）](manuscript/00-author-comment.md)
- [目次・章構成](docs/outline.md)
- [執筆・表記ルール](docs/writing-guide.md)
- [全体圧縮・重複整理レポート（2026年12月5日）](docs/manuscript-compression-2026-12-05.md)
- [第2回 全体校正・校閲レポート（2026年12月5日）](docs/editorial-review-2026-12-05.md)
- [第1回 全体校正・校閲レポート（2026年12月4日）](docs/editorial-review-2026-12-04.md)
- [設計資料一覧（印刷物には収録しません）](docs/reference/README.md)
- [最終ファクトチェック台帳：AI第一次レビュー（全15原稿・95学習項目・映画39場面）](docs/reference/final-fact-check.md)
- [無料公式資料とのITIL 95項目の第二次照合と、公式書籍で残る事項](docs/reference/itil5-official-book-only-checklist-2026-12-06.md)
- [はじめに（本書の案内とキャラクター紹介）](manuscript/00-introduction.md)
- [プロローグ](manuscript/00-prologue.md)
- [権利・出典の注意事項](docs/rights.md)

## 参考文献・出典の取り扱い

書籍の本文には、章末の参考文献・出典一覧、本文中の文献番号、シラバス対応欄を掲載しません。本文は解説と演習に集中できる形に整理しました。内部検証用の資料・確認履歴は、印刷対象外の `docs/reference/` に保存します。必要な権利表示や許諾は別途確認します。

## 全体圧縮の方針

第1〜12章のITIL学習内容と映画の要点を残し、繰り返し説明、既出事項を再掲する表、演習の重なりを整理しました。理解度チェックは各章5問（計60問）、会話は短い質疑応答に調整しています。A5組版は**9.5ptを維持**し、行間・表・吹き出しの余白を微調整しました。**直近の改稿に関するA5 PDF比較では229→226ページを実測済み**です。最終的な全ページ目視検査は未実施です。

## 各章の読み方

第1〜11章は「映画のエピソードをまとまって紹介 → ITIL 5の詳細解説 → 仮想の運営改善・図解・まとめ」の順序で構成しています。第12章は映画の結末後の架空の再建エピソードから始まり、プロローグとエピローグは物語を中心に描いています。馬木まきは映画紹介と技術解説の橋渡し役です。詳しくは[執筆ルール](docs/writing-guide.md)をご覧ください。

## 馬木まきとジュラシックパークAIの会話

第1章から、馬木まきと運営サポートAI「ジュラシックパークAI」の会話を、専用アイコンと吹き出しで表示します。馬木まきは左側・暖色、AIは右側・寒色です。表示用CSSは `styles/book.css`、会話ブロックの書式は [執筆ルール](docs/writing-guide.md#アイコン付き会話共通ルール) を参照してください。

※ GitHub上のMarkdown表示には専用CSSが適用されないため、吹き出しの完成形は `npm run preview` または `npm run build` によるPDFで確認してください。

## 執筆方法

`manuscript/` 以下の各章を直接編集してください。設計資料は `docs/`、イラスト・図表は `assets/` に分けます。全章の本文は最終的にMarkdownを正本として扱います。

## PDFを生成して原稿を確認する

Markdownを [Vivliostyle CLI](https://docs.vivliostyle.org/ja/cli/getting-started/) で組版し、PDFとして確認できます。**WindowsのPowerShellを使用する例**です。macOS・Linuxでも基本的な `npm` コマンドは同じです。

### 1. 必要なソフトウェア

- [Git](https://git-scm.com/)（リポジトリ取得用）
- [Node.js](https://nodejs.org/)（Node.js 22以降を推奨、npmを含む）
- Google Chrome または Chromium などの対応ブラウザー（PDF生成時にブラウザーが必要です。初回はブラウザーの取得や設定に時間がかかる場合があります）

PowerShellで次のコマンドを実行し、インストール済みか確認します。

```powershell
git --version
node --version
npm --version
```

### 2. リポジトリを取得する

```powershell
git clone https://github.com/kotadymo/itilv5-zine.git
cd itilv5-zine
```

すでにクローン済みの場合は、フォルダ内で `git pull` すると最新の原稿を取得できます。

### 3. 初回だけ依存パッケージをインストールする

```powershell
npm install
```

`package.json` に定義した Vivliostyle CLI と Markdownチェックツールがインストールされます。次回以降、通常は `npm install` を毎回実行する必要はありません。なお、インストール先の `node_modules/` はGit管理対象外です。

### 4. ブラウザーで組版をプレビューする（任意）

```powershell
npm run preview
```

Vivliostyleのプレビュー画面で、本文・見出し・改ページ・表のレイアウトを確認します。編集を繰り返すときに便利です。終了するときはPowerShellで `Ctrl+C` を押します。

**プレビューするだけでは `dist/` にPDFが生成されるとは限りません。PDFファイルを作成するには次の `build` を使用してください。**

### 5. PDFを生成する

```powershell
npm run build
```

このコマンドはリポジトリ直下の `vivliostyle.config.js` を読み込み、**著者コメント用ページ → 自動生成の目次 → はじめに → プロローグ → 第1〜12章 → エピローグ**の順にPDFを作成します。目次は見出しを元に自動生成し、各項目のページ番号も組版時に自動で入ります。

生成先：

```text
dist/itil5-jurassic-park.pdf
```

現在は**全章の本文初稿がそろっています**。著者コメントは `manuscript/00-author-comment.md` の見出しの下に自由に記入してください。見出し以外は空欄で、Markdown内の編集用コメントはPDFに表示されません。ただし、実際の本編映像での場面時刻照合、権利・素材の利用条件の最終確認、およびページごとのA5組版検証は未完了のため、生成PDFは入稿前の確認用です。

### 6. 生成したPDFを開く（Windows PowerShell）

```powershell
Test-Path .\dist\itil5-jurassic-park.pdf
Start-Process .\dist\itil5-jurassic-park.pdf
```

`Test-Path` が `True` を返せばファイルが存在します。 `Start-Process` で既定のPDFビューアーが開きます。エクスプローラーから `dist` フォルダを開いてダブルクリックしても構いません。

macOS・Linuxでは、それぞれ `open dist/itil5-jurassic-park.pdf`、`xdg-open dist/itil5-jurassic-park.pdf` で開けます。

### 7. 修正して再生成する

各章の本文は `manuscript/`、日本語組版のCSSは `styles/book.css` にあります。編集した後、次を実行します。

```powershell
npm run lint
npm run build
```

PDFを開き直して、見出し、改ページ、表のはみ出し、日本語フォント、文字化け、ページ番号、図版などを確認してください。

現在の設定では **A5判（仕上がり148×210mm）**（`styles/book.css` の `@page size: A5`）で組版します。綴じ側17mm・小口側12mmの見開き余白とし、本文・アイコン・吹き出し・表をA5の紙面に合わせた暫定サイズにしています。PDFの出力先や収録する章は `vivliostyle.config.js` の `output` / `entry` に指定されています。

**入稿時の注意：** 現在のPDF設定には塗り足し・トンボを設けていません。印刷所の指定する塗り足し（例：3mm）・裁ち落とし・カラーモード・フォント埋め込み・表紙や本文の入稿形式は、印刷所決定後に別途調整してください。A5ではB5より収録可能な文字量が減るため、総ページ数は実際のPDFで再見積もりします。

生成物の `dist/` は `.gitignore` で除外しているため、通常はPDFそのものをGitHubへコミットせず、Markdown原稿と組版設定だけを管理します。

### 問題が発生した場合

- `npm` が認識されない：Node.jsのインストール後にPowerShellを開き直し、`node --version` と `npm --version` を確認する。
- `npm run build` が失敗する：表示されたエラーメッセージを確認する。ブラウザー起動・ダウンロードに関するエラーの場合は、Chromeのインストールやネットワーク接続を確認する。
- 日本語フォントが崩れる：OSに日本語フォントがあるか確認する。`styles/book.css` では、Noto Serif CJK JP、游明朝、ヒラギノ明朝などを候補に指定している。
- PDFが見つからない：**リポジトリ直下**でコマンドを実行したか、`dist/itil5-jurassic-park.pdf` が存在するか確認する。PDF出力先は `vivliostyle.config.js` の `output` で指定している。

**備考：** READMEの手順は既存の設定ファイルに沿って記載しています。PDFの実生成とページ単位のレイアウト検査は、執筆環境での実行後に別途行ってください。

## 注意

本リポジトリは非公式の二次創作・解説企画です。映画『ジュラシック・パーク』やITILの権利者・認定機関から公認された教材ではありません。映画映像、映画の長い台詞、公式図版、ライセンス未確認の素材は無断で含めない方針です。

設計表のA/B/C判定や時刻は**執筆準備用**で、映画全編を視聴して確定したものではありません。正式なITIL用語・学習範囲は必ず最新版の公式シラバスと照合してください。
