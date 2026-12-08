# PR #12のレビュー指摘対応

2026年12月8日に第001〜074記事を対象として、問題・選択肢・解説、専門用語、文章と場面の一貫性を再確認した。独立した記事レビュアーを各記事に1件、最大6件並列で割り当て、指摘の検証とHTMLの編集は親エージェントが行った。 [PRレビュー](https://github.com/kotadymo/itilv5-zine/pull/12#pullrequestreview-6241212431)

## 指摘と対応

| 重要度 | 対象HTML | 対応 | 指摘 |
| --- | --- | --- | --- |
| P1 | [040記事](../posts/040-incident-major-disaster.html) | インシデント、重大インシデント、災害の定義と体制選択の判断材料を分け、本文・AI台詞・設問・全選択肢・解説・まとめを揃えた。 | [行コメント](https://github.com/kotadymo/itilv5-zine/pull/12#discussion_r4841236590) |
| P2 | [049記事](../posts/049-recovery-resolution.html) | 構成アイテムの復旧、インシデントの解決、問題の解決、提供再開を四つに分けた。回避策でインシデントが解決しても原因が残り得ることと、所定の収容区域から恐竜が出ている状況を明示した。 | [行コメント](https://github.com/kotadymo/itilv5-zine/pull/12#discussion_r4841236607) |
| P3 | [050記事](../posts/050-value-stream-basics.html) | 定義と実務での捉え方を二文に整理し、強調タグをまたいで残っていた「捉えますとして」の重複を解消した。 | [行コメント](https://github.com/kotadymo/itilv5-zine/pull/12#discussion_r4841236616) |
| P2 | [072記事](../posts/072-service-request-vs-incident.html) | 事象の定義と管理プラクティスの目的を段落で分離した。速やかな正常運用への回復によって悪影響を最小化するという目的を、まとめと設問の解説にも反映した。 | [行コメント](https://github.com/kotadymo/itilv5-zine/pull/12#discussion_r4841236626) |

## 横断レビューで見つけた問題

- 第001・035記事にも、インシデント対応、問題管理、継続的改善の役割を明確にする余地があった。事象とプラクティスの目的が区別できるよう修正した。 [第001記事](001.md) [第035記事](035.md)
- 第004記事では別々に見える誤答が同じ分類に相当した。第005記事では「作成する活動」と「作成した資料」の区別が曖昧だった。選択肢や問題文を直し、正答の理由を説明した。 [第004記事](004.md) [第005記事](005.md)
- 一部の会話・設問解説・まとめに同じ説明が連続し、台詞が問いに答えていない箇所があった。第007・008・010・019・022・038・042記事などで、実務上の確認事項を会話に残し、まとめと解説の役割を分けた。
- 複数の記事で同じ実務助言が続く箇所は、各記事の具体例に絞った。第008・009記事や第056・059記事に共通していた説明も、学習テーマに合わせて見直した。
- 第006記事では金銭的コストと時間の負担を分けた。第023記事では管理プラクティスを組織の資源と能力の集合として説明した。第036記事では問題と既知のエラーの定義を並べた。 [PeopleCert発行のVersion 5英語用語集（第三者サイト掲載）](https://itilkonsulten.se/ITIL5/ITIL_FND_Glossary_EN_v5.0.pdf)
- 第061記事ではバリューシステムの五つの構成要素を示し、第066記事ではシラバスの参照ページを訂正した。第069記事ではサービスの定義に価値共創と特定のコスト・リスクの扱いを補った。 [PeopleCert日本語公式シラバス](https://peoplecert.jp/doc/ITIL_FND_Syllabus_JA_v5.0.pdf) [PeopleCert発行のVersion 5英語用語集（第三者サイト掲載）](https://itilkonsulten.se/ITIL5/ITIL_FND_Glossary_EN_v5.0.pdf)
- 第057記事の個別プラクティスの分類例は、公開FAQで確認できる二群と混同しないよう、グループの割当てを外して実務例として残した。 [第057記事](057.md) [PeopleCert公式FAQ「What has changed in the ITIL management practices?」](https://www.peoplecert.org/help-and-support/faq-itil)

## 公式資料による確認

| 資料・箇所 | 確認した内容 |
| --- | --- |
| [PeopleCert発行のVersion 5英語用語集（第三者サイト掲載）](https://itilkonsulten.se/ITIL5/ITIL_FND_Glossary_EN_v5.0.pdf) pp.5–6、8–11、14 | 災害、インシデント、重大インシデント、インシデント管理、問題管理、復旧・解決・回避策、バリューストリームなどの用語を確認。 |
| [PeopleCert日本語公式シラバス](https://peoplecert.jp/doc/ITIL_FND_Syllabus_JA_v5.0.pdf) p.9の3.1・3.2・4.1.1、p.11の4.5・4.6、pp.12–13の7.1 | Version 5のライフサイクル活動と、管理プラクティス・継続的改善が学習範囲に含まれることを確認。 |
| [PeopleCertのライフサイクル解説](https://itil.com/Itil-News-and-Announcements/itil-product-and-service-lifecycle-model)「The new ITIL product and service lifecycle model: an ecosystem approach」 | AcquireとBuildを別の活動として扱うこと、活動の反復と組合せが可能であることを確認。第014記事の公式書籍の目的文は未照合。 |
| [PeopleCertのVersion 5変更点解説](https://itil.com/Itil-News-and-Announcements/itil-version-5-foundation-whats-new-guide)「Laying the groundwork to continue the ITIL learning and certification journey」 | Version 5で継続的改善モデルが更新されたことを確認。第055記事の表は学習用の問いであり、正式表記は公式書籍5.6.1で要照合。 |
| [PeopleCert公式FAQ「What has changed in the ITIL management practices?」](https://www.peoplecert.org/help-and-support/faq-itil) | Version 5の34プラクティスと二群を確認。各プラクティスの所属と群別件数は公式書籍5.5で要照合。 |

## 修正前後の比較と検証

| 指標 | 再レビュー前 | 対応後 |
| --- | --- | --- |
| HTML記事・理解度チェック | 74本・73問 | 74本・73問 |
| 正答1・2・3番の件数 | 22・30・21 | 25・24・24 |
| 同じ答えが3問前と一致した箇所 | 64/70 | 19/70 |
| 本文合計 | 234,851文字 | 238,053文字 |
| 3,000〜4,000文字の記事 | 52本 | 54本 |
| 45文字以上の完全一致段落（空白除外） | 23種類 | 14種類 |

今回修正したHTMLは74本。設問・選択肢・解説の見直しは73問、正答位置の変更は51問。本文・会話・まとめにも手を入れた記事は68本。修正後の本文238,053文字（2,725〜4,087文字）。3,000〜4,000文字は54本。 [全74記事の品質評価](quality.md)

- HTML5解析で連番、H2・H3、閉じタグ、吹き出し、表ラッパー、未変換のMarkdown記法、Blogger投稿情報を確認した。既存の画像URLとalt属性を照合した。
- 全73問を解き、本文と設問、選択肢、表示される正答位置、解説が整合するか確認した。不自然な誤答を、用語の混同や実際に起こり得る判断ミスに置き換えた。
- 共通CSSを適用したChromeで、幅360pxと1280pxの全74本を検証した。既存の会話画像2種類を読み込み、吹き出しと表の横スクロール、本文の横はみ出しを確認した。
- Markdown 129ファイルをmarkdownlintで確認し、指摘は0件。
- 第074記事の冒頭をエピローグ原稿の場面に揃え、最後の「おしまい。」で物語が完結することを確認した。配信前の画像制作やBlogger上での投稿・表示確認は、連載設計書の公開準備に記録した。

共通の転載・公認に関する注記と、単独で記事を読む際に必要な用語の再掲は維持した。

## 未解決事項とマージ判断

第014・055・057記事で公式書籍を要する確認項目は保留。公式書籍の正式文言や未確認の個別分類は断定を避けた。Bloggerの投稿画面・メール投稿・使用テーマの実表示と、アイキャッチ・挿絵、公開URL確定後に設定する関連記事リンクは公開準備に残る。

編集上のブロッカーだった4件への対応と全体の検証が完了した。編集PRとして再レビュー後のマージを推奨する。公開は上記の確認が済んでから判断する。 [連載設計書](../itil5-blog-serialization-plan.md)
