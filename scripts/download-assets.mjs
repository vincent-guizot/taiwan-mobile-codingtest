import { mkdir, writeFile } from 'node:fs/promises';

const assets = {
  hero: 'photo-1505740420928-5e560c06d30e',
  'phone-nova': 'photo-1592750475338-74b7b21085ab',
  'phone-pro': 'photo-1610945265064-0e34e5519bbf',
  tablet: 'photo-1544244015-0df4b3ffc6b0',
  headphones: 'photo-1546435770-a3e426bf472b',
  watch: 'photo-1434494878577-86c23bcb06b9',
  speaker: 'photo-1608043152269-423dbba4e7e1',
};

await mkdir(new URL('../public/images/', import.meta.url), { recursive: true });
await Promise.all(
  Object.entries(assets).map(async ([name, photo]) => {
    const width = name === 'hero' ? 1200 : 600;
    const url = `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=${width}&q=85&fm=jpg`;
    const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
    if (!response.ok) throw new Error(`${name}: HTTP ${response.status}`);
    await writeFile(
      new URL(`../public/images/${name}.jpg`, import.meta.url),
      Buffer.from(await response.arrayBuffer()),
    );
    console.log(`Saved ${name}.jpg`);
  }),
);
