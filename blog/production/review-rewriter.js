/* Pure text rewriter for articles 007-070; no API calls. Editorial use only.
   Input: (articleNumber, rawHTML, overrideRow, manifestRow, nextManifestRow)
   Output: { html, chars, dialogues }.
*/
(function () {
  "use strict";
  function makeChat(html, question, answer) {
    const image={};
    for (const who of ["maki", "ai"]) {
      const re=new RegExp('class="dialogue-line dialogue-line--'+who+'"[^>]*>\\s*<img class="dialogue-avatar" src="([^"]+)"');
      const m=html.match(re);
      if(!m)throw new Error("No avatar for "+who);
      image[who]=m[1];
    }
    const line=(who,txt)=>'<div class="dialogue-line dialogue-line--'+who+'"><img class="dialogue-avatar" src="'+image[who]+'" alt="'+(who==="maki"?"馬木まき":"ジュラシックパークAI")+'のアイコン" loading="lazy" decoding="async" /><div class="dialogue-bubble"><p class="dialogue-message">'+txt+'</p></div></div>';
    return '<div class="dialogue" role="group" aria-label="馬木まきとジュラシックパークAIの会話">\n'+line("maki",question)+'\n'+line("ai",answer)+'\n</div>';
  }
  function replaceChats(s, replacements) {
    let pos=0,count=0;
    while ((pos=s.indexOf('<div class="dialogue" role="group"',pos))>=0) {
      const tags=new RegExp("</?div\\b[^>]*>", "g");
      tags.lastIndex=pos;
      let depth=0,end=-1,match;
      while((match=tags.exec(s))) {
        depth+=match[0].startsWith("</")?-1:1;
        if(depth===0){end=match.index+match[0].length;break;}
      }
      if(end<0)throw new Error("Unclosed dialogue");
      const next=replacements[count]||s.slice(pos,end);
      s=s.slice(0,pos)+next+s.slice(end);
      pos+=next.length;
      count++;
    }
    if(count!==2)throw new Error("Expected 2 dialogue groups, found "+count);
    return {html:s,count};
  }
  function visibleLength(s) {
    return s.replace(new RegExp("<!--[\\s\\S]*?-->","g"),"").replace(/<[^>]+>/g,"").replace(new RegExp("\\s","g"),"").length;
  }
  function rewrite(n,html,override,manifest,nextItem){
    if(!override||!manifest||override[0]!==n||manifest[0]!==n)throw new Error("Wrong article data");
    const [,scene,maki,ai,quiz,right,real]=override;
    const title=manifest[2],lesson=manifest[5];
    let s=html;
    const art=s.indexOf('<article class="itil5-series-article">');
    if(art<0)throw new Error("No article");
    let b=s.indexOf("<p>",art),e=s.indexOf("</p>",b)+4;
    s=s.slice(0,b)+'<p><strong>今回のテーマは「'+title+'」です。</strong> 映画『ジュラシック・パーク』に着想を得た場面を使い、ITIL 5（ITIL Version 5）の考え方を解説します。後半では実際の仕事にどう役立てるかも紹介します。</p>'+s.slice(e);

    const header=s.indexOf("<h2>",art), he=s.indexOf("</h2>",header)+5;
    let tech=s.indexOf("<h2>ITIL 5の考え方を解説</h2>",he);
    if(he<5||tech<0)throw new Error("No story or explanation");
    let story=s.slice(he,tech);
    if(n>=62&&n<=68){
      const firstChat=story.indexOf('<div class="dialogue"');
      if(firstChat<0)throw new Error("No first dialogue");
      story='\n<p>'+scene+'</p>\n<p>再建を担当する馬木まきは、探検家風のベストのポケットからメモを取り出しました。新しい技術を使えることと、安全で役に立つサービスを続けられることは別です。そこで彼女は、このテーマで何を判断し、誰が確かめるのかをサポートAIと整理します。</p>\n'+story.slice(firstChat);
    }else{
      const p=story.match(new RegExp("<p>[\\s\\S]*?</p>"));
      if(!p)throw new Error("No first story paragraph");
      story=story.replace(p[0],'<p>'+scene+'</p>');
    }
    s=s.slice(0,he)+story+s.slice(tech);
    tech=s.indexOf("<h2>ITIL 5の考え方を解説</h2>");
    let tp=s.indexOf("<p>",tech),te=s.indexOf("</p>",tp)+4;
    s=s.slice(0,tp)+'<p>特に大切なのは、<strong>「'+lesson+'」</strong>という視点です。記事のテーマに関係する概念を整理し、パークの状況で確かめていきましょう。</p>'+s.slice(te);

    const wh=s.indexOf('<h2>実際の仕事ではどう使う？</h2>');
    if(wh<0)throw new Error("No practical section");
    let wp=s.indexOf("<p>",wh),we=s.indexOf("</p>",wp)+4;
    s=s.slice(0,wp)+'<p>'+real+'</p>'+s.slice(we);

    const newChats=[makeChat(s,maki,ai),makeChat(s,"なるほど！　仕事の手順にも、この視点を取り入れてみます。",real.split("。")[0]+"。")];
    const replaced=replaceChats(s,newChats);s=replaced.html;

    const qs=s.indexOf("<h3>理解度チェック</h3>"),qe=s.indexOf("<h2>まとめ",qs);
    if(qs<0||qe<0)throw new Error("Quiz missing");
    const qHtml='<h3>理解度チェック</h3>\n<p><strong>問題：</strong>'+quiz+'</p>\n<ol><li>技術的に正常なら、利用者や運営条件への影響は確認しなくてよい。</li><li>'+right+'</li><li>関係者と相談せず、担当者一人の経験だけで決めればよい。</li></ol>\n<p><strong>正解：2。</strong>'+ai+' '+right+'</p>\n';
    s=s.slice(0,qs)+qHtml+s.slice(qe);

    const sum=s.indexOf("<h2>まとめ",qs),aside=s.indexOf("<aside>",sum);
    if(sum<0||aside<0)throw new Error("Summary missing");
    const nextTitle=nextItem?.[2]||"";
    const summary='<h2>まとめ</h2>\n<ul><li>'+right+'</li><li>'+ai+'</li><li>'+real+'</li></ul>\n<p>言葉だけを覚えるのではなく、利用者の価値と現場の条件に照らして考えることが大切です。運営担当者の視点だけに偏らず、必要な関係者と状況を確認しましょう。</p>\n'+(nextTitle?'<p>次回は<strong>「'+nextTitle+'」</strong>を学びます。</p>':'<p>ここまでの学びを身近な改善へつなげましょう。</p>')+'\n';
    s=s.slice(0,sum)+summary+s.slice(aside);
    // Replace the original generator's grammatical error.
    s=s.split(lesson+"こと").join("「"+lesson+"」");
    s=s.replace(/状態:編集初稿・個別校閲前|状態:初稿・個別校閲前|制作状態: 初稿・個別校閲前/g,"状態:構成・文章の一次レビュー済み／技術校閲と画像制作は未完了");
    return {html:s,chars:visibleLength(s),dialogues:replaced.count};
  }
  return {rewrite, visibleLength};
})()