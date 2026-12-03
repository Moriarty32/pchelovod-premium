import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';
const browser = await chromium.launch({channel:'msedge',headless:true});
const measurements=[];
await fs.mkdir('artifacts',{recursive:true});
for (const [width,height] of [[1024,768],[1280,720],[1366,600],[1366,768],[1440,900],[1920,1080],[1920,1000],[2560,1080],[2560,1440],[3840,2160],[390,844]]) {
  const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
  await page.goto(process.argv[2] || 'http://127.0.0.1:4173/',{waitUntil:'networkidle'});
  await page.evaluate(() => document.fonts.ready);
  const metrics=await page.evaluate(() => {
    const hero=document.querySelector('.hero').getBoundingClientRect();
    const image=document.querySelector('.hero-image img');
    const box=image.getBoundingClientRect();
    const button=document.querySelector('.hero-primary').getBoundingClientRect();
    return {viewport:[innerWidth,innerHeight],headerHeight:document.querySelector('.header').getBoundingClientRect().height,hero:[hero.width,hero.height],imageBox:[box.width,box.height],source:image.currentSrc.split('/').pop(),sourcePixels:[image.naturalWidth,image.naturalHeight],sideSpace:hero.width-box.width,blurredFiller:!!document.querySelector('.hero-backdrop'),ctaBottom:button.bottom};
  });
  measurements.push(metrics);
  if ([1440,1920,2560,390].includes(width)) await page.screenshot({path:`artifacts/fullwidth-${width}x${height}.png`});
  await page.close();
}
await browser.close();
await fs.writeFile('artifacts/hero-measurements-after.json',JSON.stringify(measurements,null,2));
console.log(JSON.stringify(measurements));
