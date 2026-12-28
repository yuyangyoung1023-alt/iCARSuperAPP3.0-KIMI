// Start npm run dev first. Run with Node and Playwright available on NODE_PATH.
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const base = 'http://127.0.0.1:7100/';
const preview = process.env.PREVIEW_DIR;

(async () => {
  const browser = await chromium.launch({channel: 'chrome'});
  try {
    const p = await browser.newPage({viewport:{width:1280,height:720}});
    p.setDefaultTimeout(15000);
    const errors = [];
    p.on('pageerror', err => errors.push(err.message));
    p.on('response', res => { if(res.status() >= 400) errors.push(res.url()); });
    await p.addInitScript(() => {
      window.micCount = 0;
      Object.defineProperty(navigator.mediaDevices,'getUserMedia',{value:async()=>{
        window.micCount++;
        throw new DOMException('Test only','NotAllowedError');
      }});
    });
    const snap = name => preview && p.screenshot({path:path.join(preview,name+'.png')});
    const cards = () => p.locator('.v3Card').evaluateAll(nodes=>nodes.map(n=>n.dataset.scene3));
    const close = () => p.locator('.v3Detail .modalClose').click();
    const clickCard = id => p.locator('[data-scene3="'+id+'"]').click();
    const select = id => p.locator('[data-category3="'+id+'"]').click();
    const motion = () => p.evaluate(()=>['.v25Lamp','.corgiHead'].map(selector=>
      document.querySelector(selector).getAnimations().length));
    await p.goto(base);
    await p.waitForFunction(()=>document.querySelectorAll('.v3Card').length===16);
    assert.equal(await p.locator('.brand').innerText(),'iCAR 智能管家');
    assert.equal(await p.title(),'iCAR 智能管家 · 超级 APP');
    const first = ['find-car','sentry-plus','ma-car','distributed-agents','app-master'];
    assert.deepEqual((await cards()).slice(0,5),first);
    assert.equal(await p.locator('#v3More,[data-slide]').count(),0);
    await p.waitForTimeout(950);
    await snap('home');
    for(const [width,height] of [[1280,720],[1600,900],[1920,1080],[1512,982],[2560,1080]]) {
      await p.setViewportSize({width,height});
      const misaligned = await p.evaluate(()=>{
        const rect = s=>document.querySelector(s).getBoundingClientRect();
        const car = rect('.v25'), lamps = rect('.v3Lamps'), dog = rect('.v3DogButton');
        const cards = [...document.querySelectorAll('.v3Card')];
        return [car.width<200, Math.abs(car.height/ car.width - 470/825)>.01,
          car.y<0, car.right>innerWidth, dog.right>innerWidth, Math.abs(dog.bottom-rect('.dogPedestal').top-rect('.dogPedestal').height/2)>2,
          Math.abs(car.left-lamps.left)>1, Math.abs(car.bottom-lamps.bottom)>1,
          cards.some(c=>c.scrollHeight>c.clientHeight+2 || c.getBoundingClientRect().right>innerWidth+1),
          cards[0].getBoundingClientRect().top>=innerHeight,rect('.v3Card:last-child').bottom<=innerHeight];
      });
      assert.ok(!misaligned.some(Boolean),width+' layout '+JSON.stringify(misaligned));
      if(width===1600)await snap('wide');
    }
    await p.setViewportSize({width:1280,height:720});
    for (const target of ['.v3CarButton','.v3DogButton','[data-category3="smart"]']) {
      await p.locator(target).click();
      assert.deepEqual(await motion(),[1,1]);
    }
    if(preview){
      await p.evaluate(()=>document.querySelectorAll('.v25Lamp,.corgiHead').forEach(el=>{
        for(const a of el.getAnimations()){a.pause();a.currentTime=385;}
      }));
      await snap('tap');
    }
    await p.locator('#v3Pause').click();
    await p.locator('.v3CarButton').click();
    assert.deepEqual(await motion(),[0,0]);
    await p.locator('#v3Pause').click();
    await p.emulateMedia({reducedMotion:'reduce'});
    await p.locator('.v3DogButton').press('Enter');
    assert.deepEqual(await motion(),[0,0]);
    await p.emulateMedia({reducedMotion:'no-preference'});
    const ids=[];
    for (const [category,count] of Object.entries({smart:16,fun:8,car:5,travel:5,life:5,entertainment:3})){
      await select(category);
      assert.equal(await p.locator('[data-category3][aria-selected="true"]').count(),1);
      const visible=await cards();
      if(category==='smart')assert.deepEqual(visible.slice(0,6),[...first,'scene-master']);
      assert.equal(visible.length,count);
      assert.deepEqual(await motion(),[1,1]);
      ids.push(...visible);
      const titles=await p.locator('.v3Card h3').allTextContents();
      assert.ok(titles.every(s=>!/[（(]MA[）)]/.test(s)));
      // Wait for the actual lazy source assignment before decoding the card.
      for(const img of await p.locator('.v3Card img').elementHandles()){
        if(!await img.getAttribute('src')){
          await img.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
        }
        await p.waitForFunction(el=>el.hasAttribute('src')&&el.complete,img);
        await img.evaluate(el=>el.decode());
      }
      await p.locator('.v3Discover').evaluate(e=>e.scrollTop=0);
    }
    assert.equal(new Set(ids).size,42);
    assert.ok(!ids.includes('parking-pay'));
    await select('smart');
    for(const id of ids){
      await p.evaluate(id=>ICAR_V3.openDetail(id),id);
      assert.equal(await p.locator('.v3Detail').count(),1);
      if(id.startsWith('ma-')){
        const isCar=id==='ma-car';
        assert.equal(await p.locator('.v3Intents li').count(),isCar?8:10);
        assert.equal(await p.locator('.v3Detail aside h3').textContent(),isCar?'一次说出N个意图':'可以怎么说？');
      }
      await p.evaluate(()=>closeModal());
    }
    const videoURL=name=>'assets/videos/'+name+'.mp4?v=fast2';
    const video=p.locator('#v3Video');
    const pair=p.locator('.v3VideoPair video');
    const live=p.locator('#v3LiveVideo');
    const pairCases={
      'find-car':{intro:'find-car-parking',real:'find-car-parking-live',durations:[50.144,330.095],widths:[854,1280]},
      'sentry-plus':{intro:'哨兵PLUS',real:'sentry-plus-live',durations:[24.54,26.2],widths:[1344,1280]}
    };
    const checkPlaying=async (id,index)=>{
      const {durations,widths}=pairCases[id];
      const v=pair.nth(index);
      assert.ok(await v.evaluate((el,{duration,width})=>el.readyState>=1 &&
        Math.abs(el.duration-duration)<0.08 && el.videoWidth===width,
        {duration:durations[index],width:widths[index]}));
      assert.ok(await pair.nth(1-index).evaluate(el=>el.paused && el.networkState!==el.NETWORK_LOADING),
        'The other video should not keep downloading');
    };
    const checkPair=async id=>{
      const {intro,real}=pairCases[id];
      await live.waitFor();
      assert.deepEqual(await pair.evaluateAll(items=>items.map(v=>v.getAttribute('src'))),
        [intro,real].map(videoURL));
      assert.equal(await live.getAttribute('poster'),'assets/covers/'+real+'.jpg');
      assert.deepEqual(await p.locator('.v3PanelTitle h3').allTextContents(),['功能介绍','实车演示']);
      assert.ok(await pair.evaluateAll(items=>items.every(v=>v.controls && v.paused &&
        v.preload==='none' && v.readyState===0)));
    };
    for(const id of Object.keys(pairCases)){
      await clickCard(id);
      await checkPair(id);
      const layoutIssues=[];
      for(const [width,height] of [[1280,720],[1366,768],[1600,900],[1920,1080],[2560,1080],[1024,600],
          [960,540],[800,480],[844,390],[768,1024],[600,960],[390,844],[375,667],[320,568]]){
        await p.setViewportSize({width,height});
        const metrics=await p.locator('.v3DualModal').evaluate(el=>{
          const modal=el.getBoundingClientRect(),body=el.querySelector('.v3VideoPair');
          const [a,b]=[...el.querySelectorAll('video')].map(v=>v.getBoundingClientRect());
          const sideBySide=a.right<=b.left && Math.abs(a.top-b.top)<1;
          const stacked=a.bottom<=b.top && Math.abs(a.left-b.left)<1;
          const clipped=[...el.querySelectorAll('.v3ChapterBar button,.v3PanelTitle,footer')].some(n=>n.scrollWidth>n.clientWidth+1);
          return {clipped,sideBySide,stacked,width:Math.round(a.width),height:Math.round(a.height),
            equal:Math.abs(a.width-b.width)<1&&Math.abs(a.height-b.height)<1,
            overflowX:Math.max(el.scrollWidth-el.clientWidth,body.scrollWidth-body.clientWidth),
            overflowY:Math.max(el.scrollHeight-el.clientHeight,body.scrollHeight-body.clientHeight),
            inView:modal.left>=0&&modal.right<=innerWidth+1&&modal.top>=0&&modal.bottom<=innerHeight+1};
        });
        if(metrics.clipped || !metrics.equal || !metrics.inView || metrics.overflowX>1 || metrics.overflowY>1 ||
           !(width>=700?metrics.sideBySide:metrics.stacked))layoutIssues.push({id,width,height,metrics});
        if([1280,844,390,320].includes(width)&&preview){
          await p.locator('.v3DualModal').screenshot({path:path.join(preview,id+'-'+width+'.png'),animations:'disabled'});
        }
      }
      assert.deepEqual(layoutIssues,[]);
      await p.setViewportSize({width:1280,height:720});
      await pair.evaluateAll(items=>items.forEach(v=>v.muted=true));
      if(id==='find-car'){
        await snap('parking');
        const chapter=(vid,text)=>p.locator('.v3Chapter[aria-controls="'+vid+'"]').filter({hasText:text});
        assert.equal(await p.locator('.v3ChapterBar button:visible').count(),4);
        await video.evaluate(v=>{v.currentTime=29.8;return v.play()});
        await p.waitForFunction(()=>document.querySelector('#v3Video').currentTime>30.3);
        await p.locator('.v3Chapter[aria-current=true]').filter({hasText:'停车缴费'}).waitFor();
        await chapter('v3LiveVideo','手机寻车').click();
        await p.waitForFunction(()=>document.querySelector('#v3LiveVideo').currentTime>165.1);
        assert.ok(await video.evaluate(v=>v.paused && v.currentTime>30));
        await chapter('v3Video','寻车').click();
        assert.ok(await video.evaluate(v=>!v.paused && v.currentTime<1));
        assert.ok(await live.evaluate(v=>v.paused && v.currentTime>=165));
        await chapter('v3LiveVideo','出口扫码').click();
        await p.waitForFunction(()=>document.querySelector('#v3LiveVideo').currentTime>300.2);
        assert.ok(await video.evaluate(v=>v.paused && v.currentTime<2));
        await chapter('v3Video','停车缴费').click();
        assert.ok(await video.evaluate(v=>v.currentTime>=30.07 && v.currentTime<31));
        assert.ok(await live.evaluate(v=>v.paused && v.currentTime>=300));
        await video.evaluate(v=>{v.pause();v.currentTime=0});
      }
      await video.evaluate(v=>v.play());
      await p.waitForFunction(()=>document.querySelector('#v3Video').currentTime>.2);
      await checkPlaying(id,0);
      await live.evaluate(v=>{v.currentTime=12;return v.play()});
      await p.waitForFunction(()=>document.querySelector('#v3LiveVideo').currentTime>12.2);
      await checkPlaying(id,1);
      assert.ok(await video.evaluate(v=>v.paused));
      await p.locator('#v3VideoReplay').click();
      assert.ok(await live.evaluate(v=>v.paused && v.currentTime>=12));
      await p.waitForFunction(()=>document.querySelector('#v3Video').currentTime>.1);
      assert.ok(await video.evaluate(v=>!v.paused && v.currentTime<2));
      await p.locator('#v3LiveVideoReplay').click();
      assert.ok(await video.evaluate(v=>v.paused));
      await p.waitForFunction(()=>document.querySelector('#v3LiveVideo').currentTime>.1);
      assert.ok(await live.evaluate(v=>!v.paused && v.currentTime<2));
      await p.locator('#v3AppJump').click();
      assert.ok(await pair.evaluateAll(items=>items.every(v=>v.paused)));
      await p.locator('.v3AppScreen button').click();
      if(id==='sentry-plus'){
        await p.locator('.v3SceneNotes summary').click();
        assert.ok(await p.locator('.v3SceneNotes aside').isVisible());
        await p.locator('.v3SceneNotes summary').click();
      }
      const playing=await live.elementHandle();
      await live.evaluate(v=>v.play());
      await close();
      assert.ok(await playing.evaluate(v=>v.paused && !v.hasAttribute('src')));
      await playing.dispose();
      assert.equal(await p.evaluate(()=>window.micCount),0);
    }
    const checkVideo = async (id,duration,seek,snapshot,width=1920,height=1080) => {
      assert.equal(await video.getAttribute('src'),videoURL(id));
      assert.equal(await video.getAttribute('poster'),'assets/covers/'+id+'-poster.jpg');
      assert.equal(await p.locator('#v3Play').count(),0);
      assert.ok(await p.locator('#v3Experience').isVisible());
      await video.evaluate(v=>{v.muted=true;return v.play()});
      await p.waitForFunction(()=>document.querySelector('#v3Video').currentTime>0.25);
      assert.deepEqual(await video.evaluate(v=>[v.videoWidth,v.videoHeight]),[width,height]);
      assert.ok(Math.abs(await video.evaluate(v=>v.duration)-duration)<0.05);
      await video.evaluate((v,time)=>{v.pause();v.currentTime=time},seek);
      await p.waitForFunction(time=>{
        const v=document.querySelector('#v3Video');
        return v.paused&&!v.seeking&&v.readyState>=2&&Math.abs(v.currentTime-time)<0.1;
      },seek);
      await snap(snapshot);
      await p.locator('#v3VideoReplay').click();
      await p.waitForFunction(()=>{const v=document.querySelector('#v3Video');return !v.paused&&v.currentTime>0&&v.currentTime<2});
      assert.equal(await p.evaluate(()=>window.micCount),0);
    };
    await clickCard('ma-car');
    const carQuery="主驾空调调到24度，副驾打开座椅通风，四个车窗全部关上，导航去光华路中央电视台，选一条不堵车的路线，驾驶模式切到舒适模式，播放一首周杰伦的青花瓷，音量调到40%";
    assert.equal(await p.locator('.v3Query').innerText(),'“'+carQuery+'”');
    assert.deepEqual(await p.locator('.v3Intents li').allTextContents(),carQuery.split('，'));
    assert.ok(await p.locator('.v3Detail aside').evaluate(el=>el.lastElementChild.getBoundingClientRect().bottom<=el.getBoundingClientRect().bottom+1));
    await p.waitForFunction(()=>document.querySelector('#v3Video')?.readyState>=1);
    await snap('car-detail');
    await checkVideo('ma-car',50.2,25,'ma-car');
    await close();
    await clickCard('app-master');
    assert.match(await p.locator('.v3Detail header p').innerText(),/自然语言.*桌面卡片.*语音交互界面（VUI）/);
    const appQuery=await p.locator('.v3Query').innerText();
    assert.match(appQuery,/天气卡片.*\n.*露营卡片.*\n.*语音助手/);
    assert.ok(await p.locator('.v3Detail aside').evaluate(el=>el.lastElementChild.getBoundingClientRect().bottom<=el.getBoundingClientRect().bottom+1));
    await p.waitForFunction(()=>document.querySelector('#v3Video')?.readyState>=1);
    await snap('app-master');
    await checkVideo('app-master',181.933,90,'app-master-playing',1280,720);
    const resultChapter=p.locator('.v3Chapter').filter({hasText:'查看卡片效果'});
    assert.equal(await resultChapter.locator('time').textContent(),'02:31');
    await resultChapter.click();
    await p.waitForFunction(()=>{
      const v=document.querySelector('#v3Video');
      return !v.paused&&!v.seeking&&v.readyState>=2&&v.currentTime>=151&&v.currentTime<154;
    });
    assert.equal(await p.evaluate(()=>window.micCount),0);
    await snap('app-master-result');
    await close();
    await clickCard('distributed-agents');
    const agentQuery="首轮：我要去从五道口去颐和园，顺路去紫光园买个酸奶\n二轮：不去紫光园了， 买杯咖啡吧";
    assert.equal(await p.locator('.v3Detail aside h3').textContent(),'任务拆解，分步执行');
    assert.equal(await p.locator('.v3Detail header p').innerText(),'多轮对话中，随时调整途经点');
    assert.equal(await p.locator('.v3Query').innerText(),agentQuery);
    assert.equal(await p.locator('.v3AgentList li').count(),3);
    assert.match(await p.locator('.v3AgentList').innerText(),/紫光园买酸奶[\s\S]*取消紫光园[\s\S]*咖啡店/);
    await p.waitForFunction(()=>document.querySelector('#v3Video')?.readyState>=1);
    await snap('agents');
    await checkVideo('distributed-agents',78,39,'agents-playing');
    await p.locator('#v3Experience').click();
    assert.equal(await p.evaluate(()=>window.micCount),1);
    await p.evaluate(()=>closeModal());
    await p.locator('[data-page3="mine"]').click();
    assert.equal(await p.locator('.v3ManageCard').count(),12);
    await p.evaluate(()=>navigator.serviceWorker.ready.then(()=>true));
    for(const id of Object.keys(pairCases)){
      const response=await p.goto(base+'?scene='+id);
      assert.ok(response.fromServiceWorker());
      await checkPair(id);
      await p.reload();
      await checkPair(id);
      await close();
    }
    for(const [id,query] of [['ma-car','“'+carQuery+'”'],['distributed-agents',agentQuery],['app-master',appQuery]]){
      const response=await p.goto(base+'?scene='+id);
      assert.ok(response.fromServiceWorker());
      await video.waitFor();
      assert.equal(await video.getAttribute('src'),videoURL(id));
      assert.equal(await p.locator('.v3Query').innerText(),query);
      assert.equal(await p.locator('#v3Play').count(),0);
      assert.equal(await p.evaluate(()=>window.micCount),0);
      await close();
      assert.equal(p.url(),base);
      await p.reload();
      await clickCard(id);
      assert.equal(await video.getAttribute('src'),videoURL(id));
      await close();
    }
    assert.deepEqual(errors,[]);
    console.log('PASS: 5 home sizes, 14 dual-player sizes, playback switching, 42 scenes, media chapters, app jump, voice, manager');
  } finally {
    await browser.close();
  }
})().catch(err=>{console.error(err);process.exitCode=1;});
