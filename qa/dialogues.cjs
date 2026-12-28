// Run with scripts/dev-server.py on port 7100. Opens one scene at a time.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const base='http://127.0.0.1:7100/';
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try{
    const p=await browser.newPage({viewport:{width:1280,height:720},reducedMotion:'reduce'});
    const requests=[],errors=[];
    p.on('request',r=>{if(/\.(mp3|mp4)(\?|$)/.test(r.url()))requests.push(r.url())});
    p.on('pageerror',e=>errors.push(e.message));
    p.on('response',r=>{if(r.status()>=400)errors.push([r.url(),r.status()])});
    p.setDefaultTimeout(6000);
    await p.addInitScript(()=>{
      window.micCount=0;
      Object.defineProperty(navigator.mediaDevices,'getUserMedia',{value:async()=>{
        window.micCount++;
        throw new DOMException('Test only','NotAllowedError');
      }});
    });
    await p.goto(base,{waitUntil:'networkidle'});
    assert.deepEqual(requests,[],'Discovery should not preload movies or audio');
    assert.equal(await p.locator('.v3Card img[src]').count()<16,true);
    const ids=await p.evaluate(()=>ICAR_CATALOG.scenes.filter(s=>s.example).map(s=>s.sceneId));
    assert.equal(ids.length,36);
    await p.evaluate(()=>ICAR_V3.openDetail('manual'));
    const manual=p.locator('#v3Video');
    assert.equal(await p.locator('#modal audio,#v3Play').count(),0);
    assert.equal(await manual.getAttribute('src'),'assets/videos/manual.mp4?v=fast2');
    assert.equal(await manual.getAttribute('poster'),'assets/covers/manual-poster.jpg');
    assert.equal(await p.locator('.v3Detail aside h3').innerText(),'可以怎么说？');
    assert.equal(await p.locator('.v3Query').innerText(),'“中控屏有哪些功能”');
    assert.match(await p.locator('.replyExample p').innerText(),/3D 车模/);
    assert.equal(await p.locator('.followExample p').innerText(),'“如何自定义中控屏界面？”');
    await p.waitForFunction(()=>document.querySelector('#v3Video')?.readyState>=1);
    assert.ok(await manual.evaluate(v=>v.paused&&v.controls&&v.videoWidth===1920&&Math.abs(v.duration-64.067)<.1));
    await manual.evaluate(v=>{v.muted=true;v.currentTime=35;return v.play()});
    await p.waitForFunction(()=>document.querySelector('#v3Video').currentTime>35.1);
    await p.locator('#v3VideoReplay').click();
    await p.waitForFunction(()=>{const v=document.querySelector('#v3Video');return !v.paused&&v.currentTime<2});
    const playing=await manual.elementHandle();
    await p.evaluate(()=>closeModal());
    assert.ok(await playing.evaluate(v=>v.paused));
    await playing.dispose();
    const counts={};
    for(const id of ids){
      const scene=await p.evaluate(id=>{
        ICAR_V3.openDetail(id);
        return ICAR_CATALOG.scenes.find(s=>s.sceneId===id);
      },id);
      const {example}=scene;
      const media=p.locator('.v3Media audio,.v3Media video');
      await p.waitForFunction(()=>document.querySelector('.v3Media audio,.v3Media video')?.readyState>=1);
      const state=await media.evaluate(a=>[a.duration,a.paused,a.currentSrc]);
      assert.ok(Math.abs(state[0]-example.duration)<.09&&state[1],id+' metadata');
      assert.ok(state[2].includes(id+'-dialogue.mp3'),id+' file');
      assert.equal(await p.locator('.v3Detail aside h3').textContent(),'可以怎么说？');
      assert.equal(await p.locator('.replyExample strong').textContent(),'智能管家怎么答');
      assert.equal(await p.locator('.v3Query').textContent(),'“'+example.lines[0][2]+'”');
      await p.locator('#v3Play').click();
      await p.waitForFunction(()=>document.querySelector('.v3Media audio,.v3Media video').currentTime>.075);
      await p.locator('#v3Play').click();
      assert.ok(await media.evaluate(a=>a.paused));
      for(const [index,[at,title,words]] of example.lines.entries()){
        const caption=await p.evaluate(t=>{
          const seek=document.querySelector('#v3Seek');
          seek.value=t+.06;
          seek.dispatchEvent(new Event('input'));
          return ['#v3FrameTitle','#v3FrameText','#v3Speaker'].map(sel=>document.querySelector(sel).textContent);
        },at);
        assert.deepEqual(caption,[title,words,index%2?'iCAR 智能管家':'车主'],id+' caption');
      }
      await p.locator('#v3Replay').click();
      assert.ok(await media.evaluate(a=>!a.paused&&a.currentTime<.7),id+' replay');
      const ref=await media.elementHandle();
      await p.evaluate(()=>closeModal());
      assert.ok(await ref.evaluate(a=>a.paused),id+' close');
      counts[scene.category]=(counts[scene.category]||0)+1;
    }
    console.log('Verified scenes',counts);
    const layouts=[[320,568],[390,844],[768,1024],[844,390],[1280,720],[1600,900],[1920,1080]];
    for(const [width,height] of layouts){
      await p.setViewportSize({width,height});
      for(const id of ['manual','fortune','ma-travel','chat','ma-life']){
        const issues=await p.evaluate(id=>{
          ICAR_V3.openDetail(id);
          const bad=[...document.querySelectorAll('.v3DetailModal,.v3Detail,.exampleBody,.exampleBody aside,.v3PlayerControls,.dialogueStage,.v3Detail footer')].filter(el=>el.scrollWidth>el.clientWidth+1).map(el=>el.className);
          const stage=document.querySelector('.dialogueStage');
          if(stage){
            for(const row of ICAR_CATALOG.scenes.find(s=>s.sceneId===id).example.lines){
              document.querySelector('#v3FrameTitle').textContent=row[1];
              document.querySelector('#v3FrameText').textContent=row[2];
              if(stage.scrollHeight>stage.clientHeight+1)bad.push('caption clipped');
            }
          }
          closeModal();
          return bad;
        },id);
        assert.deepEqual(issues,[],id+' at '+width+' '+issues);
      }
    }
    assert.deepEqual(errors,[]);
    assert.equal(await p.evaluate(()=>window.micCount),0);
    console.log('PASS: 36 audio demos, manual video and query, captions, 7 sizes, playback controls, no mic');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
