# ITIL 5で挑むジュラシック・パーク

> 〜馬木まき、恐竜よりシステム障害が怖いです！〜

映画『ジュラシック・パーク』（1993年）の出来事を手がかりに、ITIL Foundation (Version 5) を学ぶ技術同人誌の原稿リポジトリです。馬木まきは、架空のパーク運営担当・ナビゲーターとして登場します。

## 現在の状態

**企画・章構成・映画シーン対応の設計段階**です。本文はこれからMarkdownで執筆します。映画で描かれた事実、ITILに基づく考察、架空の改善事例を区別します。

- [目次・章構成](docs/outline.md)
- [執筆・表記ルール](docs/writing-guide.md)
- [設計資料一覧](docs/reference/README.md)
- [本文の入口](manuscript/00-prologue.md)
- [権利・出典の注意事項](docs/rights.md)

## 執筆方法

`manuscript/` 以下の各章を直接編集してください。設計資料は `docs/`、イラスト・図表は `assets/` に分けます。全章の本文は最終的にMarkdownを正本として扱います。

### プレビュー・組版

[Node.js](https://nodejs.org/) を用意し、リポジトリ直下で次を実行します。

```bash
npm install
npm run lint
npm run preview
npm run build
```

PDF組版には [Vivliostyle CLI](https://docs.vivliostyle.org/ja/cli/) を使う想定です。B5判向けの仮CSSを `styles/book.css` に配置します。印刷所・フォント・ノンブル等は本文完成後に調整してください。

## 注意

本リポジトリは非公式の二次創作・解説企画です。映画『ジュラシック・パーク』やITILの権利者・認定機関から公認された教材ではありません。映画映像、映画の長い台詞、公式図版、ライセンス未確認の素材は無断で含めない方針です。

設計表のA/B/C判定や時刻は**執筆準備用**で、映画全編を視聴して確定したものではありません。正式なITIL用語・学習範囲は必ず最新版の公式シラバスと照合してください。
