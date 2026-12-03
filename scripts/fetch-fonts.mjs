import fs from 'node:fs/promises';
const ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36';
for (const family of ['Oswald','Manrope']) {
  const response = await fetch(`https://fonts.googleapis.com/css2?family=${family}:wght@400;500;600;700&display=swap`,{headers:{'User-Agent':ua}});
  if (!response.ok) throw new Error('Font CSS '+response.status);
  const css = await response.text();
  for (const subset of ['cyrillic','latin']) {
    const block = css.match(new RegExp('/\\* '+subset+' \\*/([\\s\\S]*?)(?=/\\*|$)'))?.[1];
    const url = block?.match(/url\((https:[^)]+)\)/)?.[1];
    if (!url) throw new Error('Missing '+family+' '+subset);
    const file = await fetch(url);
    if (!file.ok) throw new Error('Font file '+file.status);
    await fs.writeFile(`dist/assets/${family.toLowerCase()}-${subset}.woff2`,Buffer.from(await file.arrayBuffer()));
    console.log(family,subset,'saved');
  }
  const license = await fetch(`https://raw.githubusercontent.com/google/fonts/main/ofl/${family.toLowerCase()}/OFL.txt`);
  if (license.ok) await fs.writeFile(`docs/${family}-OFL.txt`,await license.text());
}
