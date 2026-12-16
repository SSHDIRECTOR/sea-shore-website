// Build from a trusted checkout of SullysStudios/FORMA-Web-assets at d721f3b.
// Run node scripts/compose-ssh.cjs ../forma-source from the SSH root.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const dist = path.resolve(process.argv[2], 'dist');
const { creditSource } = require(path.join(dist, 'credit.js'));
const { name, site } = require(path.join(dist, 'brand.json'));
const { creditFormats, commentFormats } = require(path.join(dist, 'tiers.json'));
const files = ['presets','forma','components','scenes','spectra','player','portable','spec','font','tokens','recipes'];
const source = files.map(id => fs.readFileSync(path.join(dist, id + '.js'), 'utf8')).join('\n');
// Same exporter as FORMA scripts/scenes-pack.cjs
const { starters, elementLayer, applyPersonality, portable, fromSpec, motionScale } =
  new Function(source + '\nreturn {starters, elementLayer, applyPersonality, portable, fromSpec, motionScale}')();

const scene = starters().find(item => item.name === 'Undercurrent');
const wave = scene.layers.find(layer => layer.cfg?.id === 2);
const shader = elementLayer(63);
Object.assign(wave, {
  x: 76, y: 52, w: 92, h: 140,
  mobile: { x: 63, y: 80, w: 140, h: 62 },
  angle: -8, depth: 10,
});
Object.assign(shader, {
  x: 50, y: 50, w: 104, h: 110, alpha: 16, blend: 'screen',
  mobile: { x: 50, y: 50, w: 110, h: 110 },
});
for (const layer of [wave, shader]) {
  layer.cfg = { ...applyPersonality(layer.cfg, 'calm'), tint: '#00abec',
    interactive: false, quality: .75, frameCap: 24, speed: .36 };
}
Object.assign(wave.cfg, {tint: '#80f6ff', detail: 65, scale: 116});
Object.assign(scene, {name: 'Sea Shore Housing', bg: '#00192c', halo: '#0089bb',
  ambient: 78, layers: [wave, shader] });
const json = portable(scene, 'json');
assert.deepEqual(fromSpec(JSON.parse(json)).scene, scene);
fs.writeFileSync('docs/forma/sea-shore.json', json + '\n');
const runtime = creditSource(portable(scene, 'module'), 'module', {name,site,creditFormats,commentFormats});
fs.writeFileSync('public/forma/sea-shore.mjs', runtime);
const { durations, easing } = motionScale.calm;
fs.writeFileSync('src/styles/forma.css', `/* Generated from FORMA Calm */\n:root {
  --quick: ${durations[0]}ms;
  --settle: ${durations[1]}ms;
  --ease: cubic-bezier(${easing.join(', ')});
}\n`);

const catalogue = require(path.join(dist, '../mcp/snapshot/catalogue.json'));
const components = ['accordion', 'feature-tour', 'journal-edition', 'studio-footer', 'submit-states','bar-reveal'];
const scripts = components.map(slug => {
  const item = catalogue.essentials.items.find(entry => entry.slug === slug);
  return '// ' + slug + '\n' + item.js.trim();
});
fs.writeFileSync('public/forma/essentials.js', '// FORMA Essentials, d721f3b\n' + scripts.join('\n') + '\n');
