'use strict';
function solve(i,a,c=0,n=4){
 const [x,y,z,w,m,l]=a;
 const fmt=v=>Number(v.toFixed(2)).toLocaleString('ja-JP'),time=v=>fmt(Math.abs(v))+'分',diff=v=>v===0?'0分（変化なし）':time(v)+(v>0?'の短縮':'の増加');
 const seconds=v=>{if(v<59.5)return fmt(v)+'秒';const s=Math.round(v);return fmt(Math.floor(s/60))+'分'+(s%60?s%60+'秒':'')};
 switch(i){
 case 0:return ['月間の差　'+diff((x-y-z)*w),'AIを使うと1本 '+fmt(y+z)+'分。1本あたり'+diff(x-y-z)+'。'];
 case 1:return ['初週の差　'+diff((x-y)*z-w),'翌週からは準備を除き、週に'+diff((x-y)*z)+'。'];
 case 2:case 3:return [c+' / '+n+' 項目を確認',c===n?'最後に、受け取る人の立場で一度読み返しましょう。':'下の確認項目を読み、実際に照合できたものを選んでください。'];
 case 4:return ['月の合計で'+diff((x*(y-z)-w)*m),'毎回の会議で全員合わせて'+diff(x*(y-z))+'。追加の準備時間は合計で毎回'+fmt(w)+'分です。'];
 case 5:{let t=(x-y)*z-w*60-m*12;return [diff(t),'変更前の作業は年'+fmt(x*z/60)+'時間。準備と保守を含めた変更後は年'+fmt(y*z/60+w+m/5)+'時間です。']}
 case 6:{const clean=v=>v.trim().replace(/[\\/:*?"<>|\u0000-\u001f]/g,'-').replace(/[. ]+$/,'');if(!clean(y)||!clean(z)||!x||w<1)return ['入力を確認してください','日付・架空の案件名・文書の種類・1以上の版を入力します。'];return [[x.replaceAll('-',''),clean(y),clean(z),'v'+String(w).padStart(2,'0')].join('_'),'上の文字列を選択して使えます。実際のファイル名は変更されません。']}
 case 7:{let t=x*60-y-z-w;return t<0?[time(t)+'超過','重なっている予定がないか確認しましょう。']:['最大 '+Math.floor(t/30)+' 枠','残りは'+fmt(t)+'分。30分未満の端数は'+fmt(t%30)+'分です。']}
 case 8:{if(!y||!w||!m)return ['0で割ることはできません','使用期間、1時間の価値、使用回数は正の数にしてください。'];let v=x/y+z;return ['月 '+fmt(60*v/w)+' 分が目安','月あたり'+fmt(v)+'円。1回あたり約'+seconds(3600*v/w/m)+'の短縮に相当します。']}
 case 9:{const t=+(x-y-z-w-m).toFixed(8),r=+(t-l).toFixed(8),size=a=>Math.abs(a)<.01&&a!==0?'0.01 cm 未満':fmt(Math.abs(a))+' cm';return [r===0?'ぴったり（余裕 0 cm）':r>0?'あと '+size(r)+' の余裕':size(r)+' 足りません',(t<0?'追加前から '+size(t)+' 足りません。':'追加前の空き幅は '+size(t)+'。')+(r===0?'ケーブルや取っ手の出っ張りも確認しましょう。':'奥行きや高さも実際に測りましょう。')]}
 case 10:{if(!y)return ['行の高さを確認してください','0より大きな値を入力してください。'];let k=Math.floor(x/y+1e-9);return [k+' 行分のスペース',k>=z+2*w?'書いたあとの空きは '+(k-z-2*w)+' 行です。':(z+2*w-k)+' 行分が足りません。']}
 case 11:{let t=x+y+z+w;return m>t?['外す重さが合計を超えています','合計は'+fmt(t)+' gです。']:['残り '+fmt(t-m)+' g','もとの合計は '+fmt(t)+' g。'+fmt(m)+' gを外した場合です。']}
 }
}
if(typeof document!=='undefined'){
 const all=s=>Array.from(document.querySelectorAll(s)),one=s=>document.querySelector(s);
 const status=one('#toast');let timer;
 function note(t){status.textContent=t;clearTimeout(timer);timer=setTimeout(()=>status.textContent='',2600)}
 let keys=new Set();try{keys=new Set(JSON.parse(localStorage.getItem('saved-v1')||'[]'))}catch{}
 function paint(){all('[data-save]').forEach(b=>{const ok=keys.has(b.dataset.save);b.setAttribute('aria-pressed',ok);b.title=ok?'保存を解除':'この記事を保存'})}
 paint();let refresh=()=>{};
 all('[data-save]').forEach(b=>b.onclick=()=>{const k=b.dataset.save;keys.has(k)?keys.delete(k):keys.add(k);paint();refresh();try{localStorage.setItem('saved-v1',JSON.stringify([...keys]));note(keys.has(k)?'このブラウザに保存しました':'保存を解除しました')}catch{note('このページを開いている間だけ保存します')}});
 const q=one('#q'),params=new URLSearchParams(location.search);
 if(q){
  let active=params.has('saved')?'saved':(/^[012]$/.test(params.get('cat')||'')?params.get('cat'):'all');
  refresh=()=>{let n=0;const term=q.value.trim().normalize('NFKC').toLowerCase();all('.card').forEach(t=>{t.hidden=!((active==='all'||active===t.dataset.cat||(active==='saved'&&keys.has(t.dataset.i)))&&t.textContent.normalize('NFKC').toLowerCase().includes(term));if(!t.hidden)n++});all('[data-show]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.show===active));one('#count').textContent=n+'件';one('.empty').hidden=n>0;one('.empty p').textContent=active==='saved'&&!keys.size?'保存した記事はまだありません。記事のしおりを押すと、ここに表示されます。':'一致する記事がありません。別の言葉で探してみてください。'};
  q.oninput=refresh;all('[data-show]').forEach(b=>b.onclick=()=>{active=b.dataset.show;refresh()});one('#clear').onclick=()=>{q.value='';active='all';refresh();q.focus()};refresh();if(params.has('q'))q.focus({preventScroll:true})
 }
 all('form[data-tool]').forEach(f=>{
  const i=+f.dataset.tool,inputs=all('.fields input'),cks=all('.check input'),result=one('output');
  const render=()=>{let valid=true;const a=inputs.map(e=>{if(!e.checkValidity())valid=false;if(e.type!=='number')return e.value;let v=e.valueAsNumber;if((/人数|本数|通数|回数|稼働日|行の予定|行のメモ|使用期間|^版/.test(e.getAttribute('aria-label')))&&!Number.isInteger(v))valid=false;return v});
   let [v,desc]=valid?solve(i,a,cks.filter(e=>e.checked).length,cks.length):['入力を確認してください','全欄を入力し、数値は0～1,000万の範囲で、人数・回数などは整数で指定してください。'];let strong=document.createElement('strong');strong.textContent=v;result.replaceChildren(strong,document.createTextNode(desc))};
  f.oninput=render;f.onsubmit=e=>e.preventDefault();f.onreset=()=>setTimeout(render);render()
 });
 all('.copy').forEach(b=>b.onclick=async()=>{let p=b.previousElementSibling;try{await navigator.clipboard.writeText(p.textContent);note('コピーしました')}catch{const range=document.createRange();range.selectNodeContents(p);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);note('選択した文章をコピーしてください')}});
}
