# ITIL 5ブログ連載HTMLレビュー報告（2026-12-08）

## 対象

- リポジトリ：`kotadymo/itilv5-zine`
- 対象ファイル：`blog/posts/001-*.html` から `blog/posts/070-*.html` の全70記事
- 共通CSS：`blog/css/blogger-dialogue.css`
- 投稿先想定：Blogger
- レビュー段階：**構造・文章の一次レビュー**（各記事の正式な技術校閲・最終公開確認とは別）

## 発見した問題と実施した修正

| 優先度 | 発見事項 | 対応 |
|---|---|---|
| 高 | 第7〜70記事に共通の定型会話・理解度チェックが多く、テーマに一致しない | 64記事すべての会話と設問をテーマ別に書き直した |
| 高 | 第62〜68記事の物語導入に、AI、DevOps、PRINCE2のテーマと直接関係しない原稿箇所があった | 各テーマに対応するオリジナルの再建場面へ差し替えた |
| 中 | 自動生成された文章に「〜のよりどころこと」など不自然な語尾があった | 生成用の定型文を修正し、不自然な結合を解消した |
| 中 | 記事ごとの実務例が重複し、学習テーマとの対応が弱かった | テーマ別の具体例に差し替え、短い記事へ補足説明を追加した |
| 中 | 理解度チェックの解説で同じ答えを二度繰り返していた | 第7〜70記事の冗長な繰り返しを削除した |
| 中 | 第1〜6記事の表がモバイル表示の共通CSSに対応していなかった | `table-scroll` で各表を囲んだ |
| 中 | 第38記事で後から追加した表の囲み漏れがあった | `table-scroll` に統一した |
| 低 | 修正後に一部記事が目安3,000文字を少し下回った | 具体的な補足を追加し、本文を3,000文字以上に調整した |

## 自動構造チェック

1. **70記事すべてにHTML本文が存在**し、GitHubから読み取れることを確認。
2. 開始・終了タグの対応を簡易スタック方式で検査（`article`、`div`、`p`、`ul`、`ol`、`li`、`table`など）。チェック対象の不整合なし。
3. すべての記事にキャラクター画像を使った会話と理解度チェックが存在することを確認。
4. 記事内の表は `table-scroll` でラップしてモバイル表示を支援。表のない記事も存在する。
5. 本文中の未変換Markdown記法（太字用の `**` や `##` 見出し）をチェック。該当なし。
6. 本文はHTMLタグおよび制作メモを除いた日本語文字数で概ね3,000〜4,000文字。第1記事や第7記事など一部は4,000文字を少し超える。

## 技術的な確認の基準

基本概念の確認には以下の公式資料を参考にした。

- [PeopleCert：ITIL Foundation（Version 5）](https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-5-foundation-version-50-4154)
- [ITIL公式：Product & Service Lifecycleの8活動](https://itil.com/Itil-News-and-Announcements/two-sides-of-the-same-coin-ITIL-product-version-5-and-ITIL-service-version-5)
- [ITIL公式：ITIL Foundation Version 5の変更点](https://itil.com/Itil-News-and-Announcements/itil-version-5-foundation-whats-new-guide)

**注意：** 公式資料とテーマ構成を照合したが、70記事すべての個別の定義・用語・映画描写について、1文ずつ原典突合したという意味ではない。公開前には記事単位の専門校閲が必要。

## 未完了／公開前に必要な作業

- [ ] **正式な記事単位の技術校閲**：PeopleCertの公式ガイド・シラバスに基づく用語の最終確認
- [ ] **映画の描写と架空演習の確認**：実際に映画で描写された事実と、馬木まきによる学習用創作の境界を確認
- [ ] **アイキャッチと本文挿絵の制作**：キャラクターの吹き出しアイコンは配置済みだが、イラスト本体は未制作
- [ ] **Blogger実機表示テスト**：テーマCSS、PC・スマートフォン、表、吹き出し、画像の表示
- [ ] **SEO・記事間リンクの整備**：公開URL確定後の内部リンク、Bloggerの検索説明とラベルの管理画面設定
- [ ] **公開・予約設定**：Bloggerへはまだ投稿していない
- [ ] **権利面の最終確認**：ITILおよび映画を題材とした非公式コンテンツとして公開条件を確認

## 編集用ファイル

- `blog/production/remaining-articles.json`：第7〜70記事のテーマ・元原稿対応表
- `blog/production/review-overrides-007-038.json`
- `blog/production/review-overrides-039-070.json`
- `blog/production/review-rewriter.js`：一次レビュー時に使用した純粋なテキスト書換え関数

※ `production` 配下は編集・レビュー管理ファイルであり、Bloggerへ投稿するものではない。

## 結論

**全70記事のHTML原稿について構造と文章の一次レビューを完了し、見つかった定型文・物語の不一致・表の表示上の問題を修正した。** ただし、画像制作、Blogger表示確認、各記事の最終技術校閲は引き続き必要である。
