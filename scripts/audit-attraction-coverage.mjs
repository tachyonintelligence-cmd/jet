import fs from 'node:fs';
const source = fs.readFileSync(new URL('../data/travel.ts', import.meta.url), 'utf8');
const block = source.split('export const destinationPlaces:Record<string,DestinationPlace[]>={', 2)[1]?.split('\n};', 1)[0] ?? '';
const starts = [...block.matchAll(/^\s*(?:"([^"]+)"|([a-z0-9-]+)):\[/gm)];
const missing = [];
const incorrect = [];
let total = 0;
for (let i = 0; i < starts.length; i++) {
  const key = starts[i][1] || starts[i][2];
  const start = starts[i].index + starts[i][0].length;
  const end = i + 1 < starts.length ? starts[i + 1].index : block.length;
  const count = (block.slice(start, end).match(/\{name:/g) || []).length;
  total += count;
  if (count === 0) missing.push(key);
  if (count !== 5) incorrect.push(`${key}: ${count}`);
}
console.log(`Destinations with attraction lists: ${starts.length}`);
console.log(`Named attractions: ${total}`);
console.log(`Destinations without attractions: ${missing.length ? missing.join(', ') : 'none'}`);
console.log(`Lists not containing exactly five: ${incorrect.length ? incorrect.join(', ') : 'none'}`);
if (starts.length !== 45 || total !== 225 || missing.length || incorrect.length) process.exitCode = 1;
