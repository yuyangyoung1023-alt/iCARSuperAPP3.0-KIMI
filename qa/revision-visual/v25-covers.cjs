// Run with the app on 127.0.0.1:7100. This check never writes to the cover directory.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const base='http://127.0.0.1:7100/';
const review=base+'qa/revision-visual/v25-review.html';
const scenes=require('../scene-mapping.json').scenes.filter(s=>s.cover.startsWith('assets/covers/v25-'));
const previews=process.env.PREVIEW_DIR;
async function checkImage(img,src){
  await img.page().waitForFunction(src=>Array.from(document.images).some(el=>el.src===src&&el.naturalWidth>0),src);
  assert.equal(await img.evaluate(el=>el.src),src);
  const [width,height]=await img.evaluate(async el=>{await el.decode();return [el.naturalWidth,el.naturalHeight]});
  assert.ok(width>=1200 && Math.abs(width/height-1.9)<.02,src+' ('+width+'x'+height+')');
}
(async()=>{
  assert.equal(scenes.length,12);
  assert.equal(new Set(scenes.map(s=>s.cover)).size,12);
  const browser=await chromium.launch({channel:'chrome'});
  try{
    const p=await browser.newPage({viewport:{width:1280,height:720},reducedMotion:'reduce'});
    p.setDefaultTimeout(6000);
    const errors=[],requests=[];
    p.on('pageerror',e=>errors.push(e.message));
    p.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])});
    p.on('request',r=>{if(r.url().includes('/assets/covers/'))requests.push(r.url())});
    await p.goto(review);
    assert.equal(requests.length,2,'review should load one pair');
    if(previews)fs.mkdirSync(previews,{recursive:true});
    for(const [i,s] of scenes.entries()){
      if(i)await p.locator('#next').click();
      await p.waitForFunction(id=>document.querySelector('select').value===id,s.sceneId);
      await checkImage(p.locator('figure img').first(),base+s.cover.replace('/v25-','/'));
      await checkImage(p.locator('figure img').last(),base+s.cover+'?v=scene2');
      assert.equal(requests.length,(i+1)*2);
      if(previews && i===0)await p.screenshot({path:path.join(previews,'review.png')});
    }
    await p.setViewportSize({width:390,height:844});
    await p.keyboard.press('ArrowRight');
    await p.waitForFunction(()=>document.querySelector('select').selectedIndex===0);
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    for(const [width,height] of [[1280,720],[390,844]]){
      await p.setViewportSize({width,height});
      await p.goto(base);
      let category;
      for(const s of scenes){
        if(s.category!==category){
          await p.locator('[data-category3="'+s.category+'"]').click();
          category=s.category;
        }
        const card=p.locator('[data-scene3="'+s.sceneId+'"]');
        await card.evaluate(el=>el.scrollIntoView({block:'center'}));
        const img=card.locator('img.sceneCover');
        await checkImage(img,base+s.cover+'?v=scene2');
        const box=await img.boundingBox();
        assert.ok(box && box.width>100 && Math.abs(box.width/box.height-2)<.04,s.sceneId+' '+JSON.stringify(box));
        if(previews)await card.screenshot({path:path.join(previews,s.sceneId+'-'+width+'.png')});
        await card.click();
        const detail=p.locator('.v3Detail');
        const art=detail.locator(s.poster?'video[poster]':'img.sceneCover').first();
        await art.waitFor({state:'attached'});
        assert.equal(await art.getAttribute(s.poster?'poster':'src'),s.cover+'?v=scene2',s.name);
        await detail.locator('.modalClose').click();
      }
    }
    assert.deepEqual(errors,[]);
    console.log('PASS: 12 on-demand comparisons, 12 cards and detail covers at 1280px and 390px');
  }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
