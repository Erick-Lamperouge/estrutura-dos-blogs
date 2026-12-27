import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {preview} from 'astro';
import {mkdirSync,readFileSync} from 'node:fs';
import {publicationPlan} from '../src/lib/publication-plan.mjs';
const load=p=>JSON.parse(readFileSync(new URL('../'+p,import.meta.url),'utf8'));
const config=load('config/futebolando.json'),profile=load('config/futebolando-trust.json'),support=load('config/futebolando-support.json');
const plan=publicationPlan(config,load('content/articles.json'),load('content/series.json'),load('content/publication.json'),{asOf:new Date().toISOString().slice(0,10),readMedia:p=>readFileSync(new URL('../public'+p,import.meta.url))});
const catalog=plan.articles,series=plan.series,robots=plan.indexable?'index,follow':'noindex,nofollow';
const fixture=load('config/culinaria-demo.json');
const server=await preview({server:{host:'127.0.0.1',port:4321},logLevel:'silent'});
const origin='http://127.0.0.1:'+server.port;
let browser;
try{
  browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:process.env.CHROMIUM_PATH?['--no-sandbox']:[]});
  mkdirSync('review-shots',{recursive:true});
  for(const [name,route,locale,motif,width,height] of [
    ['futebolando-desktop','/futebolando/','pt-BR','pitch',1440,1050],
    ['futebolando-mobile','/futebolando/','pt-BR','pitch',390,844],
    ['futebolando-small','/futebolando/','pt-BR','pitch',320,700],
    ['futebolando-english','/futebolando/en/','en','pitch',1280,900],
    ...(!plan.live?[
      ['culinaria-desktop','/culinaria-demo/','pt-BR','table',1440,1050],
      ['culinaria-mobile','/culinaria-demo/en/','en','table',390,844]
    ]:[])
  ]){
    const localized=catalog.filter(a=>a.editions[locale]);
    const expectedStories=motif==='pitch'?localized.length:fixture.preview.cards.length;
    const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,colorScheme:'light'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    if(name==='futebolando-english')await page.clock.setFixedTime(new Date('2026-12-29T12:00:00Z'));
    await page.goto(origin+route,{waitUntil:'networkidle'});
    assert.equal(await page.locator('html').getAttribute('lang'),locale);
    assert.equal(await page.locator('body').getAttribute('data-motif'),motif);
    assert.equal(await page.locator('meta[name=robots]').getAttribute('content'),motif==='pitch'?robots:'noindex,nofollow');
    assert.equal(await page.locator('h1').count(),1);
    assert.equal(await page.locator('[data-pauta]:visible').count(),expectedStories);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),'overflow '+name);
    assert.equal(await page.locator('script[src*="googlesyndication"],script[src*="googletagmanager"]').count(),0);
    assert.equal(await page.locator('body').getAttribute('data-density'),'minimal');
    assert.equal(await page.locator('html').getAttribute('data-blog-theme'),'light');
    await page.evaluate(()=>document.fonts.ready);
    const fontReport=await page.evaluate(async()=>{
      const specs=['800 24px "Barlow Condensed"','600 24px "Source Serif 4 Variable"','500 16px "Inter Variable"'];
      const loaded=await Promise.all(specs.map(s=>document.fonts.load(s,'Futebolando')));
      return loaded.map(a=>a.length>0&&a.every(f=>f.status==='loaded'));
    });
    assert.deepEqual(fontReport,[true,true,true]);
    if(motif==='pitch'&&plan.live){
      assert.equal(await page.locator('[data-category-filter]').count(),new Set(localized.map(a=>a.category)).size+1);
      const image=page.locator('.street-scene');
      await image.evaluate(el=>el.decode());
      assert.equal(await image.evaluate(el=>el.naturalWidth),1020);
      assert.equal(await page.locator('.street-more a').count(),Math.min(3,localized.length-1));
      assert.equal(await page.locator('.street-more h2').textContent(),locale==='en'?'More to read':'Outras leituras');
      const links=await page.locator('.street-cover a').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href')));
      assert.equal(new Set(links).size,links.length);
      for(const href of links)assert.equal(await page.locator('[data-pauta] a[href="'+href+'"]').count(),1,href);
      const geometry=async at=>{
        const results=await page.evaluate(()=>{
          const pos=q=>document.querySelector(q).getBoundingClientRect();
          const bar=pos('.street-bar'),img=pos('.street-scene'),body=pos('.street-poster'),side=pos('.street-more');
          const items=[...document.querySelectorAll('.street-header a, .street-settings .appearance-control')].filter(n=>n.offsetWidth).map(n=>n.getBoundingClientRect());
          return {over:document.documentElement.scrollWidth>innerWidth+1,
            collide:items.some((a,i)=>items.slice(i+1).some(b=>Math.min(a.right,b.right)>Math.max(a.left,b.left)+1&&Math.min(a.bottom,b.bottom)>Math.max(a.top,b.top)+1)),
            rule:parseFloat(getComputedStyle(document.querySelector('.street-bar')).borderBottomWidth)>=1&&bar.bottom<img.top,
            row:img.right<=body.left+1,side:body.right<side.left,below:side.top>body.bottom};
        });
        assert.deepEqual(results,{over:false,collide:false,rule:true,row:at>700,side:at>=1024,below:at<1024},name+' '+at+JSON.stringify(results));
      };
      await page.evaluate(()=>document.fonts.load('700 34px "Fraunces Rua"','Futebolando'));
      await geometry(width);
      await page.screenshot({path:'review-shots/'+name+'-cover.png',animations:'disabled'});
      if(name==='futebolando-desktop'||name==='futebolando-english'){
        for(const w of [320,360,375,390,414,500,521,680,701,768,820,880,881,960,1023,1024,1100,1280]){
          await page.setViewportSize({width:w,height:900});
          await geometry(w);
          if([390,768,1024].includes(w))await page.screenshot({path:'review-shots/street-'+locale+'-'+w+'.png',animations:'disabled'});
        }
        await page.setViewportSize({width,height});
      }
      // The stadium invites readers in both editions to the same six plays.
      await page.locator('.terrace img').evaluate(el=>el.decode());
      const invite=page.locator('.terrace-invite');
      assert.equal(await invite.getAttribute('href'),'#lances');
      assert.ok(await invite.evaluate(el=>getComputedStyle(el).color!==getComputedStyle(el).backgroundColor));
      const quiz=page.locator('#lances');
      assert.equal(await quiz.locator('[data-weekly]').count(),8);
      const chosen=[];
      for(let i=0;i<6;i++){
        const current=quiz.locator('.move:visible');
        assert.equal(await current.locator('.choices button').count(),2);
        const answer=Number(await current.getAttribute('data-answer'));
        const button=current.locator('.choices button').nth(i?answer:1-answer);
        chosen.push((await button.textContent()).slice(1).trim());
        await button.click();
        assert.equal(await quiz.locator('[data-score]').textContent(),String(i));
        if(i<5){
          assert.equal(await current.locator('.choices button:disabled').count(),2);
          assert.ok(await current.locator('.decision').isVisible());
          await current.locator('.advance').click();
        }
      }
      const result=quiz.locator('.final-card');
      assert.ok(await result.isVisible());
      assert.match(await result.innerText(),locale==='en'?/tomorrow/:/Amanhã/);
      assert.equal(await result.locator('[data-total]').textContent(),'5 / 6');
      assert.equal(await quiz.locator('.move:visible').count(),0);
      assert.ok(await quiz.locator('.last-note').isVisible());
      await result.locator('.review').click();
      assert.equal(await quiz.locator('.move:visible').count(),6);
      assert.equal(await quiz.locator('.choices:visible button:disabled').count(),12);
      assert.equal(await quiz.locator('.advance:visible').count(),0);
      for(const [i,el] of (await quiz.locator('.move:visible .choice-note').all()).entries()){
        assert.ok((await el.textContent()).includes(chosen[i]));
      }
      await result.locator('.review').click();
      await page.reload({waitUntil:'networkidle'});
      assert.ok(await result.isVisible());
      await quiz.locator('.modes a').last().click();
      const weekly=quiz.locator('[data-weekly]:visible');
      await weekly.locator('.choices button').first().click();
      assert.ok(await weekly.locator('.decision').isVisible());
      assert.ok(await result.isHidden());
      await weekly.locator('.advance').click();
      await result.waitFor({state:'visible'});
      assert.equal(await result.locator('[data-total]').textContent(),'5 / 6');
      assert.equal(await quiz.locator('.move:visible').count(),0);
      const agenda=page.locator('#agenda');
      for(const key of ['wwc','ucl']){
        await agenda.locator('[data-pick='+key+']').click();
        assert.equal(await agenda.locator('select').inputValue(),key);
        const more=agenda.locator('.actions button');
        if(await more.isVisible())await more.click();
        assert.equal(await agenda.locator('li:visible').count(),key==='wwc'?9:11);
      }
      // Confirm the live controls land on the matching article, then return.
      for(const selector of ['.street-feature','.street-more a:first-of-type']){
        const a=page.locator(selector),href=await a.getAttribute('href');
        await a.click();
        await page.waitForURL(origin+href);
        assert.equal(await page.locator('article.article-page h1').count(),1);
        await page.goBack({waitUntil:'networkidle'});
      }
    }
    const controls=await page.locator('.street-menu a,.street-support,.street-more a,.primary-nav a,.category-list button,.blog-languages a,#blog-theme,#pauta-search,#clear-filters,.search-link,.editorial-action').evaluateAll(nodes=>nodes.filter(n=>n.getClientRects().length).map(n=>{const r=n.getBoundingClientRect();return [n.textContent,r.width,r.height]}));
    assert.ok(controls.every(c=>c[1]>=44&&c[2]>=44),JSON.stringify(controls.filter(c=>c[1]<44||c[2]<44)));
    const keyboard=page.locator('[data-category-filter]').nth(1);
    await keyboard.focus();await page.keyboard.press('Space');
    assert.equal(await keyboard.getAttribute('aria-pressed'),'true');
    await page.locator('#clear-filters').click();
    const verifyColors=async mode=>{
      if(motif!=='pitch'){assert.equal(await page.locator('body').getAttribute('data-color-system'),'classic');return;}
      assert.equal(await page.locator('body').getAttribute('data-color-system'),'editorial');
      // Wait for the selected control's finite CSS transition before inspecting its final color.
      await page.waitForFunction(()=>getComputedStyle(document.querySelector('[data-category-filter=all]')).backgroundColor===getComputedStyle(document.body).color,undefined,{timeout:3000});
      const got=await page.evaluate(()=>{
        const style=(q,p='color')=>{const el=document.querySelector(q);return el?getComputedStyle(el)[p]:null;};
        const street=document.body.hasAttribute('data-street');
        const roles=[...document.querySelectorAll(street?'.pauta .eyebrow':'.primary-nav [data-tone]:not([aria-current]) .nav-icon')].map(e=>getComputedStyle(e).color);
        return {bg:style('body','backgroundColor'),ink:style('body'),heading:style('.section-kicker'),selected:style('[data-category-filter=all]','backgroundColor'),brand:style(street?'.brand .street-seal':'.brand span'),club:style('[data-article-id=real-madrid-history] .eyebrow'),rules:style('[data-article-id=offside-guide] .eyebrow'),stats:style('[data-article-id=expected-goals] .eyebrow'),cup:style('[data-article-id=libertadores-format] .eyebrow'),draft:style('[data-article-id=real-madrid-history] .draft-label'),action:style('[data-pauta] .editorial-action'),roles:[...new Set(roles)]};
      });
      const expected=mode==='dark'?{bg:'rgb(17, 24, 32)',ink:'rgb(238, 240, 242)',brand:'rgb(135, 198, 160)',club:'rgb(226, 184, 120)',rules:'rgb(154, 189, 230)',stats:'rgb(199, 180, 223)',cup:'rgb(232, 165, 173)'}:{bg:'rgb(247, 245, 239)',ink:'rgb(38, 49, 58)',brand:'rgb(32, 103, 68)',club:'rgb(128, 85, 34)',rules:'rgb(40, 92, 128)',stats:'rgb(102, 82, 128)',cup:'rgb(142, 70, 84)'};
      if(plan.live)Object.assign(expected,mode==='dark'?{bg:'rgb(12, 33, 30)',ink:'rgb(255, 247, 227)',brand:'rgb(255, 133, 93)'}:{bg:'rgb(255, 247, 227)',ink:'rgb(11, 60, 53)',brand:'rgb(215, 61, 34)'});
      for(const [k,v] of Object.entries(expected)){if(plan.live&&['club','rules','stats','cup'].includes(k)&&got[k]===null)continue;assert.equal(got[k],v,name+' '+mode+' '+k);}
      assert.equal(got.heading,got.ink,name+' '+mode+' section heading');assert.equal(got.selected,got.ink,name+' '+mode+' selected filter');assert.equal(got.action,got.ink,name+' '+mode+' editorial action');
      if(plan.live)assert.equal(await page.locator('.draft-label').count(),0);else assert.equal(got.draft,got.club,name+' '+mode+' review status');
      if(plan.live)assert.equal(got.roles.length,new Set(localized.map(a=>config.design.colorSystem.categories[a.category])).size,'Cover taxonomy retains per-section colors');
      else assert.ok(got.roles.length>=3,'Navigation icons must not all have one color');
    };
    await verifyColors('light');
    const light=await page.locator('body').evaluate(el=>getComputedStyle(el).backgroundColor);
    await page.screenshot({path:'review-shots/'+name+'-light.png',fullPage:true,animations:'disabled'});
    await page.locator('#blog-theme').selectOption('dark');
    assert.equal(await page.locator('html').getAttribute('data-blog-theme'),'dark');
    const dark=await page.locator('body').evaluate(el=>getComputedStyle(el).backgroundColor);
    assert.notEqual(light,dark);
    await verifyColors('dark');
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),'dark overflow '+name);
    await page.screenshot({path:'review-shots/'+name+'-dark.png',fullPage:true,animations:'disabled'});
    await page.reload({waitUntil:'networkidle'});
    assert.equal(await page.locator('#blog-theme').inputValue(),'dark');
    assert.equal(await page.locator('html').getAttribute('data-blog-theme'),'dark');
    if(motif==='pitch'){
      assert.ok((plan.live?['recency-only','hybrid']:['curated-preview']).includes(await page.locator('[data-highlight-mode]').getAttribute('data-highlight-mode')));
      assert.equal(await page.locator('[data-highlight-article]').count(),Math.max(0,Math.min(3,localized.length)-1));
      assert.equal(await page.locator('[data-football-centre]').count(),1);
      assert.equal(await page.locator('[data-competition]').count(),2);
      assert.equal(await page.locator('[data-competition="brasileirao"] tbody tr').count(),20);
      assert.equal(await page.locator('[data-competition="world-cup"] tbody tr').count(),48);
      assert.equal(await page.locator('.sports-fixtures li').count(),0);
      await page.locator('[data-competition="brasileirao"] summary').click();
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'sports table overflow '+name);
      await page.locator('[data-competition="brasileirao"] summary').click();
      await page.screenshot({path:'review-shots/'+name+'-football-centre.png',fullPage:true,animations:'disabled'});
      const img=page.locator('.story-media img');
      assert.equal(await img.count(),localized.filter(a=>a.media).length);
      for(const image of await img.all()){
        await image.scrollIntoViewIfNeeded();
        await image.evaluate(el=>el.decode());
        assert.ok(await image.evaluate(el=>el.naturalWidth>0&&el.alt.length>0));
      }
    }
    await page.locator('#pauta-search').fill('zzzzzznomatch');
    assert.equal(await page.locator('[data-pauta]:visible').count(),0);
    await page.locator('#clear-filters').click();
    assert.equal(await page.locator('[data-pauta]:visible').count(),expectedStories);
    const first=await page.locator('[data-pauta]').first().getAttribute('data-category');
    await page.locator('[data-category-filter="'+first+'"]').click();
    assert.equal(await page.locator('[data-pauta]:visible').count(),motif==='pitch'?localized.filter(a=>a.category===first).length:fixture.design.cardCategories.filter(c=>c===first).length);
    assert.equal(await page.locator('[data-category-filter="'+first+'"]').getAttribute('aria-pressed'),'true');
    await page.locator('#clear-filters').click();
    assert.equal(await page.locator('[data-pauta]:visible').count(),expectedStories);
    const other=locale==='en'?'pt-BR':'en';
    const link=page.locator('.blog-languages a[hreflang="'+other+'"]');
    await link.click();
    assert.equal(await page.locator('html').getAttribute('lang'),other);
    assert.equal(await page.locator('#blog-theme').inputValue(),'dark');
    await page.locator('#blog-theme').selectOption('light');
    assert.equal(await page.locator('html').getAttribute('data-blog-theme'),'light');
    await page.locator('#blog-theme').selectOption('system');
    assert.equal(await page.locator('html').getAttribute('data-blog-theme'),'light');
    await page.emulateMedia({colorScheme:'dark'});
    await page.waitForFunction(()=>document.documentElement.dataset.blogTheme==='dark');
    await page.emulateMedia({reducedMotion:'reduce'});
    assert.equal(await page.locator('[data-category-filter]').first().evaluate(el=>getComputedStyle(el).transitionDuration),'0s');
    if(motif==='pitch'&&plan.live){
      // A legitimate launch may release only one article; test only its real routes.
      const article=catalog.find(a=>a.editions[other]),record=plan.records[article.id];
      await page.locator('[data-article-id="'+article.id+'"] .editorial-action').focus();await page.keyboard.press('Enter');
      await page.waitForURL(/\/(artigos|articles)\//);
      assert.equal(await page.locator('article.article-page h1').count(),1);
      assert.equal(await page.locator('.article-references a').count(),article.sources.length);
      assert.equal(await page.locator('meta[name=robots]').getAttribute('content'),robots);
      const schema=JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
      assert.equal(schema.author.name,record.author.name);assert.equal(schema.datePublished,record.publishedAt);
      assert.equal(await page.locator('.draft-label').count(),0);
      assert.equal(await page.locator('.blog-languages a').count(),Object.keys(article.editions).length);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'published article overflow');
      await page.screenshot({path:'review-shots/'+name+'-article.png',fullPage:true,animations:'disabled'});
      await page.locator('[data-trust-link]').click();
      assert.equal(await page.locator('[data-trust-page]').count(),1);
      assert.equal(await page.locator('[data-contact-pending]').count(),0);
      assert.equal(await page.locator('a[href^="mailto:"]').count(),1);
      assert.equal(await page.locator('meta[name=robots]').getAttribute('content'),robots);
      await page.locator('[data-support-link]').click();
      assert.equal(await page.locator('[data-support-page]').count(),1);
      assert.equal(await page.locator('[data-financial-support]').count(),support.methods.length?1:0);
      assert.equal(await page.locator('form,iframe').count(),0);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'published support overflow');
      await page.screenshot({path:'review-shots/'+name+'-support.png',fullPage:true,animations:'disabled'});
    }
    if(motif==='pitch'&&!plan.live){
      const articleLink=page.locator('[data-article-id="offside-guide"] .editorial-action');
      await articleLink.focus();await page.keyboard.press('Enter');
      await page.waitForURL(/\/(artigos|articles)\//);
      assert.equal(await page.locator('article.article-page h1').count(),1);
      assert.equal(await page.locator('.article-references a').count(),2);
      assert.equal(await page.locator('[data-section-role=quick]').count(),1);
      assert.equal(await page.locator('.episode-marker').count(),1);
      assert.equal(await page.locator('meta[name=robots]').getAttribute('content'),'noindex,nofollow');
      assert.equal(await page.locator('#blog-theme').inputValue(),'system');
      const next=other==='en'?'pt-BR':'en';
      await page.locator('.blog-languages a[hreflang="'+next+'"]').click();
      assert.equal(await page.locator('html').getAttribute('lang'),next);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),'article overflow');
      await page.locator('.episode-nav a').last().click();
      assert.equal(await page.locator('article.article-page h1').count(),1);
      await page.screenshot({path:'review-shots/'+name+'-article.png',fullPage:true,animations:'disabled'});
      await page.locator('.episode-marker a').click();
      const rules=series.find(s=>s.id==='rules');assert.equal(await page.locator('.series-episodes li').count(),rules.episodes.length);
      assert.equal(await page.locator('.series-episodes a').count(),rules.episodes.filter(e=>e.article&&catalog.find(a=>a.id===e.article)?.editions[next]).length);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),'series overflow');
      await page.screenshot({path:'review-shots/'+name+'-series.png',fullPage:true,animations:'disabled'});
      await page.locator('.series-page > .editorial-action').first().click();
      assert.equal(await page.locator('.series-catalog .series-panel').count(),series.length);
      assert.equal(await page.locator('.series-catalog .editorial-action').count(),series.filter(s=>s.state!=='planned').length);
      const prefix=next==='en'?'/futebolando/en/':'/futebolando/';
      await page.goto(origin+prefix,{waitUntil:'networkidle'});
      await page.locator('#pauta-search').fill('xG');
      assert.ok(await page.locator('[data-article-id="expected-goals"]').isVisible());
      await page.locator('#clear-filters').click();
      await page.locator('[data-category-filter="estatisticas"]').click();
      assert.equal(await page.locator('[data-pauta]:visible').count(),catalog.filter(a=>a.category==='estatisticas'&&a.editions[next]).length);
      await page.locator('[data-article-id="expected-goals"] .editorial-action').click();
      assert.equal(await page.locator('[data-stat-example="illustrative"]').count(),1);
      assert.equal(await page.locator('[data-section-role=limitations]').count(),1);
      const chart=page.locator('.article-cover img');
      await chart.evaluate(el=>el.decode());
      assert.ok(await chart.evaluate(el=>el.naturalWidth>0&&el.alt.length>0));
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),'stats article overflow');
      await page.screenshot({path:'review-shots/'+name+'-xg.png',fullPage:true,animations:'disabled'});
      await page.locator('[data-trust-link]').click();
      assert.equal(await page.locator('[data-trust-page]').count(),1);
      assert.equal(await page.locator('[data-contact-pending]').count(),profile.operator===null?1:0);
      assert.equal(await page.locator('a[href^="mailto:"]').count(),profile.operator===null?0:1);
      assert.equal(await page.locator('form,iframe,script[src*="googletagmanager"]').count(),0);
      assert.equal(await page.locator('meta[name=robots]').getAttribute('content'),'noindex,nofollow');
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'trust overflow');
      await page.screenshot({path:'review-shots/'+name+'-trust.png',fullPage:true,animations:'disabled'});
      await page.locator('.blog-languages a[hreflang="'+other+'"]').click();
      assert.equal(await page.locator('[data-trust-page]').count(),1);
      assert.equal(await page.locator('html').getAttribute('lang'),other);
    }
    assert.deepEqual(errors,[]);
    await page.close();
    console.log('PASS browser '+name);
  }
}finally{await browser?.close();await server.stop();}
