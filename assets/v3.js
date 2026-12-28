/* V3 presentation and catalog adapter. V2 voice, DM, permissions and rule engine remain authoritative. */
(() => {
'use strict';
const {categories,scenes}=ICAR_CATALOG, byId=new Map(scenes.map(s=>[s.sceneId,s])), $=s=>document.querySelector(s), h=escapeHtml;
const store={get:()=>{try{return JSON.parse(localStorage.getItem('icarClawV3.ui')||'{}')}catch{return {}}},put:v=>{try{localStorage.setItem('icarClawV3.ui',JSON.stringify(v))}catch{}}};
const ui=Object.assign({page:'discover',category:'smart',search:'',source:'',status:'',trigger:'',paused:false,settings:'voice'},store.get());
if(ui.visualRevision!==31){ui.paused=false;ui.visualRevision=31;}
if(!categories.some(c=>c.id===ui.category))ui.category='smart';
const original={home:renderHome,services:renderServices,close:closeModal,modal,openSettings,goHome,showPage,startVoice:startSkillExperience};
let player=null, returnFocus=null;
// Replace only the preset catalog; keep every user-created rule and the original rule engine.
const seeds=scenes.filter(s=>s.automation).map(s=>{let a=s.automation,old=S.services.find(x=>x.id===s.sceneId||x.id===a.legacyId);return {id:s.sceneId,sceneId:s.sceneId,name:s.name,desc:s.description,trigger:a.trigger,actions:[...a.actions],requires:[...a.requires],triggerType:a.triggerType,source:'iCAR 官方',mode:'提醒并执行',record:'暂无记录',tableScene:true,editable:false,enabled:old?old.enabled:false}});
TABLE_HOME_SCENES.splice(0,TABLE_HOME_SCENES.length,...seeds);
const presetIds=new Set(seeds.map(s=>s.id));
S.services=S.services.filter(s=>s.source==='我的场景'||presetIds.has(s.id));
ensureTableScenes=()=>{for(const seed of seeds){let current=S.services.find(s=>s.id===seed.id);if(!current)S.services.push({...seed});else Object.assign(current,{...seed,enabled:current.enabled})}};
ensureTableScenes();persistV11();
const app=$('.app'),home=$('#home');document.body.classList.add('v3');

$('.topRight').insertAdjacentHTML('afterbegin','<button id="v3Pause" aria-label="暂停动效">暂停动效</button>');
const nav=document.createElement('nav');nav.className='v3Nav';nav.setAttribute('aria-label','主导航');nav.innerHTML=[['discover','发现','sparkles'],['mine','我的场景','memory'],['settings','助手设置','settings']].map(([id,n,icon])=>`<button data-page3="${id}">${uiIcon(icon)}<span>${n}</span></button>`).join('');app.append(nav);

const backdrop=home.querySelector('.motionRoom');app.prepend(backdrop);backdrop.classList.add('v3Backdrop');
home.insertAdjacentHTML('beforeend',`<div class="v3Discover"><section class="v3Hero"><div class="heroCopy"><span class="v3Eyebrow">iCAR INTELLIGENCE · 随心而行</span><h1 id="v3Headline"></h1><p id="v3Description"></p><button class="v3Voice primary" onclick="openIntroVideo()">${uiIcon('media')} 查看完整介绍</button><small>看看 iCAR 智能管家能为你做什么</small></div><div class="v3Showroom"><div class="glassRoof"></div><div class="v3Platform"></div><button type="button" class="v3CarButton" aria-label="点亮 V25 车灯">
  <img class="v25" src="assets/brand/v25-cutout.png" alt="白色 iCAR V25" draggable="false">
  <svg class="v3Lamps" viewBox="0 0 825 470" aria-hidden="true">
    <defs>
      <radialGradient id="lampBloom">
        <stop stop-color="white"/><stop offset=".16" stop-color="#e8fbff" stop-opacity=".96"/>
        <stop offset=".45" stop-color="#8cdcff" stop-opacity=".55"/><stop offset="1" stop-color="#68aaff" stop-opacity="0"/>
      </radialGradient>
      <g id="v25Light">
        <ellipse rx="90" ry="82" fill="url(#lampBloom)"/>
        <ellipse rx="154" ry="5" fill="url(#lampBloom)"/>
        <ellipse rx="23" ry="27" stroke="#e6fcff" stroke-width="4" fill="none"/>
        <ellipse rx="12" ry="8" fill="white"/>
      </g>
    </defs>
    <g class="v25Lamp" transform="translate(70 212) scale(.62 .9)"><use href="#v25Light"/></g>
    <g class="v25Lamp" transform="translate(289 196)"><use href="#v25Light"/></g>
  </svg>
</button>
<button type="button" class="v3DogButton" aria-label="和卡基狗打招呼">
  <img class="corgi" src="assets/brand/卡基狗.png" alt="卡基狗" draggable="false">
  <img class="corgiHead" src="assets/brand/卡基狗.png" alt="" draggable="false">
</button><span class="v25Label">iCAR V25 <i>一起，去更多地方</i></span></div></section><div class="v3Categories" role="tablist" aria-label="六大场景">${categories.map((c,i)=>`<button role="tab" data-category3="${c.id}" style="--arc:${[0,12,20,20,12,0][i]}px">${uiIcon(['sparkles','zodiac','car','route','service','media'][i])}<span><b>${c.name}</b><small>${c.subtitle}</small></span></button>`).join('')}</div><section class="v3Catalog"><header><div><h2 id="v3CategoryTitle"></h2><span id="v3Count"></span></div></header><div id="v3Cards" class="v3Cards"></div></section></div>`);
const manager=document.createElement('section');manager.id='v3Mine';manager.innerHTML=`<header class="v3ManagerHeader"><div><span class="v3Eyebrow">MY AUTOMATIONS</span><h1>我的场景</h1><p>把日常交给 iCAR，把时间留给自己。</p></div><div><button class="primary" onclick="createScene()">＋ 创建场景</button></div></header><div class="v3Tabs"><div class="v3SourceCards"><button class="v3SourceCard" data-source3="preset"><b>系统推荐</b><span id="v3PresetCount"></span></button><button class="v3SourceCard" data-source3="custom"><b>我的创建</b><span id="v3CustomCount"></span></button></div><label class="v3Search">${uiIcon('search')}<input id="v3Search" placeholder="搜索场景名称" aria-label="搜索我的场景"></label></div><div id="v3ManagerCount"></div><div id="v3Grid" class="v3Grid"></div>`;$('.screen').append(manager);
$('[data-page="services"]').hidden=true;
const settingsContent=$('#settings .content');
const settingsTop=document.createElement('header');settingsTop.className='v3SettingsTop';settingsTop.innerHTML=`<button id="v3SettingsBack" aria-label="返回发现">${uiIcon('arrowRight')} 返回</button><div><span>iCAR 智能管家</span><h1>助手设置</h1></div><span>让每一次交互，更合你的心意</span>`;
$('#settings').prepend(settingsTop);$('#v3SettingsBack').onclick=()=>go('discover');
const settingsNav=document.createElement('nav');settingsNav.className='v3SettingsNav';settingsNav.setAttribute('aria-label','设置分类');settingsNav.innerHTML=[['memory','我的记忆'],['personal','我的智能代理'],['voice','语音与唤醒'],['account','账号'],['privacy','隐私与权限']].map(([id,n])=>`<button data-set3="${id}">${n}</button>`).join('');settingsTop.after(settingsNav);
settingsNav.onclick=e=>{const b=e.target.closest('[data-set3]');if(!b)return;ui.settings=b.dataset.set3;displaySettings(b.dataset.set3);remember()};
for(const id of ['voice','personal','memory','privacy'])settingsContent.append($('#page-'+id));
const voiceRibbon=document.createElement('button');voiceRibbon.className='v3VoiceRibbon';voiceRibbon.innerHTML=`<span class="v3Wave">${'<i></i>'.repeat(9)}</span><span>你可以直接说：<b>“帮我找一家附近的川菜，顺便导航过去”</b></span><em>›</em>`;voiceRibbon.onclick=()=>startHomeVoice();$('.top').append(voiceRibbon);
const ambience=document.createElement('div');ambience.className='v3Ambience';ambience.innerHTML='<div class="ambientStars"></div><div class="ambientGlow"></div><div class="ambientFloor"></div>';app.prepend(ambience);
$('.v3Platform').insertAdjacentHTML('beforeend','<i class="platformRing ringOne"></i><i class="platformRing ringTwo"></i><i class="platformScan"></i>');
$('.v3Showroom').insertAdjacentHTML('beforeend','<div class="dogPedestal"></div>');$('.v3Showroom').insertAdjacentHTML('beforeend','<div class="v3Sweep"></div>');
let pageAnimation;
function enterSurface(page){const el=page==='discover'?$('.v3Discover'):page==='mine'?manager:$('#settings');pageAnimation?.cancel();if(ui.paused||matchMedia('(prefers-reduced-motion: reduce)').matches)return;pageAnimation=el.animate([{opacity:0,transform:'translateY(26px) scale(.975)',filter:'blur(6px)'},{opacity:1,transform:'none',filter:'blur(0px)'}],{duration:700,easing:'cubic-bezier(.16,1,.3,1)'});}
function displaySettings(p){p=['memory','personal','voice','account','privacy'].includes(p)?p:'voice';const pageKey=(p==='account'||p==='privacy')?'privacy':p;original.showPage(pageKey);settingsContent.querySelectorAll('.page:not(#page-services)').forEach(e=>e.classList.toggle('active',e.id==='page-'+pageKey));document.querySelectorAll('[data-set3]').forEach(b=>{b.classList.toggle('active',b.dataset.set3===p);b.setAttribute('aria-current',b.dataset.set3===p?'page':'false')});settingsContent.scrollTop=0;if(p==='privacy')requestAnimationFrame(()=>{const t=[...document.querySelectorAll('#page-privacy h2')].find(x=>/身份识别|权限/.test(x.textContent));if(t)t.scrollIntoView({block:'start',behavior:ui.paused?'instant':'smooth'})});}

function remember(){store.put(ui)}
function go(page){guardRoleNavigationV11(()=>{cancelGreeting();stopPlayer();closeModal();ui.page=page;app.dataset.page3=page;home.style.display=page==='discover'?'block':'none';manager.hidden=page!=='mine';$('#settings').classList.toggle('open',page==='settings');$('#bottomNav').style.display='none';nav.querySelectorAll('button').forEach(b=>{b.classList.toggle('active',b.dataset.page3===page);b.setAttribute('aria-current',b.dataset.page3===page?'page':'false')});if(page==='settings')displaySettings(ui.settings);if(page==='mine')renderManager();enterSurface(page);remember()})}
openSettings=function(p){if(p==='services'){go('mine');return}ui.settings=p||'voice';go('settings')};
goHome=()=>go('discover');showPage=function(p){if(p==='services'){go('mine');return}displaySettings(p);if(['memory','personal','voice','privacy'].includes(p)){ui.settings=p;remember()}};
nav.onclick=e=>{let b=e.target.closest('[data-page3]');if(b)go(b.dataset.page3)};
function coverSrc(path){return h(path.startsWith('assets/covers/v25-')?path+'?v=scene2':path)}
function videoSrc(path){return h(path+'?v=fast2')}
function cardArt(s,lazy=false){return `<img class="sceneCover" ${lazy?'data-cover':'src'}="${coverSrc(s.cover)}" alt="${h(s.name)}场景封面" decoding="async">`}
function managedCover(s){const exact=byId.get(s.sceneId)||byId.get(s.id);if(exact)return exact.cover;const text=[s.name,s.trigger,...s.actions].join(' ');const file=/雨|雾|视野/.test(text)?'visibility':/儿童|孩子/.test(text)?'child':/宠物/.test(text)?'pet':/音乐|播放|音量/.test(text)?'audio':/导航|公司|出发|到达/.test(text)?'v25-commute':/空调|座椅|午休/.test(text)?'v25-welcome':'scene-master';return 'assets/covers/'+file+'.webp';}
const discover=$('.v3Discover');
const covers=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
    if(!isIntersecting)continue;
    target.src=target.dataset.cover;
    covers.unobserve(target);
  }
},{root:discover,rootMargin:'0px 0px 36px'});
function renderDiscover(){const c=categories.find(c=>c.id===ui.category),list=scenes.filter(s=>s.category===c.id);
covers.disconnect();
$('#v3Headline').innerHTML=({'smart':'让 iCAR 在合适的时机<br>主动为你做更多','fun':'一路好奇<br>一路有趣','car':'你的舒适<br>一句话就懂','travel':'想去的地方<br>一起好好抵达','life':'把生活的精彩<br>安排在路上','entertainment':'喜欢的声音与故事<br>一路相伴'})[c.id];$('#v3Description').textContent=c.subtitle+'。';$('#v3CategoryTitle').textContent=c.name;$('#v3Count').textContent=`${list.length} 个场景`;
document.querySelectorAll('[data-category3]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.category3===c.id)));
$('#v3Cards').innerHTML=list.map(s=>`<button class="v3Card" data-scene3="${s.sceneId}"><div class="v3CardArt">${cardArt(s,true)}</div><div class="v3CardCopy"><h3>${h(s.name)}</h3><p>${h(s.description)}</p><span>查看详情 <b>↗</b></span></div></button>`).join('');
$('#v3Cards').querySelectorAll('[data-cover]').forEach(img=>covers.observe(img));
}
const APP_SCENES=new Set(['find-car','sentry-plus']);
window.launchAppDemo=function(id){const sc=byId.get(id);if(!sc)return;stopPlayer();
document.querySelectorAll('.v3AppLaunch').forEach(e=>e.remove());
const ov=document.createElement('div');ov.className='v3AppLaunch';ov.setAttribute('role','dialog');ov.setAttribute('aria-label',sc.name+' APP 演示');
ov.innerHTML=`<div class="v3AppBoot"><img src="${coverSrc(sc.cover)}" alt=""><h2>${h(sc.name)}</h2><p>正在打开 APP<i class="v3BootDots"><b>.</b><b>.</b><b>.</b></i></p><span class="v3BootBar"><b></b></span></div>`;
document.body.append(ov);
ov._timer=setTimeout(()=>{ov.classList.add('ready');ov.innerHTML=`<div class="v3AppScreen"><header><img src="${coverSrc(sc.cover)}" alt=""><b>${h(sc.name)}</b><span>独立 APP · 演示示意</span><button onclick="this.closest('.v3AppLaunch').remove()">关闭</button></header><div class="v3AppBody"><img class="v3AppHero" src="${coverSrc(sc.cover)}" alt="${h(sc.name)} APP 界面示意"><div class="v3AppCopy"><h3>${h(sc.name)}</h3><p>${h(sc.description)}</p><small>此处为跳转到独立 APP 的演示界面，正式版本将在此打开对应 APP。</small></div></div></div>`},1500);
ov.onclick=e=>{if(e.target===ov){clearTimeout(ov._timer);ov.remove()}}};
window.openIntroVideo=function(){modal(`${modalCloseButton()}<div class="v3Intro"><span class="v3Eyebrow">iCAR 智能管家 · FULL INTRODUCTION</span><h2>完整介绍</h2><p class="sub">看看 iCAR 智能管家能为你做什么</p><div class="v3IntroStage"><video id="v3IntroVideo" controls playsinline preload="auto" src="${videoSrc('assets/videos/intro.mp4')}"></video><div class="v3IntroEmpty" id="v3IntroEmpty" hidden><span class="v3IntroPlay">▶</span><b>完整介绍视频</b><span>视频接入中，后续在此播放</span></div></div></div>`,'v3IntroModal');
const v=document.getElementById('v3IntroVideo'),empty=document.getElementById('v3IntroEmpty');
const showEmpty=()=>{v.hidden=true;empty.hidden=false};
v.addEventListener('error',showEmpty);v.addEventListener('loadeddata',()=>{v.hidden=false;empty.hidden=true});
if(v.error)showEmpty()};
// Keep the tires and paws planted. Only the light beams and the dog's head respond.
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const showroom=$('.v3Showroom');
const greetings=new Set();
function cancelGreeting(){
  greetings.forEach(a=>a.cancel());
  greetings.clear();
}
function respondToTap(event){
  cancelGreeting();
  if(ui.paused||reducedMotion.matches)return;
  const dog=$('.v3DogButton'), box=dog.getBoundingClientRect();
  const target=event.target.closest('button').getBoundingClientRect();
  const x=event.detail ? event.clientX : target.left+target.width/2;
  const tilt=x<box.left+box.width/2 ? -8 : 8;
  const petFirst=dog.contains(event.target);
  function cue(el,frames,duration,delay=0){
    const a=el.animate(frames,{duration,delay,easing:'cubic-bezier(.35,0,.2,1)'});
    greetings.add(a);
    a.onfinish=()=>greetings.delete(a);
  }
  showroom.querySelectorAll('.v25Lamp').forEach((lamp,i)=>{
    cue(lamp,[{opacity:0},{opacity:1,offset:.18},{opacity:.84,offset:.5},{opacity:0}],
        820,(petFirst?180:0)+(tilt<0?i:1-i)*65);
  });
  cue($('.corgiHead'),[
    {transform:'none'},
    {transform:'rotate('+tilt+'deg)',offset:.27},
    {transform:'rotate('+tilt+'deg)',offset:.46},
    {transform:'translateY(2.3%) rotateX(14deg) rotate('+tilt*.45+'deg)',offset:.66},
    {transform:'rotate(-1deg)',offset:.86},
    {transform:'none'}
  ],960,petFirst?0:85);
  cue($('.dogPedestal'),[{opacity:.5},{opacity:1,boxShadow:'0 0 28px #8ae4ff'},{opacity:.5}],850);
}
showroom.addEventListener('click',e=>{
  if(e.target.closest('.v3CarButton,.v3DogButton'))respondToTap(e);
});
reducedMotion.addEventListener('change',cancelGreeting);
function stageShow(){
  if(ui.paused||reducedMotion.matches)return;
[...document.querySelectorAll('#v3Cards .v3Card')].forEach((c,i)=>c.animate([{opacity:0,transform:'translateY(34px) scale(.93)',filter:'blur(5px)'},{opacity:1,transform:'none',filter:'blur(0px)'}],{duration:720,delay:45*(i%5),easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}));
[...document.querySelectorAll('.heroCopy>*')].forEach((el,i)=>el.animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:620,delay:85*i,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}));
document.querySelectorAll('.platformRing').forEach((r,i)=>r.animate([{transform:'scale(.85)',opacity:.95},{transform:'scale(1.55)',opacity:0}],{duration:1250,delay:170*i,easing:'cubic-bezier(.16,1,.3,1)'}));
const sweep=$('.v3Sweep');if(sweep)sweep.animate([{opacity:0,transform:'translateX(-34%)'},{opacity:.6,offset:.45},{opacity:0,transform:'translateX(34%)'}],{duration:1500,easing:'ease-in-out'});
}
$('.v3Categories').onclick=e=>{
  const b=e.target.closest('button[data-category3]');
  if(!b)return;
  respondToTap(e);
  if(b.dataset.category3===ui.category)return;
  const offset=discover.scrollTop;
  ui.category=b.dataset.category3;
  renderDiscover();
  discover.scrollTop=Math.min(offset,$('.v3Hero').offsetHeight+12);
  stageShow();
  remember();
};
$('#v3Cards').onclick=e=>{const b=e.target.closest('[data-scene3]');if(b)openDetail(b.dataset.scene3)};
// Pausing alone leaves HTTP range requests running after the modal is removed.
function stopPlayer(dispose=false){
  if(player){player();player=null}
  document.querySelectorAll('#modal video').forEach(v=>{
    v.pause();
    if(dispose){
      v.removeAttribute('src');
      v.load();
    }
  });
}
closeModal=function(){
  if($('#modal .v3Detail') && location.protocol!=='file:'){
    const url=new URL(location.href);
    if(url.searchParams.has('scene')){
      url.searchParams.delete('scene');
      history.replaceState(history.state,'',url);
    }
  }
  stopPlayer(true);original.close();if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});returnFocus=null
};
modal=function(html,cls){stopPlayer(true);original.modal(html,cls)};
function chapterButtons(chapters,videoId){
  return chapters.map((chapter,i)=>{
    const time=[chapter.start/60,chapter.start%60].map(n=>String(Math.floor(n)).padStart(2,'0')).join(':');
    return `<button class="v3Chapter" data-chapter="${i}" aria-controls="${videoId}" title="${h(chapter.text)}">
      <span>${h(chapter.name)}</span><time>${time}</time><small>${h(chapter.text)}</small>
    </button>`;
  }).join('');
}
function detailNotes(s){
  if(s.example||s.answer)return exampleNotes(s);
  if(s.agents){
    return `<h3>任务拆解，分步执行</h3>
      <p class="v3Query">${h(s.query)}</p>
      <ol class="v3AgentList">${s.agents.map(([name,task])=>`<li><strong>${h(name)}</strong>${h(task)}</li>`).join('')}</ol>
      <p class="v3Boundary">这里演示任务如何分配。「立即体验」会启动语音助手，请说出自己的需求。</p>`;
  }
  if(s.chapters){
    const buttons=chapterButtons(s.chapters,'v3Video');
    if(s.sceneId==='app-master'){
      const examples=s.query.split('\n').map(line=>`“${h(line)}”`).join('\n');
      return `<h3>你可以这样说</h3>
        <p class="v3Query">${examples}</p>
        ${buttons}
        <p class="v3Boundary">「立即体验」会启动语音助手，当前演示不会在桌面创建卡片。</p>`;
    }
    return `<h3>视频章节</h3>${buttons}
      <p class="v3Boundary">点击章节跳转播放。「立即体验」展示独立应用界面，不会发起真实支付。</p>`;
  }
  if(s.intents.length){
    const isCar=s.sceneId==='ma-car';
    const note=isCar?'仅作演示，尚未接入偏好记忆、声纹识别和多任务连续执行功能。':'能力介绍：识别自然表达 → 拆解任务 → 协同执行 → 偏好记忆。此处为规划展示；未接入真实 Memory、声纹或十任务连续执行引擎。';
    return `<h3>一次说出${isCar?'N':s.intents.length}个意图</h3>
      <p class="v3Query">“${h(s.query)}”</p>
      <ol class="v3Intents">${s.intents.map(x=>`<li>${h(x)}</li>`).join('')}</ol>
      <p class="v3Boundary">${note}</p>`;
  }
  return `<h3>场景体验</h3><p>${h(s.automation?.trigger||'在合适的时机，说出你的需求')}</p><ol>${(s.automation?.actions||[s.description,'理解需求并确认必要信息','按当前已接入能力提供反馈']).map(a=>`<li>${h(a)}</li>`).join('')}</ol><p class="v3Boundary">演示用于说明交互；实际车辆、外部应用及服务需相应接入。语音体验沿用原 Demo 能力。</p>`;
}
function videoPanel(s,live=false){
  const id=live?'v3LiveVideo':'v3Video';
  const title=live?'实车演示':'功能介绍';
  const src=live?s.liveVideo:s.video,poster=live?s.livePoster:s.poster;
  const label=s.name+(live?'实车演示视频':'原始演示视频');
  const preload=s.liveVideo?'none':'metadata';
  const video=`<video id="${id}" src="${videoSrc(src)}" ${poster?`poster="${coverSrc(poster)}"`:''} controls playsinline preload="${preload}" aria-label="${h(label)}"></video>`;
  const replay=`<button class="secondary" id="${id}Replay" aria-controls="${id}" ${s.liveVideo?`aria-label="重播${title}"`:''}>重播</button>`;
  const controls=s.liveVideo?`<div class="v3PanelTitle"><h3>${title}</h3>${replay}</div>${video}`:video+replay;
  const chapters=live?s.liveChapters:s.chapters;
  const shortcuts=s.liveVideo&&chapters
    ?`<div class="v3ChapterBar" role="group" aria-label="${title}章节">${chapterButtons(chapters,id)}</div>`:'';
  return `<div class="v3Media">${controls}${shortcuts}<p class="v3VideoError" id="${id}Error" role="status"></p></div>`;
}
// A filmed demonstration can use the same sidebar without loading a second soundtrack.
function exampleNotes(s){
  const lines=s.example?.lines;
  const query=lines?.[0][2]??s.query;
  const answer=lines?.[1][2]??s.answer;
  const followUp=lines?.[2]?.[2]??s.followUp;
  return `<h3>可以怎么说？</h3>
    <p class="v3Query">“${h(query)}”</p>
    <div class="replyExample"><strong>智能管家怎么答</strong><p>${h(answer)}</p></div>
    ${followUp?`<div class="followExample"><strong>还可以追问</strong><p>“${h(followUp)}”</p></div>`:''}
    ${s.intents.length?`<details class="moreIntents"><summary>展开原来的 ${s.intents.length} 项完整指令</summary><p>${h(s.query)}</p><ol class="v3Intents">${s.intents.map(x=>`<li>${h(x)}</li>`).join('')}</ol></details>`:''}
    ${s.sceneId==='fortune'?'<p class="v3Boundary">星座解读仅供娱乐。</p>':''}`;
}
function clockText(value){
  return [value/60,value%60].map(n=>String(Math.floor(n)).padStart(2,'0')).join(':');
}
function dialoguePanel(s){
  const {duration,lines}=s.example;
  return `<div class="v3Media">
    <audio id="v3Dialogue" preload="metadata" src="assets/videos/${s.sceneId}-dialogue.mp3?v=dazi2"></audio>
    <button type="button" id="v3Visual" class="dialogueStage" aria-label="播放${h(s.name)}模拟对话" aria-controls="v3Dialogue">
      ${cardArt(s)}
      <span class="voiceBadge"><span class="voiceMeter" aria-hidden="true">${'<i></i>'.repeat(5)}</span><span id="v3Speaker">模拟对话</span></span>
      <span class="dialogueCaption"><b id="v3FrameTitle">${h(lines[0][1])}</b><span id="v3FrameText">${h(lines[0][2])}</span></span>
    </button>
    <div class="v3PlayerControls">
      <button id="v3Play" aria-controls="v3Dialogue">播放</button>
      <input id="v3Seek" type="range" min="0" max="${duration}" value="0" step="0.01" aria-label="对话进度">
      <span id="v3Time">00:00 / ${clockText(duration)}</span>
      <button id="v3Replay" aria-controls="v3Dialogue">重播</button>
    </div>
    <p id="v3AudioError" class="v3VideoError" role="status"></p>
  </div>`;
}
function bindDialogue(s){
  const media=$('#v3Dialogue'),play=$('#v3Play'),visual=$('#v3Visual'),seek=$('#v3Seek');
  const {lines,duration}=s.example;
  const error=$('#v3AudioError');
  let last=-1,frame;
  function paint(){
    cancelAnimationFrame(frame);
    const t=media.currentTime, total=Number.isFinite(media.duration)?media.duration:duration;
    const running=!media.paused&&!media.ended;
    const index=lines.findLastIndex(row=>t>=row[0]);
    const line=lines[Math.max(0,index)];
    if(last!==index){
      $('#v3FrameTitle').textContent=line[1];
      $('#v3FrameText').textContent=line[2];
      last=index;
    }
    const speaker=media.ended?'对话结束':!running&&!t?'模拟对话':index%2?'iCAR 智能管家':'车主';
    if($('#v3Speaker').textContent!==speaker)$('#v3Speaker').textContent=speaker;
    visual.classList.toggle('playing',running);
    visual.classList.toggle('replying',index%2===1);
    const label=running?'暂停':media.ended?'重播':'播放';
    if(play.textContent!==label){
      play.textContent=label;
      visual.setAttribute('aria-label',label+s.name+'模拟对话');
    }
    if(Number(seek.max)!==total)seek.max=total;
    seek.value=t;
    const time=clockText(t)+' / '+clockText(total);
    if($('#v3Time').textContent!==time)$('#v3Time').textContent=time;
    if(running)frame=requestAnimationFrame(paint);
  }
  const report=()=>{error.textContent='对话加载失败，请重新播放。'};
  function start(replay=false){
    error.textContent='';
    if(media.error)media.load();
    if(replay||media.ended)media.currentTime=0;
    media.play().catch(err=>{if(err.name!=='AbortError')report()});
  }
  play.onclick=visual.onclick=()=>media.paused?start():media.pause();
  $('#v3Replay').onclick=()=>start(true);
  seek.oninput=()=>{media.currentTime=Number(seek.value);paint()};
  media.onloadedmetadata=media.onplay=media.onpause=media.onseeked=media.onended=paint;
  media.onerror=report;
  if(media.error)report();
  player=()=>{
    cancelAnimationFrame(frame);
    media.onloadedmetadata=media.onplay=media.onpause=media.onseeked=media.onended=media.onerror=null;
    media.pause();
  };
  paint();
}
// Fallback for scenes with no video or recorded dialogue.
function silentPanel(s){
  return `<div class="v3Media"><div class="v3DemoVisual">${cardArt(s)}
    <span>场景介绍 · 动画演示</span><h3 id="v3FrameTitle">${h(s.name)}</h3>
    <p id="v3FrameText">点击播放，了解这个场景</p><div class="v3DemoPulse"></div>
  </div><div class="v3PlayerControls">
    <button id="v3Play">播放</button>
    <input id="v3Seek" type="range" min="0" max="20" value="0" step="0.1" aria-label="演示进度">
    <span id="v3Time">00:00 / 00:20</span><button id="v3Replay">重播</button>
  </div></div>`;
}
function bindSilentPanel(s){
  const phases=[
    ['场景触发',s.description],['理解需求','理解本次表达，明确所需能力'],
    ['执行与确认','必要时先确认，再按可用能力处理'],['结果反馈','返回明确结果，支持取消或继续表达']
  ];
  const seek=$('#v3Seek'),play=$('#v3Play');
  let timer=null;
  function paint(t,running){
    if(!running||t>=20){
      clearInterval(timer);
      timer=null;
    }else if(!timer){
      timer=setInterval(()=>paint(Math.min(20,Number(seek.value)+.1),true),100);
    }
    seek.value=t;
    const [title,words]=phases[Math.min(3,Math.floor(t/5))];
    $('#v3FrameTitle').textContent=title;
    $('#v3FrameText').textContent=words;
    $('#v3Time').textContent=clockText(t)+' / 00:20';
    play.textContent=timer?'暂停':t>=20?'重播':'播放';
    $('.v3DemoVisual').classList.toggle('playing',!!timer);
  }
  play.onclick=()=>paint(Number(seek.value)%20,!timer);
  $('#v3Replay').onclick=()=>paint(0,true);
  seek.oninput=()=>paint(Number(seek.value),!!timer);
  player=()=>clearInterval(timer);
}
function detailBody(s){
  if(s.liveVideo){
    return `<div class="v3DetailBody v3VideoPair">
      ${videoPanel(s)}${videoPanel(s,true)}
      ${s.chapters?'':`<details class="v3SceneNotes"><summary>场景说明</summary><aside>${detailNotes(s)}</aside></details>`}
    </div>`;
  }
  const media=s.video?videoPanel(s):s.example?dialoguePanel(s):silentPanel(s);
  return `<div class="v3DetailBody${s.example||s.answer?' exampleBody':''}">${media}<aside>${detailNotes(s)}</aside></div>`;
}
function bindDetailVideos(s){
  const videos=document.querySelectorAll('#modal .v3Media video');
  for(const video of videos){
    const error=$('#'+video.id+'Error');
    const reportError=()=>{error.textContent='视频暂时无法播放，请确认文件完整或使用支持 MP4 的浏览器。'};
    video.onerror=reportError;
    if(video.error)reportError();
    const pauseOthers=()=>videos.forEach(other=>{
      if(other===video)return;
      other.pause();
      if(other.networkState===other.NETWORK_LOADING){
        // Reset via src so the browser honors preload="none". Calling load() here would fetch again.
        const time=other.currentTime;
        const src=other.getAttribute('src');
        other.removeAttribute('src');
        other.setAttribute('src',src);
        other.currentTime=time;
      }
    });
    video.onplay=()=>{if(!video.paused)pauseOthers()};
    const playFrom=start=>{
      pauseOthers();
      video.currentTime=start;
      video.play().catch(err=>{if(err.name!=='AbortError')reportError()});
    };
    $('#'+video.id+'Replay').onclick=()=>playFrom(0);
    const chapters=video.id==='v3LiveVideo'?s.liveChapters:s.chapters;
    if(chapters){
      const buttons=document.querySelectorAll(`#modal .v3Chapter[aria-controls="${video.id}"]`);
      const update=()=>buttons.forEach((b,i)=>{
        const next=chapters[i+1];
        b.setAttribute('aria-current',String(video.currentTime>=chapters[i].start&&(!next||video.currentTime<next.start)));
      });
      buttons.forEach((b,i)=>b.onclick=()=>playFrom(chapters[i].start));
      video.ontimeupdate=update;
      update();
    }
  }
}
function openDetail(id){let s=byId.get(id);if(!s)return;cleanupDemoPlayer();cleanupVoiceExperience();cleanupSceneVoice();try{speechSynthesis.cancel()}catch{}returnFocus=document.activeElement;
modal(`<section class="v3Detail">
  <header><div><span class="v3Eyebrow">${categories.find(c=>c.id===s.category).name}</span><h2>${h(s.name)}</h2><p>${h(s.detailDescription||s.description)}</p></div>${modalCloseButton()}</header>
  ${detailBody(s)}
  <footer><span>${id==='find-car'?'演示不会开启麦克风或发起支付':s.example?'模拟演示，不开启麦克风或执行真实操作':'播放介绍不会开启麦克风'}</span><div>${s.automation?`<button class="secondary" onclick="openScene('${s.sceneId}')">配置场景</button>`:''}${id==='scene-master'?'<button class="secondary" id="v3CreateFromDetail">创建我的场景</button>':''}${id==='persona'?'<button class="secondary" id="v3RoleFromDetail">设置人设</button>':''}<button class="ghost" onclick="closeModal()">返回</button>${APP_SCENES.has(id)?'<button class="primary" id="v3AppJump">立即体验</button>':'<button class="primary" id="v3Experience">立即体验</button>'}</div></footer>
</section>`,s.liveVideo?'v3DetailModal v3DualModal':'v3DetailModal');
if($('#v3Experience'))$('#v3Experience').onclick=()=>{stopPlayer();try{speechSynthesis.cancel()}catch{}let valid=SKILL_TABS.some(t=>t.name===s.domain&&t.skills.includes(s.legacySkill));original.startVoice(valid?s.domain:'全局语音',valid?s.legacySkill:'Claw 全能助手')};if($('#v3AppJump'))$('#v3AppJump').onclick=()=>launchAppDemo(id);
if($('#v3CreateFromDetail'))$('#v3CreateFromDetail').onclick=()=>{go('mine');createScene()};if($('#v3RoleFromDetail'))$('#v3RoleFromDetail').onclick=()=>{closeModal();openSettings('personal')};
if(s.video)return bindDetailVideos(s);
if(s.example)bindDialogue(s);else bindSilentPanel(s);
}
function triggerType(s){return s.triggerType||(/工作日|每天|点|早上|晚上|周末/.test(s.trigger)?'时间':/附近|到达|途经|地点/.test(s.trigger)?'地点':/上车|离车|驻车|锁车|车门/.test(s.trigger)?'车辆状态':/检测|雨|雾|温度/.test(s.trigger)?'环境感知':'其他')}
function managed(){return S.services.filter(s=>!s.template&&!s.legacyHidden&&(presetIds.has(s.id)||s.source==='我的场景')&&(S.loggedIn||s.source!=='我的场景'))}
function renderManager(){if(!$('#v3Grid'))return;const grid=$('#v3Grid'),oldRects={};grid.querySelectorAll('[data-id]').forEach(el=>oldRects[el.dataset.id]=el.getBoundingClientRect());ui.usage=ui.usage||{};const usage=id=>ui.usage[id]||0;let all=managed(),q=ui.search.trim().toLowerCase(),list=all.filter(s=>(!q||[s.name,s.trigger,...s.actions].join(' ').toLowerCase().includes(q))&&(!ui.source||(ui.source==='preset')===(s.source==='iCAR 官方')));list=list.map((s,i)=>({s,i})).sort((a,b)=>((b.s.enabled?1:0)-(a.s.enabled?1:0))||(usage(b.s.id)-usage(a.s.id))||(a.i-b.i)).map(x=>x.s);document.querySelectorAll('[data-source3]').forEach(b=>b.classList.toggle('active',ui.source===b.dataset.source3));const pc=$('#v3PresetCount'),cc=$('#v3CustomCount');if(pc)pc.textContent=all.filter(x=>x.source==='iCAR 官方').length+' 个场景';if(cc)cc.textContent=all.filter(x=>x.source!=='iCAR 官方').length+' 个场景';
$('#v3ManagerCount').innerHTML=`<span>${list.length} / ${all.length} 个场景</span>${!S.loggedIn?'<span>当前为访客，登录后恢复我创建的场景 <button onclick="loginFlow()">登录</button></span>':'<span>按条件触发 · 权限状态实时联动</span>'}`;
grid.innerHTML=list.map(s=>{const miss=depStatus(s),custom=s.source==='我的场景';return `<article class="v3ManageCard" data-id="${h(s.id)}"><div class="v3ManageArt"><img src="${coverSrc(managedCover(s))}" alt="${h(s.name)}场景封面" decoding="async"></div><header><span>${custom?'我创建的':'iCAR预设'}</span><button class="switch ${s.enabled?'on':''}" role="switch" aria-checked="${s.enabled}" aria-label="${h(s.name)}开关" data-toggle3="${h(s.id)}"><i></i></button></header><h3>${h(s.name)}</h3><dl><dt>${h(triggerType(s))}触发</dt><dd>${h(s.trigger)}</dd><dt>执行动作</dt><dd>${s.actions.map(h).join(' · ')}</dd></dl><footer><span class="${miss.length?'needs':''}">${miss.length?'需要 '+miss.join('、'):s.enabled?'已开启':'已关闭'}</span><button data-detail3="${h(s.id)}">${custom?'查看 / 编辑':'查看'} ↗</button></footer></article>`}).join('')||'<div class="v3Empty"><h2>没有匹配的场景</h2><p>试试其他关键词，或清除筛选后查看全部。</p><button onclick="const i=document.getElementById(\'v3Search\');i.value=\'\';i.dispatchEvent(new Event(\'input\'))">清除搜索</button></div>';if(!ui.paused&&!matchMedia('(prefers-reduced-motion: reduce)').matches)grid.querySelectorAll('[data-id]').forEach(el=>{const o=oldRects[el.dataset.id];if(!o)return;const n=el.getBoundingClientRect(),dx=o.left-n.left,dy=o.top-n.top;if(dx||dy)el.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}],{duration:450,easing:'cubic-bezier(.16,1,.3,1)'})});}
let silentToggle=false;$('#v3Grid').onclick=e=>{let t=e.target.closest('[data-toggle3]'),d=e.target.closest('[data-detail3]');if(t){silentToggle=true;toggleService(t.dataset.toggle3);silentToggle=false}if(d)openScene(d.dataset.detail3)};
$('#v3Search').value=ui.search;$('#v3Search').addEventListener('input',e=>{ui.search=e.target.value;renderManager();remember()});
document.querySelectorAll('[data-source3]').forEach(b=>b.onclick=()=>{ui.source=ui.source===b.dataset.source3?'':b.dataset.source3;renderManager();remember()});
const priorToggle=toggleService;toggleService=function(id){const svc=S.services.find(x=>x.id===id);if(svc&&!svc.enabled){ui.usage=ui.usage||{};ui.usage[id]=(ui.usage[id]||0)+1;remember()}if(silentToggle){const _t=window.toast,_m=window.modal;window.toast=()=>{};window.modal=()=>{};try{priorToggle(id)}finally{window.toast=_t;window.modal=_m}if(typeof hideModalV11==='function')hideModalV11()}else priorToggle(id);renderManager()};
renderHome=function(){original.home()};renderServices=function(){original.services();renderManager()};
function setPaused(){cancelGreeting();if(ui.paused)document.getAnimations().forEach(a=>a.pause());else document.getAnimations().forEach(a=>a.play());document.body.classList.toggle('v3Paused',ui.paused);$('#v3Pause').textContent=ui.paused?'继续动效':'暂停动效';$('#v3Pause').setAttribute('aria-pressed',String(ui.paused));remember()};$('#v3Pause').onclick=()=>{ui.paused=!ui.paused;setPaused()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#modalWrap').classList.contains('open'))closeModal()});
const priorSave=save;save=function(){S.services.forEach(s=>s.sceneId=s.id);priorSave()};
const priorLogout=logoutFlow;logoutFlow=function(){priorLogout();const action=window._confirm;if(action)window._confirm=()=>{action();go('discover')}};
window.ICAR_V3={openDetail,go,renderManager,catalog:ICAR_CATALOG};
// Open the requested catalog detail without starting playback or microphone capture.
const linkedScene=byId.get(new URLSearchParams(location.search).get('scene'));
if(linkedScene){
  ui.page='discover';
  ui.category=linkedScene.category;
}
renderDiscover();renderAll();setPaused();go(['discover','mine','settings'].includes(ui.page)?ui.page:'discover');
if(linkedScene){
  const card=$('[data-scene3="'+linkedScene.sceneId+'"]');
  card?.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
  openDetail(linkedScene.sceneId);
}
})();
