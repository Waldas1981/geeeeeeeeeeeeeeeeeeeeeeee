// Forgeplay's original prompt-to-scene planner. This is an interpretable procedural
// grammar, not a pretrained language model or an external AI service.
const PALETTES = {
  red: ['#d84b54', '#f3b55d'], orange: ['#ec873e', '#f3d283'], yellow: ['#e8c64b', '#6c5541'],
  green: ['#55a665', '#d7bd83'], blue: ['#4d8dcc', '#d4dff2'], cyan: ['#39bdc4', '#e2eee7'],
  purple: ['#9060c5', '#f0b4d4'], pink: ['#e77aa7', '#ffe1a6'], black: ['#34343d', '#d6c18b'],
  white: ['#e4e5e8', '#92a6ba'], gold: ['#d8a63f', '#f2d786'], silver: ['#9ba9b7', '#e5edf1'],
  brown: ['#986944', '#d2b189'],
};
const ARCHETYPES = [
  ['mushroom', /mushroom|toadstool/], ['house', /house|cabin|castle|building|hut|shop|tower/],
  ['sword', /sword|blade|dagger|crystal|knife/], ['robot', /robot|android|mech|droid/],
  ['tree', /tree|forest|pine|oak/], ['dragon', /dragon|dinosaur|dino|wyvern/],
  ['car', /car|truck|vehicle|racecar|van/], ['rocket', /rocket|spaceship|ship|ufo/],
  ['flower', /flower|rose|tulip|sunflower/], ['animal', /cat|dog|fox|rabbit|bunny|bear|wolf|creature|pet/],
  ['axe', /axe|hammer|staff|wand|spear/], ['rock', /rock|moon|planet|meteor|asteroid/],
];
const FEATURES = [
  ['wings', /winged|wings|flying/], ['horns', /horn|horned/], ['spikes', /spike|spiky|armored/],
  ['glow', /glow|glowing|magic|magical|enchanted|neon/], ['cute', /cute|adorable|friendly|chibi/],
  ['ancient', /ancient|ruined|old/], ['royal', /royal|king|queen|crown/], ['icy', /ice|icy|frozen|snow/],
  ['fiery', /fire|fiery|flame|lava/], ['wooden', /wood|wooden|timber/], ['metallic', /metal|metallic|steel|iron|chrome/],
];
function hash(text) { let h=2166136261; for (const ch of text.toLowerCase()) h=Math.imul(h^ch.charCodeAt(0),16777619); return h>>>0; }
export function planPrompt(prompt, style='toy') {
  const text=String(prompt||'').slice(0,240).trim().toLowerCase();
  const archetype=ARCHETYPES.find(([,re])=>re.test(text))?.[0]||'companion';
  const palette=Object.entries(PALETTES).find(([name])=>new RegExp(`\\b${name}\\b`).test(text))?.[1]||null;
  const features=FEATURES.filter(([,re])=>re.test(text)).map(([name])=>name);
  const seed=hash(text||'forgeplay');
  return { text, archetype, primary:palette?.[0]||(style==='neon'?'#a855f7':'#f3a64a'), secondary:palette?.[1]||'#e6c987', features, seed, style,
    metallic:features.includes('metallic')||/robot|sword|axe|rocket/.test(archetype), emissive:features.includes('glow')||features.includes('fiery')||style==='neon',
    detail:/detailed|intricate|ornate|high detail|realistic/.test(text)?'high':'standard' };
}
