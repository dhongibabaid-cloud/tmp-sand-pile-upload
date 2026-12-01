// Cadaver Synod props: throne, coffin, grave markers, hole + dirt, torch, pitchfork, gavel, shears + fingers, prison bars, banners, candles, pillars, flies.
import * as THREE from 'three';
import { mat, canvasTex } from './world.js';
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const M = (o) => mat({ roughness: 0.8, ...o });
const mesh = (geo, m, x = 0, y = 0, z = 0, p) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; if (p) p.add(o); return o; };
const box = (w, h, d, m, x, y, z, p) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z, p);
const cyl = (r1, r2, h, m, x, y, z, p, s = 12) => mesh(new THREE.CylinderGeometry(r1, r2, h, s), m, x, y, z, p);
const sph = (r, m, x, y, z, p) => mesh(new THREE.SphereGeometry(r, 12, 10), m, x, y, z, p);
const glow = (c) => new THREE.MeshBasicMaterial({ color: c });

export function throne(s = 1) {
  const g = new THREE.Group(), wood = M({ color: '#5A2E1E' }), gold = M({ color: '#C9A13B', metalness: 0.5, roughness: 0.4 }), red = M({ color: '#9E2E3A' });
  box(1.0 * s, 0.55 * s, 0.7 * s, wood, 0, 0.275 * s, 0, g); box(0.9 * s, 0.1 * s, 0.6 * s, red, 0, 0.6 * s, 0.02, g);
  box(1.0 * s, 1.9 * s, 0.14 * s, wood, 0, 1.0 * s, -0.33 * s, g); box(0.76 * s, 1.5 * s, 0.05 * s, red, 0, 1.0 * s, -0.25 * s, g);
  [-0.5, 0.5].forEach((x) => { box(0.12 * s, 0.35 * s, 0.6 * s, wood, x * s, 0.75 * s, 0, g); sph(0.07 * s, gold, x * s, 0.97 * s, 0.25 * s, g); });
  const top = mesh(new THREE.ConeGeometry(0.5 * s, 0.4 * s, 3), gold, 0, 2.15 * s, -0.33 * s, g); top.rotation.y = Math.PI / 2; top.scale.z = 0.3; return g;
}
export function coffin(s = 1) { const g = new THREE.Group(), w = M({ color: '#4A2E1E' }); box(0.7 * s, 0.4 * s, 1.9 * s, w, 0, 0.2 * s, 0, g); const lid = box(0.76 * s, 0.07 * s, 1.95 * s, M({ color: '#5A3A26' }), 0, 0.43 * s, 0, g); g.lid = lid; return g; }
export function cross(s = 1, col = '#8A8A92') { const g = new THREE.Group(), m = M({ color: col, roughness: 0.95 }); box(0.12 * s, 1.0 * s, 0.1 * s, m, 0, 0.5 * s, 0, g); box(0.5 * s, 0.12 * s, 0.1 * s, m, 0, 0.75 * s, 0, g); return g; }
export function slab(s = 1) { const g = new THREE.Group(), m = M({ color: '#9A9CA4', roughness: 0.95 }); box(0.6 * s, 0.7 * s, 0.14 * s, m, 0, 0.35 * s, 0, g); const t = cyl(0.3 * s, 0.3 * s, 0.14 * s, m, 0, 0.7 * s, 0, g, 18); t.rotation.x = Math.PI / 2; return g; }
/** open grave: dark hole plane + dirt mounds; g.dirt(t, on) flings dirt clods */
export function grave(w = 1.2, d = 2.2) {
  const g = new THREE.Group(); const hole = mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ color: '#120C08' }), 0, 0.045, 0, g); hole.rotation.x = -Math.PI / 2; hole.castShadow = false; hole.material.polygonOffset = true; hole.material.polygonOffsetFactor = -5; hole.material.polygonOffsetUnits = -5;
  const soil = M({ color: '#5B3E27' }); [[-0.9, 0.1], [0.9, -0.2], [-1.1, -0.6]].forEach(([x, z], i) => { const m = sph(0.45, soil, x, 0.05, z, g); m.scale.set(1.3, 0.5, 1); });
  const clods = []; for (let i = 0; i < 12; i++) { const c = sph(0.07, soil, 0, 0, 0, g); c.visible = false; clods.push(c); }
  g.dirt = (t, on) => clods.forEach((c, i) => { const k = (t * 1.3 + i * 0.29) % 1; c.visible = on; c.position.set((rnd(i) - 0.5) * 1.4 + (k - 0.5) * (i % 2 ? 1.2 : -1.2), 0.2 + Math.sin(k * Math.PI) * (1.0 + rnd(i + 3)), (rnd(i + 8) - 0.5) * 1.0); });
  return g;
}
export function shovel(s = 1) { const g = new THREE.Group(); cyl(0.025 * s, 0.025 * s, 1.3 * s, M({ color: '#7A4A26' }), 0, 0.65 * s, 0, g, 8); box(0.22 * s, 0.3 * s, 0.03 * s, M({ color: '#8A8F98', metalness: 0.6 }), 0, 0.02 * s, 0, g); return g; }
export function torch(s = 1) {
  const g = new THREE.Group(); cyl(0.03 * s, 0.035 * s, 0.9 * s, M({ color: '#6B4A2E' }), 0, 0.45 * s, 0, g, 8);
  const f = new THREE.Mesh(new THREE.ConeGeometry(0.1 * s, 0.32 * s, 8), glow('#FF9A1F')); f.position.y = 1.0 * s; g.add(f); const f2 = new THREE.Mesh(new THREE.ConeGeometry(0.055 * s, 0.2 * s, 8), glow('#FFE27A')); f2.position.y = 0.97 * s; g.add(f2);
  g.flick = (t, ph = 0) => { const k = 1 + Math.sin(t * 17 + ph) * 0.12 + Math.sin(t * 29 + ph) * 0.08; f.scale.set(1, k, 1); f2.scale.set(1, 1 / k, 1); }; return g;
}
export function pitchfork(s = 1) { const g = new THREE.Group(), m = M({ color: '#8A8F98', metalness: 0.6 }); cyl(0.025 * s, 0.025 * s, 1.5 * s, M({ color: '#7A4A26' }), 0, 0.75 * s, 0, g, 8); box(0.34 * s, 0.03 * s, 0.03 * s, m, 0, 1.5 * s, 0, g); [-0.16, 0, 0.16].forEach((x) => box(0.025 * s, 0.26 * s, 0.025 * s, m, x * s, 1.64 * s, 0, g)); return g; }
export function gavel(s = 1) { const g = new THREE.Group(), w = M({ color: '#6B3E26' }); cyl(0.02 * s, 0.02 * s, 0.4 * s, w, 0, 0.2 * s, 0, g, 8); const h = cyl(0.07 * s, 0.07 * s, 0.22 * s, w, 0, 0.4 * s, 0, g, 12); h.rotation.z = Math.PI / 2; return g; }
/** big scissors; g.snip(t) opens/closes the blades */
export function shears(s = 1) { const g = new THREE.Group(), m = M({ color: '#B8BCC6', metalness: 0.7, roughness: 0.3 }); const a = box(0.05 * s, 0.7 * s, 0.015 * s, m, 0, 0.35 * s, 0, g), b = box(0.05 * s, 0.7 * s, 0.015 * s, m, 0, 0.35 * s, 0, g); [a, b].forEach((o) => (o.geometry.translate(0, 0.35 * s, 0), o.position.y = 0)); [-1, 1].forEach((x) => { const r = mesh(new THREE.TorusGeometry(0.07 * s, 0.015 * s, 6, 14), M({ color: '#D8343F' }), x * 0.08 * s, -0.08 * s, 0, g); }); g.snip = (k) => { a.rotation.z = 0.05 + k * 0.5; b.rotation.z = -0.05 - k * 0.5; }; g.snip(0); return g; }
export function fingers(n = 3) { const g = new THREE.Group(), m = M({ color: '#E8B896' }); const list = []; for (let i = 0; i < n; i++) { const f = mesh(new THREE.CapsuleGeometry(0.03, 0.09, 4, 8), m, 0, 0, 0, g); f.visible = false; list.push(f); } g.fly = (k, x0, y0, z0) => list.forEach((f, i) => { f.visible = k > 0 && k < 1; f.position.set(x0 + (i - 1) * 0.5 * k, y0 + Math.sin(k * Math.PI) * (1.0 + i * 0.25), z0 + 0.6 * k * (i + 1)); f.rotation.set(k * 9 + i, k * 7, k * 5); }); return g; }
export function bars(w = 2.6, h = 2.6) { const g = new THREE.Group(), m = M({ color: '#2A2A30', metalness: 0.6, roughness: 0.5 }); for (let x = -w / 2; x <= w / 2 + 0.01; x += 0.22) cyl(0.025, 0.025, h, m, x, h / 2, 0, g, 8); [0.3, h - 0.3].forEach((y) => box(w, 0.06, 0.06, m, 0, y, 0, g)); return g; }
export function banner(txt = '', col = '#9E2E3A', w = 0.8, h = 1.8) { const tex = canvasTex('ban' + col + txt, 128, 256, (c, W, H) => { c.fillStyle = col; c.fillRect(0, 0, W, H); c.fillStyle = '#C9A13B'; c.fillRect(0, 0, W, 14); c.fillRect(0, H - 40, W, 40); c.beginPath(); c.moveTo(W / 2 - 40, 60); c.lineTo(W / 2 + 40, 60); c.lineTo(W / 2, 170); c.fill(); }); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.9 })); m.castShadow = true; return m; }
export function candelabra(s = 1) { const g = new THREE.Group(), gold = M({ color: '#C9A13B', metalness: 0.6, roughness: 0.4 }), wax = M({ color: '#F4EBD6' }); cyl(0.05 * s, 0.12 * s, 0.1 * s, gold, 0, 0.05 * s, 0, g); cyl(0.025 * s, 0.025 * s, 1.1 * s, gold, 0, 0.6 * s, 0, g, 8); const fl = []; [-0.2, 0, 0.2].forEach((x) => { cyl(0.03 * s, 0.03 * s, 0.14 * s, wax, x * s, 1.2 * s, 0, g, 8); const f = new THREE.Mesh(new THREE.ConeGeometry(0.03 * s, 0.1 * s, 8), glow('#FFC24A')); f.position.set(x * s, 1.34 * s, 0); g.add(f); fl.push(f); }); box(0.5 * s, 0.03 * s, 0.03 * s, gold, 0, 1.1 * s, 0, g); g.flick = (t, ph = 0) => fl.forEach((f, i) => f.scale.y = 1 + Math.sin(t * 15 + i * 2 + ph) * 0.18); return g; }
export function pillar(h = 4, s = 1) { const g = new THREE.Group(), st = M({ color: '#A8A59A', roughness: 0.9 }); cyl(0.3 * s, 0.3 * s, h, st, 0, h / 2, 0, g, 16); box(0.8 * s, 0.25, 0.8 * s, st, 0, 0.12, 0, g); box(0.8 * s, 0.25, 0.8 * s, st, 0, h - 0.12, 0, g); return g; }
/** a couple of flies buzzing around a point */
export function flies(n = 3) { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: '#111' }), l = []; for (let i = 0; i < n; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 6), m); g.add(f); l.push(f); } g.buzz = (t) => l.forEach((f, i) => { const a = t * (5 + i * 1.7) + i * 2; f.position.set(Math.cos(a) * 0.35, 0.1 + Math.sin(a * 1.7) * 0.2, Math.sin(a) * 0.3); }); return g; }
export function straw() { const g = new THREE.Group(), m = M({ color: '#C9A94A' }); for (let i = 0; i < 26; i++) { const s = box(0.5, 0.02, 0.03, m, (rnd(i) - 0.5) * 1.4, 0.03 + rnd(i + 5) * 0.05, (rnd(i + 9) - 0.5) * 1.0, g); s.rotation.y = rnd(i + 2) * 3; } return g; }
export function bucket() { const g = new THREE.Group(); cyl(0.2, 0.15, 0.3, M({ color: '#6B6F78', metalness: 0.5 }), 0, 0.15, 0, g, 14); return g; }
