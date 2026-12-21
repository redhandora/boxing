'use strict';
const $=s=>document.querySelector(s),main=$('#main'),sheet=$('#sheet'),viewer=$('#viewer'),player=$('#player');
const icons={
 watch:'<circle cx="12" cy="14" r="8"/><path d="M9 2h6m-3 0v3m6 3 2-2m-8 8 3-4"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 layers:'<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
 level:'<path stroke-width="3" d="M4 20v-4m7 4V10m7 10V4"/>',
 play:'<path d="M6 4v16l14-8Z" fill="currentColor"/>',pause:'<path d="M8 5v14m8 0V5" stroke-width="5"/>',
 settings:'<path d="M3 7h3m5 0h10M3 17h10m5 0h3"/><circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5"/>',
 detail:'<path d="m9 5 7 7-7 7"/>', close:'<path d="m5 5 14 14M5 19 19 5"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5"/>',
 image:'<rect x="3" y="3" height="18" width="18" rx="2"/><path d="m3 17 5-5 4 4 4-6 5 6"/><circle cx="8" cy="8" r="1"/>',
 zoom:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',
 next:'<path d="m5 5 10 7L5 19Zm14 0V5" fill="currentColor"/>',
 prev:'<path d="m19 5-10 7 10 7ZM5 5v14" fill="currentColor"/>',
 sound:'<path d="M3 9h4l6-5v16l-6-5H3zm14-1q4 4 0 8m3-11q6 7 0 14"/>',
 mute:'<path d="M3 9h4l6-5v16l-6-5H3zm14 0 5 6m-5 0 5-6"/>',
 history:'<path d="M3 4v6h6m-6 0a9 9 0 1 1 2 8M12 7v5l3 2"/>'
};
const ico=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[k]+'</svg>';
const btn=(k,label,action,extra='')=>`<button type="button" class="icon" aria-label="${label}" title="${label}" data-do="${action}" ${extra}>${ico(k)}</button>`;
document.querySelectorAll('[data-icon]').forEach(e=>e.outerHTML=ico(e.dataset.icon));
const pad=n=>String(n).padStart(2,'0'), time=s=>pad(Math.floor(s/60))+':'+pad(Math.floor(s%60));
const rest=s=>['回合休息',s,'松开肩膀，调整呼吸，准备下一回合。',true];
function rounds(items,gap){return items.flatMap(([name,tip],i)=>[...(i?[rest(gap)]:[]),['第 '+(i+1)+' 回合 · '+name,120,tip]])}
const strength=[['平板支撑',30,'肘在肩下，头、髋、踝成一线。保持自然呼吸，累了就提前休息。'],['死虫式',40,'左右各 6 次。对侧手脚慢慢伸出，腰背保持稳定。'],['臀桥',35,'做 10 次。脚跟压地，抬髋至肩、髋、膝连成一线。'],['徒手深蹲',35,'做 10 次。全脚掌踩稳，膝盖顺着脚尖方向。']];
const basic=[
 ['热身激活','WARM-UP','warmup','跳绳、关节活动与轻空击',[
 ['轻松跳绳或快走',180,'从慢速开始，轻轻落地，逐渐让身体热起来。'],['动态活动关节',180,'依次活动肩、肘、手腕、髋、膝和脚踝，幅度从小到大。'],['轻空击',120,'放松肩膀，轻打刺拳和后手直拳，出完就收回。']]],
 ['基础步伐','FOOTWORK','footwork','滑步、转向与弹性步',[
 ['前后滑步',120,'正架前进时先移左脚，后退时先移右脚。另一只脚跟进，保持脚距。'],['侧移与转向',120,'向左先动左脚，向右先动右脚。步子小，双脚不交叉。'],['弹性步',120,'轻轻前弹、后弹，随时停稳。每练 30 秒，放松走动 30 秒。'],['自由步伐',120,'把进退、侧移和转向连起来，随机停住，检查拳架。']]],
 ['空击训练','SHADOWBOXING','shadowbox','4 回合 · 每回合 2 分钟',rounds([
 ['刺拳与直拳','1 是前手刺拳，2 是后手直拳。下巴微收，另一手护脸。'],['勾拳与上勾拳','保持手腕和前臂对齐，转髋带动肩膀，小幅慢打。'],['组合拳','先练 2-3，再练 1-2-3。后手直拳收回时，转髋带出前手勾拳，别向后拉手。'],['防守衔接','打完组合拳，做一次格挡或闪躲，向侧面移动后重新站稳。']],40)],
 ['沙袋训练','HEAVY BAG','bag','6 回合 · 每回合 2 分钟',[
 ['戴好拳套，检查距离',60,'确认已缠好手绑带。轻触沙袋时身体不前扑，手腕保持平直。'],
 ...rounds([['刺拳找距离','前手轻打，击中即收，后手留在脸旁。'],['直拳与勾拳','单拳练习，勾拳稍微靠近，手腕保持稳定。'],['1-2 与 1-1-2','刺拳接直拳，或双刺拳接直拳。每组打完恢复拳架。'],['2-3 与 1-2-3','后手直拳接前手勾拳，感受髋部回转。距离太远就先调整脚步。'],['打完就移动','打完 1-2，侧移一步再找距离，不追着摆动的沙袋跑。'],['自由组合','用熟悉的组合加入防守和步伐，保持轻到中等力度。']],60)]],
 ['专项体能','CONDITIONING','strength','核心与下肢 · 2 轮', [1,2].flatMap(n=>strength.flatMap(([a,b,d])=>[[`第 ${n} 轮 · ${a}`,b,d],['短休息',25,'慢慢换姿势。完成目标次数就休息，无需练到力竭。',true]]))],
 ['放松恢复','COOL-DOWN','cooldown','慢走、拉伸与呼吸',[
 ['慢走调整呼吸',300,'逐渐放慢速度，松开双肩。呼吸还没平稳时可暂停计时，多走一会儿。'],['肩部与前臂',60,'横臂拉肩，再轻柔屈腕拉伸前臂，每侧各约 15 秒。'],['仰卧 4 字拉伸',60,'一侧脚踝搭在另一侧大腿上，双手抱住大腿后侧，左右各 30 秒。'],['仰卧腿后侧拉伸',60,'双手托住大腿后侧，缓缓伸膝，每侧 30 秒。只拉到轻微牵拉感。']]]
].map(([name,en,img,desc,steps],id)=>({id,name,en,img,desc,steps,min:steps.reduce((s,i)=>s+i[1],0)/60}));
const advanced=basic.map(s=>({...s}));
advanced[1].desc='变速进退、转向接刺拳';
advanced[1].steps=[
 ['前后滑步＋急停',120,'小步进退两次，停稳一拍，再换方向。停下时双脚仍保持拳架宽度。'],
 ['侧移＋转向',120,'左右各移两步，做一次小角度转向，再面向原目标。避免双脚交叉。'],
 ['弹性步＋刺拳',120,'前弹时轻出刺拳，回收后小步退出。变换快慢，落地轻，保持平衡。'],
 ['进退变速＋1-2',120,'慢进、快退，再进步接刺拳和后手直拳。每组结束换个角度。']];
advanced[2].desc='4 回合 · 进攻接防守';
advanced[2].steps=rounds([
 ['双刺拳变速','第一拳试距离，第二拳随小步向前，接后手直拳。侧移后再出下一组。'],
 ['2-3 接侧移','先慢打后手直拳，收回右手护脸，回转髋部带出左勾拳。不要把左手拉到身后。'],
 ['1-2-3 接防守','刺拳、后手直拳、前手勾拳，随即抱架格挡。退一步，再用刺拳找距离。'],
 ['变角度反击','假想对手打来刺拳，小幅向右闪，站稳后打 2-3-2，侧移退出。没学过闪躲可改为格挡。']],40);
advanced[3].desc='6 回合 · 每回合 2 分 15 秒';
advanced[3].steps=[['准备沙袋训练',45,'确认绷带和手套戴好，手腕与前臂对齐。动作变形就放慢，手腕或肘疼就停。'],
 ...[
 ['进步刺拳＋后撤','以刺拳找准距离，收拳同时后撤，让沙袋回稳再进。'],
 ['1-1-2 接侧移','第一下刺拳轻，第二下加快，再接后手直拳。向左、向右交替退出。'],
 ['2-3 接 2-3-2','先在中距离轻打后手直拳、左勾拳。两拳衔接顺畅后再加后手直拳。'],
 ['1-2-3 接格挡','打完三拳，双手回到脸边，格挡后向侧方移出。左勾拳够不到时先调距离。'],
 ['防守后反击','轻打 1-2，想象来拳，抱架格挡，回击 2-3 后撤。脚步乱时先停稳。'],
 ['自由组合＋换角度','交替使用双刺拳和三拳组合。每组都加一个防守或换位，保持轻到中等力度。']
 ].flatMap(([name,tip],i)=>[...(i?[rest(45)]:[]),['第 '+(i+1)+' 回合 · '+name,135,tip]])];
advanced[4].desc='核心稳定、反向弓步 · 2 轮';
advanced[4].steps=[1,2].flatMap(n=>[
 ['前臂平板支撑','肘在肩下，保持躯干稳定。先做 25–30 秒，能保持姿势再延长到 40 秒。'],
 ['交替死虫式','对侧手脚慢慢伸直，呼气收回。每侧 6 次，腰背稳定。'],
 ['侧平板支撑','每侧 15 秒，中间留 10 秒换边。可屈膝支撑，肩肘不适换臀桥。'],
 ['反向弓步','双脚交替向后迈，前膝与脚尖同向。每侧 5 次，平衡不稳可扶墙。']
 ].flatMap(([name,tip])=>[['第 '+n+' 轮 · '+name,40,tip],['短休息',20,'剩下的时间用来休息和换姿势。',true]]));

const pictures=[['warmup','热身激活'],['footwork','基础步伐'],['bounce','弹性步拆解'],['gif','弹性步慢动作 · GIF'],['shadowbox','空击训练'],['bag','沙袋训练'],['strength','专项体能'],['cooldown','地面放松']];
const src=k=>'img/'+(k==='gif'?'bounce.gif':k+'.png');
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem('ringside-'+key))??fallback}catch{return fallback}};
function save(key,val){try{localStorage.setItem('ringside-'+key,JSON.stringify(val))}catch{toast('当前浏览器无法保存记录')}}
let hard=read('advanced',true),stages=hard?advanced:basic;
let selected=read('plan',[0,1,2,3,4,5]),mode=read('layout','grid'),logs=read('logs',[]),sound=read('sound',true),routine=null;
const total=()=>selected.reduce((s,id)=>s+stages[id].min,0);
function home(){
return `<section class="hero"><div class="wrap"><img class="heroArt" src="img/hero.webp" alt="" fetchpriority="high">
<div><div class="eyebrow">BOXING TRAINING</div><h1><span>拳击</span>自主训练</h1>
<div class="stats"><span>${ico('clock')}${total()} 分钟</span><span>${ico('layers')}${selected.length} 个阶段</span><div class="level" role="group" aria-label="训练难度"><button data-do="basic" aria-pressed="${!hard}">基础</button><button data-do="advanced" aria-pressed="${hard}">进阶</button></div></div>
<div class="ctas"><button class="primary" data-do="start">${ico('play')}开始训练</button><button class="secondary" data-do="edit">${ico('settings')}调整计划</button></div></div></div></section>
<section class="wrap flow"><div class="between"><h2>训练流程</h2><div class="views">
${btn('grid','网格视图','grid')}${btn('list','列表视图','list')}</div></div>
<div class="cards">${stages.map(({name,en,id,desc,min})=>`<button class="stage ${selected.includes(id)?'':'off'}" data-do="detail" data-id="${id}"><div class="stageText"><div class="stageTop"><span class="num">0${id+1}</span><span class="en">${en}</span></div><h3>${name}</h3><span class="duration">${ico('clock')}${min} 分钟</span></div><span class="art" style="--x:${id%3*50}%;--y:${id<3?0:100}%"></span><div class="stageBottom">${selected.includes(id)?desc:'已从计划移除'}${ico('detail')}</div></button>`).join('')}</div></section>`}
function guide(){return `<section class="wrap subpage"><h1>动作图解</h1><p>点开原图查看细节。图中的分项练习可单独使用，整套跟练以计时器为准。</p><div class="guideGrid">${pictures.map(([k,n])=>`<button class="guideItem" data-do="picture" data-key="${k}"><img loading="lazy" src="${src(k)}" alt=""><div class="between">${n}${ico('zoom')}</div></button>`).join('')}</div></section>`}
function historyPage(){return `<section class="wrap subpage"><h1>训练记录</h1><p>仅保存在此浏览器，时长含回合休息，不计暂停和跳过的时间。</p>${logs.length?`<div class="logs"><div class="between"><h2>共 ${logs.length} 次 · ${+(logs.reduce((a,v)=>a+v.sec,0)/60).toFixed(1)} 分钟</h2><button class="textLink" data-do="clear">清空记录</button></div>${logs.map(l=>`<div class="row"><div><b>${escapeText(l.name)}</b><small>${new Date(l.date).toLocaleString('zh-CN',{hour12:false})} · ${l.finished?'已完成':'部分训练'}</small></div><time>${time(l.sec)}</time></div>`).join('')}</div>`:`<div class="empty">${ico('history')}<h2>还没有训练记录</h2><p>完成第一回合，记录你的训练时间。</p><a href="#plan" class="primary">查看训练计划</a></div>`}</section>`}
function escapeText(t){let a=document.createElement('span');a.textContent=t;return a.innerHTML}
function layout(){if(!$('.cards'))return;$('.cards').className='cards '+mode;document.querySelectorAll('.views button').forEach(b=>b.setAttribute('aria-pressed',String(mode===b.dataset.do)))}
function render(){let tab=location.hash.slice(1);if(!['guide','history'].includes(tab))tab='plan';document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+tab)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});main.innerHTML=tab==='guide'?guide():tab==='history'?historyPage():home();layout()}
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0)});
function modal(title,body,foot=''){sheet.innerHTML=`<div class="sheetHead"><h2 id="sheetTitle">${title}</h2>${btn('close','关闭','close')}</div><div class="sheetBody">${body}</div>${foot?'<div class="sheetBottom">'+foot+'</div>':''}`;sheet.showModal();sheet.scrollTop=0}
const action=(id,txt,cls='primary')=>`<button class="${cls}" data-do="${id}">${txt}</button>`;
const pictureLink=k=>`<button class="textLink" data-do="picture" data-key="${k}">${ico('image')}${pictures.find(v=>v[0]===k)[1]}</button>`;
function detail(id){let s=stages[id];modal((hard?'进阶 · ':'基础 · ')+s.name+' · '+s.min+' 分钟',`<div class="info">${pictureLink(s.img)} ${id===1?pictureLink('bounce')+' '+pictureLink('gif'):''}</div>
<p>${['轻松升温后再加速。','正架左脚在前，右脚在后。','1 刺拳　2 后手直拳　3 前手勾拳','1 刺拳　2 后手直拳　3 前手勾拳','每组保持自然呼吸，提前完成即可休息。手肘不适时跳过支撑。','缓慢呼吸，拉伸时不弹震。'][id]}</p>
${s.steps.map(([n,t,tip,r])=>`<div class="row"><div><b>${n}</b>${r?'':'<small>'+tip+'</small>'}</div><time>${time(t)}</time></div>`).join('')}`,`<button class="primary" data-do="solo" data-id="${id}">${ico('play')}单独练习</button>`)}
function edit(){modal('调整计划',`<p>选择本次跟练的阶段。开始前请充分热身。</p><form id="selection">${stages.map(s=>`<label class="row"><input type="checkbox" value="${s.id}" ${selected.includes(s.id)?'checked':''}><b style="flex:1">${s.name}</b>${s.min} 分钟</label>`).join('')}</form>`,action('reset','恢复默认','secondary')+action('apply','保存 · '+total()+' 分钟'))}
const chosen=()=>Array.from(document.querySelectorAll('#selection :checked'),v=>+v.value);
function sumChoice(){const a=chosen(),b=$('[data-do=apply]');b.disabled=!a.length;b.textContent='保存 · '+a.reduce((n,i)=>n+stages[i].min,0)+' 分钟'}
sheet.addEventListener('change',()=>{if($('#selection'))sumChoice()});
function picture(key){let title=pictures.find(v=>v[0]===key)[1];viewer.innerHTML=`<div class="sheetHead"><b>${title}</b><div class="between">${btn('zoom','放大或还原','zoom')}${btn('close','关闭大图','hidePic')}</div></div><div id="imageBox"><img alt="${title}" src="${src(key)}"></div>`;viewer.showModal()}
function quick(){const q=read('quick',[6,120,60]);modal('回合计时器',`<form id="quickForm">${['回合数','每回合（秒）','间歇（秒）'].map((n,i)=>`<label class="row">${n}<input required type="number" min="${[1,5,0][i]}" max="${[30,900,300][i]}" value="${q[i]}"></label>`).join('')}<p>最后一回合结束后自动停止。</p></form>`,action('goQuick','开始计时'));$('#quickForm').onsubmit=e=>{e.preventDefault();goQuick()}}
function goQuick(){if(!$('#quickForm').reportValidity())return;const q=Array.from($('#quickForm').elements,e=>+e.value),[n,t,g]=q;save('quick',q);start('回合计时器',Array.from({length:n},(_,i)=>[...(i&&g?[rest(g)]:[]),['第 '+(i+1)+' / '+n+' 回合',t,'按自己的节奏练习，保持呼吸。']]).flat().map(s=>[...s.slice(0,3),!!s[3],-1]))}
let toastHandle;
function toast(t){const e=$('#notice');e.textContent=t;e.style.display='block';clearTimeout(toastHandle);toastHandle=setTimeout(()=>e.style.display='none',2500)}
let ac,loop,lock;
async function awake(){try{if(!document.hidden&&routine?.running&&!lock&&navigator.wakeLock){lock=await navigator.wakeLock.request('screen');lock.addEventListener('release',()=>lock=null);if(!routine?.running)lock.release()}}catch{}}
function unlock(){if(lock)lock.release().catch(()=>{});lock=null}
function enableAudio(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume().catch(()=>{})}catch{}}
function ding(count=1,f=870){if(!sound||!ac)return;try{for(let i=0;i<count;i++){const t=ac.currentTime+i*.25;for(let k=1;k<4;k++){const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f*k;g.gain.setValueAtTime(.15/k,t);g.gain.exponentialRampToValueAtTime(.0001,t+.62);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.65)}}}catch{}}
function run(ids){start((hard?'进阶 · ':'基础 · ')+(ids.length===6?'完整训练':ids.length===1?stages[ids[0]].name:'自选训练'),ids.flatMap(i=>stages[i].steps.map(s=>[...s.slice(0,3),!!s[3],i])))}
function start(name,steps){
 sheet.close();enableAudio();
 routine={name,steps,i:0,running:true,spent:0,remaining:steps[0][1],last:Date.now(),skipped:false,whole:steps.reduce((n,s)=>n+s[1],0)};
 player.hidden=false;
 player.innerHTML=`<div class="playInner"><div><div class="between">${btn('close','结束训练','exit')}<span id="phaseName"></span><span id="speaker"></span></div><div class="progress"><div id="elapsed"></div></div></div>
 <div><div id="counter"></div><h2 id="task" aria-live="polite"></h2><div id="beat"></div><div id="sub"></div><button class="textLink" data-do="learn">暂停并查看图解</button></div>
 <div><div class="transport">${btn('prev','上一项','prev')}${btn('pause','暂停','toggle','class="mainControl"').replace('class="icon"','')}${btn('next','下一项','next')}</div><div id="up"></div></div></div>`;
 document.querySelector('header').inert=main.inert=$('footer').inert=true;
 speaker();updateStep();ding();loop=setInterval(tick,150);awake();$('[data-do=toggle]').focus()
}
function speaker(){$('#speaker').innerHTML=btn(sound?'sound':'mute',sound?'关闭提示音':'开启提示音','sound')}
function updateStep(){const {i,steps}=routine,[n,t,tip,r,id]=steps[i];player.classList.toggle('rest',r);
 $('#phaseName').textContent=id<0?'回合计时器':(hard?'进阶 · ':'基础 · ')+stages[id].name;
 $('#counter').textContent=(r?'休息':'训练')+'  ·  '+(i+1)+' / '+steps.length;
 $('#task').textContent=n;$('#sub').textContent=tip;
 $('#up').textContent=i===steps.length-1?'最后一项':'接下来　'+steps[i+1][0]+'　'+time(steps[i+1][1]);
 $('[data-do=learn]').style.display=id<0?'none':'inline-flex';
 $('[data-do=prev]').disabled=i===0;
 showTime()
}
function showTime(){let r=routine;
 $('#beat').textContent=time(Math.ceil(r.remaining));
 $('#elapsed').style.width=100*(1-(r.steps.slice(r.i+1).reduce((n,s)=>n+s[1],0)+r.remaining)/r.whole)+'%';
}
function tick(){const r=routine;if(!r?.running)return;const now=Date.now(),diff=Math.max(0,(now-r.last)/1000);r.last=now;r.spent+=diff;r.remaining-=diff;
 if(r.remaining<=0){while(r.remaining<=0){if(++r.i===r.steps.length){r.spent+=r.remaining;ding(3);finish(true);return}r.remaining+=r.steps[r.i][1]}ding(r.steps[r.i][3]?2:1);updateStep()}else showTime()}
function setRunning(yes){if(!routine)return;if(!yes)tick();if(!routine)return;routine.running=yes;routine.last=Date.now();const b=$('[data-do=toggle]');b.innerHTML=ico(yes?'pause':'play');b.title=yes?'暂停':'继续';b.setAttribute('aria-label',b.title);if(yes){enableAudio();awake();updateStep()}else{unlock();$('#counter').textContent='已暂停'}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){tick();awake()}});
function exit(){setRunning(false);if(!routine)return;modal('结束本次训练？','<p>已计时 '+time(Math.floor(routine.spent))+'。结束后将保存实际训练时间。</p>',action('resume','继续训练','secondary')+action('end','结束训练'))}
function finish(done){let r=routine;routine=null;clearInterval(loop);unlock();player.hidden=true;sheet.close();document.querySelector('header').inert=main.inert=$('footer').inert=false;
 const sec=Math.round(r.spent),finished=done&&!r.skipped;
 if(sec>0){logs.unshift({name:r.name,date:Date.now(),sec,finished});save('logs',logs)}
 render();modal(finished?'训练完成':'本次训练结束','<h2 style="font:700 68px Bar">'+time(sec)+'</h2><p>'+r.name+' · '+(sec>0?'已计入训练记录':'计时不足一秒，未记录')+'</p>',action('close','返回','secondary')+action('records','训练记录'))}
function change(dir){tick();let r=routine;if(!r||r.i+dir<0)return;if(dir===1&&r.i===r.steps.length-1){exit();return}if(dir===1)r.skipped=true;r.i+=dir;r.remaining=r.steps[r.i][1];r.last=Date.now();updateStep();if(!r.running)setRunning(false);else ding()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-do]');if(!b)return;const a=b.dataset.do,id=+b.dataset.id;
 switch(a){
 case 'basic':case 'advanced':hard=a==='advanced';stages=hard?advanced:basic;save('advanced',hard);render();break;
 case 'start':run(selected);break;case 'solo':run([id]);break;
 case 'grid':case 'list':mode=a;save('layout',mode);layout();break;
 case 'detail':detail(id);break;case 'edit':edit();break;
 case 'reset':document.querySelectorAll('#selection input').forEach(x=>x.checked=true);sumChoice();break;
 case 'apply':selected=chosen();save('plan',selected);sheet.close();render();toast('训练计划已更新');break;
 case 'quick':quick();break;case 'goQuick':goQuick();break;
 case 'picture':picture(b.dataset.key);break;case 'hidePic':viewer.close();break;
 case 'zoom':$('#imageBox').classList.toggle('zoom');break;
 case 'close':sheet.close();break;case 'records':sheet.close();location.hash='history';break;
 case 'learn':setRunning(false);if(routine){let i=routine.steps[routine.i][4];picture(i===1&&routine.steps[routine.i][0].startsWith('弹性步')?'gif':stages[i].img)}break;
 case 'sound':sound=!sound;save('sound',sound);enableAudio();speaker();ding();break;
 case 'toggle':setRunning(!routine.running);break;
 case 'prev':change(-1);break;case 'next':change(1);break;case 'exit':exit();break;
 case 'resume':sheet.close();setRunning(true);break;case 'end':finish(false);break;
 case 'clear':modal('清空训练记录？','<p>此浏览器里的训练记录会被永久删除。</p>',action('close','取消','secondary')+action('delete','确认清空'));break;
 case 'delete':logs=[];save('logs',logs);sheet.close();render();break
 }});
document.addEventListener('keydown',e=>{if(!routine||viewer.open||sheet.open)return;if(e.key==='Escape')exit();if(e.code==='Space'&&!e.repeat){e.preventDefault();setRunning(!routine.running)}});
for(let d of [viewer,sheet])d.addEventListener('click',e=>{if(e.target===d&&e.target.getBoundingClientRect){const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()}});
render();
