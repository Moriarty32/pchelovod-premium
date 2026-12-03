import sharp from 'sharp';
import fs from 'node:fs/promises';
const inputs = Object.fromEntries(['hero','linden','buckwheat','comb','apiary','gift','hero-fullwidth','hero-ultrawide'].map(key => [key, 'output/imagegen/' + key + '.png']));
for (const [key,file] of Object.entries(inputs)) {
 const meta = await sharp(file).metadata();
 const width = key.startsWith('hero-') ? 3840 : key === 'hero' ? 1920 : key === 'apiary' ? 1920 : key === 'gift' ? 1400 : 900;
 await sharp(file).resize({width,withoutEnlargement:true}).webp({quality:key.startsWith('hero-')?90:key==='hero'?88:85,effort:6}).toFile('dist/assets/'+key+'.webp');
 console.log(key, meta.width, meta.height);
}
const h = await sharp(inputs.hero).metadata();
await sharp(inputs.hero).extract({left:0,top:0,width:Math.floor(h.width*.49),height:h.height}).resize({width:1000,withoutEnlargement:true}).webp({quality:88}).toFile('dist/assets/portrait.webp');
await sharp(inputs.hero).extract({left:0,top:0,width:Math.floor(h.width*.6),height:h.height}).resize({width:900,withoutEnlargement:true}).webp({quality:86}).toFile('dist/assets/hero-mobile.webp');
await fs.writeFile('docs/asset-manifest.json',JSON.stringify(Object.fromEntries(await Promise.all(Object.entries(inputs).map(async([key,file])=>{const m=await sharp(file).metadata();return [key,{sourceWidth:m.width,sourceHeight:m.height,asset:'dist/assets/'+key+'.webp'}]}))),null,2));

