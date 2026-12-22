'use strict';
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const wrap=(n,l)=>(n%l+l)%l;
const menu=$('#menu'), music=$('.music'), theme=$('#theme'), modal=$('dialog');
function menuState(on){
 document.body.classList.toggle('open',on);
 menu.setAttribute('aria-expanded',String(on));menu.setAttribute('aria-label',on?'收起選單':'開啟選單');
}
menu.onclick=()=>menuState(!document.body.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))menuState(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menuState(false)});
function scrollState(){document.body.classList.toggle('scrolled',scrollY>28)}
addEventListener('scroll',scrollState,{passive:true});scrollState();
theme.volume=.38;
function soundState(){
 music.setAttribute('aria-pressed',String(!theme.paused));music.setAttribute('aria-label',theme.paused?'播放主題音樂':'暫停主題音樂');
}
theme.onplay=theme.onpause=soundState;
music.onclick=async()=>{if(!theme.paused){theme.pause();return}
 try{await theme.play()}catch{$('#notice').textContent='無法播放音樂，請確認所有檔案均已解壓縮。';setTimeout(()=>$('#notice').textContent='',4000)}};
addEventListener('pagehide',()=>theme.pause());
let resume=false;
function pop(html){$('#pop').innerHTML=html; modal.showModal();modal.scrollTop=0}
modal.querySelector('button').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
modal.onclose=()=>{$('#pop').replaceChildren();if(resume){theme.play().catch(()=>{});resume=false}};
const news=[
 ['2026.12.23','試玩','九月篇，開放試玩','omenu.jpg','從搬入公寓到第一次互道晚安。序章〈酒醉的小水母〉與第一章〈怎麼又是妳〉收錄於九月篇，另有清點硬幣可單獨遊玩。'],
 ['2026.10.18','動畫','棠的遊戲內動畫完成','tang-art.webp','來看看棠在早期 Demo 中的動態演出。這段動畫保留了當時的構圖與光影。'],
 ['2026.10.15','角色','青的立繪與人設完成','IMG_8204.png','紫色的頭髮、習慣往上拉的衣領，還有一句聽起來不太坦率的「順手而已」。'],
 ['2026.10.14','美術','調酒師的輪廓，棠的立繪調整','t-nom.webp','棠的調酒師造型以白襯衫與深色背心為主，袖口收得俐落，保留了工作時的自在感。'],
 ['2026.10.11','聲音','棠的配音人選確認','encounter.webp','早期 Demo 的棠已有語音演出。九月篇的劇本經過改寫，目前以文字與音樂呈現，尚無完整配音。'],
 ['2026.10.07','角色','初次見面，棠學姐','tang-art.webp','白天是課堂助教，夜裡在薰的酒吧工作。她最常被問的問題是「學長，可以加好友嗎？」'],
 ['2026.10.05','概念','「心魔」概念圖完成','news-test02.jpg','一張從青的內心出發的早期美術探索。這幅作品記錄了團隊嘗試用顏色表現自責的過程。']
];
const cast=[
 ['qing','青','大一新生　／　18 歲','我又不是小孩子。','跟高中好友癒一起搬出家門，連一袋米都想自己扛。最受不了別人誇他可愛，卻會記得誰隨口提過喉嚨痛。第一次喝蜂蜜酒後，多了一個他很想忘掉的綽號。','c-shy.webp','165 cm　・　生日 5 月 28 日'],
 ['tang','棠','大四助教・調酒師　／　21 歲','這叫有自信。','很喜歡自己帥氣的模樣。下課後換上背心，替客人調出剛好的甜度。身為家裡的長女，她習慣一手包辦大小事，也常忘了問別人想怎麼做。','t-nom.webp','175 cm　・　生日 3 月 25 日'],
 ['yu','癒','青的室友　／　18 歲','這叫戰略位置。','高中就認識青，選課和找宵夜都很有一套。只要氣氛稍微不對，他就能立刻找個理由岔開話題。誰也不知道他為了慶祝搬家，偷偷查了多久的地圖。','M29 40Q15 38 12 56L6 79Q6 92 17 88L34 72H66L83 88Q95 93 94 79L88 56Q84 38 71 40Z M23 55H39 M31 47V63 M68 59h1 M77 51h1 M50 40V27Q50 13 66 16'],
 ['xun','薰','酒吧老闆　／　棠的前輩','哎呀，小水母來啦？','把酒吧樓上的住處租給棠。打烊時會替她留一壺蜂蜜水，也會默默記住她今天提起某位學弟幾次。懂得在什麼時候把玩笑收起來。','M10 29H90L50 64Z M50 64V88 M30 88H70 M24 41H76 M60 46L83 11 M70 25A14 14 0 1 1 87 38'],
 ['shu','柊','棠的弟弟　／　14 歲','可是她又沒問過我。','正想學著自己做決定，偏偏姊姊總比他快一步。跟青一聊起電玩就停不下來，連叫一聲「青哥」都自然得讓青有些意外。','M12 60V48A38 38 0 0 1 88 48V60 M12 56Q2 66 12 80L26 87V50Z M88 56Q98 66 88 80L74 87V50Z M80 84Q75 94 52 94'],
 ['qing-sun','晴','青的高中同學　／　18 歲','你還是一樣可愛欸。','以前常和青一起吃午餐的同學。畢業照裡，她坐在第二排靠窗的位置。有些再平常不過的話，說的人也許早忘了，聽見的人卻一直記得。','M50 33C13 0 9 43 29 49C-1 70 30 91 46 70C60 101 89 77 72 56C106 49 87 13 63 32C65 0 29 0 50 33Z M43 50A7 7 0 1 0 57 50A7 7 0 1 0 43 50']
];
if($('.hero')){
 let slide=0;
 const images=all('.heroart>*'),lines=['「下輩子，我還要當一隻水母。」','「終於……自由了！」','「那到家了跟我說一聲。」'];
 function change(step){
  slide=wrap(slide+step,3);images.forEach((im,i)=>im.hidden=i!==slide);
  $('#quote').textContent=lines[slide];$('#slideNum').textContent='0'+(slide+1);
  $('.track i').style.transform='translateX('+100*slide+'%)'
 }
 all('[data-step]').forEach(b=>b.onclick=()=>change(+b.dataset.step));
 let finger;
 $('.hero').addEventListener('touchstart',e=>finger=e.touches[0],{passive:true});
 $('.hero').addEventListener('touchend',e=>{if(!finger)return;let dx=finger.clientX-e.changedTouches[0].clientX,dy=finger.clientY-e.changedTouches[0].clientY;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*2)change(Math.sign(dx))},{passive:true});
 for(let i=0;i<24;i++){
  const star=document.createElement('i');star.textContent='✦';
  star.style.lineHeight='1'; star.style.cssText='width:14px;line-height:1;'+'top:'+((i*61+41)%87+5)+'%;left:'+((i*29+7)%95+2)+'%;font-size:'+(i%5+5)+'px;animation-delay:-'+i*.7+'s';
  $('.dust').append(star)
 }
 let idx=0;const medium=matchMedia('(max-width:850px)'),small=matchMedia('(max-width:630px)');
 function articles(){
  $('#articles').replaceChildren();
  for(let i=0;i<(small.matches?1:medium.matches?2:3);i++){
   const j=wrap(idx+i,news.length),[date,tag,title,file,desc]=news[j];
   const b=document.createElement('button');b.className='storycard';
   b.innerHTML='<div><img loading="lazy" src="art/'+file+'" alt="" style="object-position:center '+(j===3?'17%':j===1||j===5?'28%':'center')+'"></div><small>'+date+'　 /　'+tag+'</small><h3>'+title+'</h3>';
   b.onclick=()=>{
    if(j===1){resume=!theme.paused;theme.pause()}
    pop((j===1?'<video controls autoplay muted playsinline loop src="art/GIF.webm"></video>':'<img src="art/'+file+'" alt="'+title+'">')+'<article><small>'+date+'　'+tag+'</small><h2 id="popTitle">'+title+'</h2><p>'+desc+'</p>'+(!j?'<a class="play" href="demo/index.html">立即試玩</a>':'')+'</article>')
   };$('#articles').append(b)
  }
 }
 articles();medium.onchange=small.onchange=articles;
 all('[data-news]').forEach(b=>b.onclick=()=>{idx=wrap(idx+Number(b.dataset.news),news.length);articles()});
 $('.names').innerHTML=cast.map(([k,n])=>'<a href="character.html#'+k+'" aria-label="認識'+n+'">'+n+'</a>').join('')
}
if($('.roster')){
 let index=0;
 $('.roster').innerHTML=cast.map(([k,n])=>'<a href="#'+k+'">'+n+'</a>').join('');
 function select(){
  index=Math.max(0,cast.findIndex(r=>'#'+r[0]===location.hash));
  const [key,name,role,quote,desc,pic,detail]=cast[index];
  all('.roster a').forEach((a,i)=>{if(i===index)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
  $('.portrait').innerHTML=index<2?'<img src="art/'+pic+'" alt="'+name+'的立繪">':'<svg viewBox="0 0 100 100" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+pic+'"/></svg>';
  $('.bio').innerHTML='<small>0'+(index+1)+'　 /　 '+role+'</small><h2>'+name+'</h2><blockquote>「'+quote+'」</blockquote><p>'+desc+'</p>'+(detail?'<br><small>'+detail+'</small>':'');
  $('.profiles').style.backgroundImage='radial-gradient(ellipse at 25% 58%,'+['#644562','#344c67','#285453','#66363e','#424677','#7a4858'][index]+',transparent 62%)'
 }
 select();addEventListener('hashchange',select);
 all('[data-who]').forEach(b=>b.onclick=()=>location.hash=cast[wrap(index+Number(b.dataset.who),6)][0]);
 $('.ties').innerHTML=[['yu','青與癒','高中認識的摯友，如今住進同一間公寓。說好不在客廳吃泡麵的約定，只維持了一天。'],['xun','棠與薰','一樓是上班的酒吧，二樓是棠的住處。打烊後，吧檯就成了兩個人聊天的地方。'],['shu','棠與柊','他想自己拿主意，她想替他少走點彎路。姊弟倆往往在同一件小事上各有堅持。']].map(([k,n,d])=>'<a href="#'+k+'"><h3>'+n+'　↗</h3><p>'+d+'</p></a>').join('');
 all('.ties a').forEach(a=>a.onclick=()=>window.scrollTo(0,0))
}
if($('.tour')){
 const scenes=[['flat','合租公寓','15:08','兩袋行李，還有一袋米。','青以為離開家就能自由，打開門卻發現癒的牛仔褲正泡在麵湯裡。兩房一廳的小公寓，從今天開始要多養一個人。'],['bar','薰的酒吧','19:10','第一杯，蜂蜜酒。','癒事先查好菜單，裝作路過把青帶進店裡。一杯蜂蜜酒、一段誰都不想重播的錄影，還有一件得找機會歸還的黑上衣。'],['school','大學教室','08:30','早八，最後一排。','青以為坐在窗邊就夠安全。直到助教走進門來，他才發現，兩天前在吧檯後面喊他小水母的人，就站在講台上。']];
 function walk(i){const [bg,title,time,line,desc]=scenes[i];$('.tour .place').className='place '+bg;$('.tour .place').setAttribute('aria-label',title);$('.tour article').innerHTML='<small>'+time+'　 /　'+title+'</small><h3>'+line+'</h3><p>'+desc+'</p>';all('[data-place]').forEach((b,k)=>k===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))}
 all('[data-place]').forEach((b,i)=>b.onclick=()=>walk(i));walk(0)
}
all('[data-shot]').forEach(b=>b.onclick=()=>{const im=b.querySelector('img');pop('<img src="'+im.getAttribute('src')+'" alt="'+im.alt+'"><article><h2 id="popTitle">'+im.alt+'</h2></article>')});


