(function revise(n,s,row,spec){
 const changes=[];
 const p=s.indexOf("<article"); if(p<0)throw Error("Missing article");
 let meta=s.slice(0,p),body=s.slice(p);
 const norm=meta.replace(/^(\s*)(?:記事タイトル|タイトル|Bloggerタイトル)\s*[:：]\s*/m,"$1Bloggerタイトル: ").replace(/^(\s*)(?:SEO説明文|説明文|検索向け説明文)\s*[:：]\s*/m,"$1検索向け説明文: ").replace(/記事番号:\s*0*(\d+)/,(_,i)=>"記事番号: "+String(Number(i)).padStart(3,"0"));
 if(norm!==meta){changes.push("metadata");meta=norm;}
 const originalMeta=meta;
 meta=meta.replace(/^状態\s*[:：].*$/m,"状態: 第二次構成・文章レビュー／専門校閲・画像制作・Blogger表示確認前");
 if(meta!==originalMeta)changes.push("status");
 if(n>=7&&n<=68){
 const [num,q,correct,w1,w2]=row;
 const qStart=body.indexOf("<h3>理解度チェック</h3>"), qEnd=body.indexOf("<h2>まとめ",qStart);
 if(qStart<0||qEnd<0)throw Error("quiz markers");
 const old=body.slice(qStart,qEnd),reason=old.match(/<p><strong>正解：2。<\/strong>([\s\S]*?)<\/p>/)?.[1];
 if(!reason)throw Error("answer marker");
 const idx=(n-7)%3,opts=[w1,w2];opts.splice(idx,0,correct);
 const quiz=`<h3>理解度チェック</h3>\n<p><strong>問題：</strong>${q}</p>\n<ol>${opts.map(x=>`<li>${x}</li>`).join("")}</ol>\n<p><strong>正解：${idx+1}。</strong>${reason.replace(/^(?:いいえ。|はい。)/,"")}</p>\n`;
 body=body.slice(0,qStart)+quiz+body.slice(qEnd);changes.push("quiz");
 // Keep the subject-specific first dialogue. Replace second generic dialogue's repeated example with a distinct takeaway.
 const practical=body.indexOf("<h2>実際の仕事ではどう使う？</h2>");
 const quizPos=body.indexOf("<h3>理解度チェック</h3>");
 if(practical>=0&&quizPos>practical){
 let work=body.slice(practical,quizPos);
 const phrase="なるほど！　仕事の手順にも、この視点を取り入れてみます。";
 if(work.includes(phrase)){
 work=work.replace(phrase,"この考え方を仕事で使うとき、まず何を確かめればいいですか？");
 const a=work.indexOf('class="dialogue-line dialogue-line--ai"');
 if(a>=0){const sub=work.slice(a);const msg=sub.match(/<p class="dialogue-message">([\s\S]*?)<\/p>/);if(msg){let answer=reason.replace(/^(?:はい。|いいえ。)/,"");work=work.slice(0,a)+sub.replace(msg[0],`<p class="dialogue-message">${answer} 判断の根拠も記録しておきましょう。</p>`);}}
 body=body.slice(0,practical)+work+body.slice(quizPos);changes.push("dialogue");
 }
 }
 const si=body.indexOf("<h2>まとめ",body.indexOf("<h3>理解度チェック"));
 const se=body.indexOf("<aside",si);
 if(si>=0&&se>si){
 let summary=body.slice(si,se);
 summary=summary.replace(/<li>(?:いいえ。|はい。|言えない。|十分ではない。|一致しない。|そうとは限らない。|関係する。)/g,"<li>");
 summary=summary.replace("言葉だけを覚えるのではなく、利用者の価値と現場の条件に照らして考えることが大切です。運営担当者の視点だけに偏らず、必要な関係者と状況を確認しましょう。","今回の考え方を、実際のサービスで確認するところから始めましょう。");
 body=body.slice(0,si)+summary+body.slice(se);changes.push("summary");
 }
 }
 const srcLink=n===65?'<p>関連資料：<a href="https://itil.com/Itil-News-and-Announcements/itil-ai-governance-organizations" target="_blank" rel="noopener noreferrer">ITIL公式：AI Governanceと6Cモデル</a></p>':n===57?'<p>関連資料：<a href="https://www.peoplecert.org/help-and-support/faq-itil" target="_blank" rel="noopener noreferrer">PeopleCert：ITIL公式FAQ（34の管理プラクティス）</a></p>':n===12?'<p>関連資料：<a href="https://itil.com/Itil-News-and-Announcements/itil-version-5-foundation-whats-new-guide" target="_blank" rel="noopener noreferrer">ITIL公式：Foundation Version 5の変更点と八つの活動</a></p>':"";
 if(srcLink&&!body.includes(srcLink)){body=body.replace("</aside>",srcLink+"\n</aside>");changes.push("official-reference");}
 return {html:meta+body,changes};
})