// MILLIONAIRE STORY: Tall Tale+ story short (Emma voice for girl lines).
import * as THREE from 'three';
import { clamp, lerp, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import * as WD from './core/world.js';
import * as CT from './core/ct.js';
import * as PK from './core/pk.js';
import * as DC from './core/decor.js';
import { assertDistinct } from './core/cast.js';
import { Toon } from './core/toon.js';
import { bx, cy, sp } from './core/boston.js';
import { mat } from './core/world.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const mix = (a, b, k) => a.clone().lerp(b, k);
const blink = (t, off = 0) => (((t + off) % 3.3) < 0.12 ? 1 : 0);
const person = (l, o) => new Toon({ ...l, extra: [...(l.extra || [])] }, o);
const A1 = { body: '#2A2A33', hat: null, extra: ['glasses'] };
const A2 = { body: '#7A6A4A', hat: 'cap', hatCol: '#6A5A3A', extra: ['mustache'] };
const S1 = { body: '#7A6A5A', hat: 'beanie', hatCol: '#5A4A3A', extra: ['mustache'], pattern: 'check', patCol: '#5A4A3A' };
const S2 = { body: '#8A3A3A', hat: 'beanie', hatCol: '#3A3A3A', extra: ['glasses'], pattern: 'vest', patCol: '#3A3A3A' };
export function buildShots(E) {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cam = camera(36), LK = { bloom: 0.14, aperture: 0.0010, maxblur: 0.007 };
  const vis = (o, v) => { (o.group || o).visible = v; };
  const pop = (lt, t0, dur = 0.3) => eob(clamp((lt - t0) / dur));
  const V = (x, y, z) => V3(x, y, z);
  const W = WD.meadow(E, { sunset: false, fenceOn: false, treesOn: false, flowers: false });
  W.sun.key.position.set(5, 11, 10); W.sun.key.target.position.set(0, 0, 0); Object.assign(W.sun.key.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12 }); W.sun.key.shadow.camera.updateProjectionMatrix();
  const sc = W.scene; const worldKids = sc.children.filter((c) => !c.isLight && !(c.geometry && c.geometry.type === 'SphereGeometry' && c.geometry.parameters.radius > 100));
  const PRK = PK.park(), LAB = PK.lab(), VAN = PK.van(), TAX = PK.taxi(), CAT = CT.cat({ spy: true }), RL = PK.reel(), FOL = PK.folder(), PUF = new THREE.Group();
  for (let i = 0; i < 8; i++) PUF.add(new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 6), new THREE.MeshStandardMaterial({ color: '#F4F4F4', roughness: 1 })));
  for (let i = 0; i < 4; i++) { const st = new THREE.Mesh(new THREE.OctahedronGeometry(0.1), new THREE.MeshStandardMaterial({ color: '#F2C230', emissive: new THREE.Color('#F2C230'), emissiveIntensity: 1.5 })); PUF.add(st); }
  [PRK, LAB].forEach((r) => r.traverse((m) => { if (m.isMesh) m.castShadow = false; }));
  const OBJ = [PRK, LAB, VAN, TAX, CAT, RL, FOL, PUF]; OBJ.forEach((o) => sc.add(o));
  const mk = (t, c) => WD.signBoard(t, { w: Math.max(1.6, t.length * 0.2), h: 0.55, bg: c[0], fg: c[1] });
  const BD = {}; const bdc = (k, t, bg) => { BD[k] = mk(t, [bg, '#FFFFFF']); sc.add(BD[k]); };
  [['t1', 'THE CIA TRIED TO TURN A CAT INTO A SPY', '#2A2A33'], ['t2', '1960s: PROJECT ACOUSTIC KITTY', '#B5372E'], ['t3', 'MICROPHONE IN THE EAR', '#2E3A7A'], ['t4', 'TRANSMITTER AT THE SKULL BASE', '#2A2A33'], ['t5', 'ANTENNA DOWN THE TAIL', '#8A3AB5'], ['t6', '~5 YEARS. MILLIONS OF DOLLARS.', '#2E6A4A'], ['t7', 'TARGET: 2 SOVIET AGENTS', '#B5372E'], ['t8', 'MISSION DAY', '#2A2A33'], ['t9', 'TARGET: THE PARK BENCH', '#2E3A7A'], ['t10', 'THEN A TAXI SHOWED UP', '#F2C230'], ['t11', 'MISSION OVER', '#B5372E'], ['t12', '1967 CIA REPORT', '#2A2A33'], ['t13', 'CATS CAN WALK SHORT DISTANCES', '#2E6A4A'], ['t14', 'AS SPIES: NOT PRACTICAL', '#B5372E'], ['t15', 'THE CIA SPY LOST TO ONE TAXI', '#F2C230']].forEach(([k, t, c]) => bdc(k, t, c));
  const boards = Object.values(BD);
  const a1 = person(A1), a2 = person(A2), s1 = person(S1), s2 = person(S2);
  assertDistinct([A1, A2, S1, S2]);
  const SP = [a1, a2, s1, s2]; SP.forEach((p) => sc.add(p.group || p));
  const hemi = W.sun.group.children.find((c) => c.isHemisphereLight); const H0 = hemi.intensity, S0 = W.sun.key.intensity;
  const light = (k) => { hemi.intensity = k <= 1 ? lerp(H0, 0.5, k) : lerp(0.5, 0.1, Math.min(1, k - 1)); const dk = k > 1; k = Math.min(k, 1); hemi.color.set(k > 0.4 ? '#9AA8FF' : '#FFE9D2'); hemi.groundColor.set(k > 0.4 ? '#2A2A4A' : '#5A3A2A'); W.sun.key.intensity = lerp(S0, 0.3, k); W.sun.key.color.set(k > 0.4 ? '#8A9AFF' : '#FFFFFF'); if (dk) W.sun.key.intensity = 0.08; sc.environmentIntensity = dk ? 0.07 : lerp(0.25, 0.1, k); };
  const resetAll = () => { [...SP, ...OBJ, ...boards].forEach((o) => vis(o, false)); worldKids.forEach((g) => (g.visible = false)); W.sun.group.visible = true; };
  const idle = (p, x, y, z, t, i, o = {}) => { vis(p, true); p.at(x, y, z).set({ mood: 'neutral', armL: [10, 0], armR: [10, 0], blink: blink(t, i * 0.5), ...o }); };
  const shoot = (people, from, to, at, k, fov) => {
    if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); }
    cam.position.copy(mix(from, to, k)); cam.lookAt(at); cam.updateMatrixWorld(true);
    boards.forEach((b) => { if (!b.visible) return; const dist = cam.position.distanceTo(b.position), hh = dist * Math.tan(cam.fov * Math.PI / 360), hw = hh * 0.5625, wd = b.geometry.parameters.width, sMax = (1.7 * hw * 0.88) / wd; if (b.scale.x > sMax) b.scale.setScalar(sMax);
      const n = b.position.clone().project(cam), hn = (wd * b.scale.x / 2) / hw; const ov = Math.abs(n.x) + hn - 0.92; if (ov > 0) b.position.x -= Math.sign(n.x || 1) * ov * hw; if (n.y > 0.72) b.position.y -= (n.y - 0.72) * hh; });
    people.forEach((p) => p.face(cam)); E.render(sc, cam, { ...LK, focus: cam.position.distanceTo(at) });
  };
  const board = (key, on, x, y, z, s, lt, t0) => { const b = BD[key]; vis(b, on); b.position.set(x, y, z); b.scale.setScalar(Math.max(0.01, s * pop(lt, t0))); };
  const shot = (id, st_, en, key, bp, setup, cm, sfx = []) => {
    add({ id, at: st_, note: id, draw: (lt, d, t, blit) => { resetAll(); const k = eio(clamp(lt / d)); const ppl = setup(lt, d, t, k) || []; board(key, true, bp[0], bp[1], bp[2], bp[3] || 0.95, lt, id === 'Y01' ? -0.5 : 0.12); shoot(ppl, V(...cm[0]), V(...cm[1]), V(...cm[2]), k, cm[3]); blit(); } });
    sfx.forEach(([dt, n, g]) => cue(st_ + dt, n, { gain: g ?? 0.5 }));
  };
  const put = (o, x, y, z, ry = 0, rz = 0) => { vis(o, true); o.position.set(x, y, z); o.rotation.set(0, ry, rz); };
  const KC2 = (x, y, z, ty = 1.5, fov = 44) => [[x, y, z], [x, y - 0.1, z - 0.9], [x, ty, 0], fov];
  let RT = 0;
  const outd = () => { light(0); vis(PRK, true); put(PRK, 0, 0, 0); PRK.ducks.anim(RT); PRK.peck(RT); };
  const indr = () => { light(0.25); vis(LAB, true); put(LAB, 0, 0, 0); vis(RL, true); RL.position.set(-3.6, 1.06, -1.2); RL.spin(RT); };
  const ct = (x, y, z, t, a = {}, ry = 0, s = 0.8) => { put(CAT, x, y, z, ry); CAT.scale.setScalar(s); CAT.anim(t, { blink: ((t + x) % 3.4) < 0.12, ...a }); return CAT; };
  const pp = (p, x, y, z, t, o = {}) => { vis(p, true); p.at(x, y, z).set({ mood: 'neutral', armL: [10, 0], armR: [10, 0], blink: ((t + x) % 3.3) < 0.12, ...o }); return p; };
  const BP = [0, 4.3, 0.5, 1.4];
  const puff = (x, y, z, k) => { vis(PUF, true); PUF.position.set(x, y, z); PUF.children.forEach((m, i) => { const a = i * 0.8, r = k * (0.6 + (i % 3) * 0.3); m.position.set(Math.cos(a) * r, Math.sin(a * 1.3) * r * 0.6 + k * 0.3, Math.sin(a) * r * 0.4); m.scale.setScalar(Math.max(0.01, (i < 8 ? 1 : 0.8) * (1 - k * 0.5))); m.visible = k > 0 && k < 1.3; }); };
  const vanAt = (x, z) => { put(VAN, x, 0, z, Math.PI); VAN.scale.setScalar(0.7); };

  shot('Y01', 0.25, 2.3, 't1', BP, (lt, d, t) => { RT = t; outd(); ct(0.0, 0.0, 1.5, t, { tail: 1.5 }, 0, 0.9); return [pp(a1, -1.3, 0, 1.4, t, { mood: 'smug' }), pp(a2, 1.3, 0, 1.4, t, { mood: 'sly' })]; }, KC2(0, 2.4, 9.0, 1.6, 46), [[0.2, 'pop', 0.35]]);
  shot('Y02', 2.3, 4.45, 't2', BP, (lt, d, t) => { RT = t; outd(); ct(0.0, 0.0, 1.5, t, { tail: 2, wide: true }, 0, 1.0); return []; }, [[0, 1.9, 6.4], [0, 1.9, 5.0], [0, 1.6, 0], 40], [[0.4, 'tock', 0.35]]);
  shot('Y03', 4.65, 6.7, 't3', BP, (lt, d, t) => { RT = t; indr(); ct(0, 1.06, -0.4, t, { tail: 1 }, 0, 0.8); return [pp(a1, -1.8, 0, 0.6, t, { mood: 'proud', armR: [60, 0] }), pp(a2, 1.8, 0, 0.6, t, { mood: 'worried' })]; }, KC2(0, 2.3, 8.0, 1.8, 44), [[0.3, 'pop', 0.3]]);
  shot('Y04', 6.7, 8.73, 't4', BP, (lt, d, t) => { RT = t; indr(); ct(0, 1.06, -0.4, t, { tail: 1, tilt: 0.2 }, 0.5, 0.8); return []; }, [[0.2, 2.0, 5.2], [0.2, 2.0, 4.0], [0.2, 2.0, 0], 38], [[0.4, 'switch', 0.3]]);
  shot('Y05', 8.93, 11.8, 't5', BP, (lt, d, t) => { RT = t; indr(); ct(0, 1.06, -0.4, t, { tail: 3, tailF: 4 }, Math.PI / 2, 1.0); return []; }, [[3.5, 2.0, 5.0], [0.0, 1.9, 4.6], [0, 1.9, 0], 40], []);
  shot('Y06', 11.8, 14.33, 't6', BP, (lt, d, t) => { RT = t; indr(); put(FOL, 0.0, 1.07, 0.2); FOL.scale.setScalar(1.4); ct(-1.2, 1.06, -0.4, t, { tail: 1 }, 0.3, 0.7); return [pp(a1, 1.6, 0, 0.5, t, { mood: 'proud', armR: [90, 0] })]; }, KC2(0, 2.3, 7.4, 1.6, 44), [[0.3, 'coin', 0.35]]);
  shot('Y07', 14.33, 17.6, 't7', BP, (lt, d, t) => { RT = t; outd(); return [pp(s1, -0.5, 0.5, -2.1, t, { legs: 'sit', mood: 'neutral', armL: [70, 0] }), pp(s2, 0.5, 0.5, -2.1, t, { legs: 'sit', mood: 'smug' })]; }, [[0, 2.4, 6.8], [0, 2.1, 5.4], [0, 1.4, -2], 42], [[0.4, 'tock', 0.3]]);
  shot('Y08', 17.6, 19.3, 't8', BP, (lt, d, t) => { RT = t; outd(); vanAt(-3.6, 2.6); ct(-2.1 + lt * 0.2, 0, 2.6, t, { tail: 2 }, 0.6, 0.7); return [pp(a1, -4.6, 0, 3.4, t, { mood: 'sly' }), pp(a2, -0.9, 0, 3.0, t, { mood: 'happy', armR: [120, 0] })]; }, KC2(-2.2, 2.2, 8.4, 1.2, 46), [[0.4, 'whoosh', 0.3]]);
  shot('Y09', 19.3, 21.3, 't9', BP, (lt, d, t) => { RT = t; outd(); const k = lt / 2.0; ct(-1.9 + k * 1.1, 0, 2.4 - k * 2.8, t, { tail: 3 }, 0.3, 0.7); vanAt(-3.6, 2.6); pp(s1, -0.5, 0.5, -2.1, t, { legs: 'sit' }); pp(s2, 0.5, 0.5, -2.1, t, { legs: 'sit' }); return [s1, s2]; }, [[-1.4, 1.6, 8.4], [-1.2, 1.5, 7.4], [-0.9, 1.0, 0], 46], []);
  shot('Y10', 21.3, 22.8, 't10', BP, (lt, d, t) => { RT = t; outd(); const k = lt / 1.2; const tx = 9 - Math.min(1, k) * 9.8; put(TAX, tx, 0, 0.6, Math.PI); if (k < 1) ct(-0.8, 0, 0.6, t, { tail: 3, wide: true }, 0, 0.6); puff(-0.8, 0.6, 0.6, Math.max(0, (k - 1) * 3)); return []; }, [[-0.4, 1.6, 8.6], [-0.6, 1.5, 7.6], [-0.6, 0.8, 0], 44], [[0.2, 'whoosh', 0.4], [1.2, 'boing', 0.4]]);
  shot('Y11', 22.8, 24.48, 't11', BP, (lt, d, t) => { RT = t; outd(); vanAt(-3.6, 2.6); put(TAX, 1.0, 0, 0.6, Math.PI); return [pp(a1, -4.6, 0, 3.4, t, { mood: 'shock', armL: [140, 0], armR: [140, 0] }), pp(a2, -1.0, 0, 3.0, t, { mood: 'sad', armL: [90, 0], armR: [90, 0] })]; }, KC2(-1.6, 2.2, 8.8, 1.2, 46), [[0.3, 'trombone', 0.4]]);
  shot('Y12', 24.48, 27.5, 't12', BP, (lt, d, t) => { RT = t; indr(); put(FOL, 0.0, 1.07, 0.2); FOL.scale.setScalar(1.8); return [pp(a1, 0.0, 0, 1.2, t, { mood: 'neutral', armR: [70, 0] })]; }, KC2(0, 2.3, 7.4, 1.5, 44), [[0.4, 'tock', 0.3]]);
  shot('Y13', 27.5, 29.9, 't13', BP, (lt, d, t) => { RT = t; indr(); ct(0.0, 1.06, -0.2, t, { tail: 1 }, 0, 0.8); return [pp(a1, -1.6, 0, 0.6, t, { mood: 'proud', armR: [80, 0] }), pp(a2, 1.6, 0, 0.6, t, { mood: 'happy' })]; }, KC2(0, 2.3, 7.6, 1.7, 44), [[0.3, 'pop', 0.3]]);
  shot('Y14', 29.9, 33.05, 't14', BP, (lt, d, t) => { RT = t; indr(); return [pp(a1, -1.0, 0, 0.8, t, { mood: 'sad', armR: [130, 0], armL: [10, 0] }), pp(a2, 1.0, 0, 0.8, t, { mood: 'worried' })]; }, [[0, 2.2, 7.6], [0, 2.0, 5.8], [0, 1.7, 0], 42], [[0.6, 'bruh_clip', 0.4]]);
  shot('Y15', 33.05, 35.9, 't15', BP, (lt, d, t) => { RT = t; outd(); put(TAX, 0, 0, 0.6, Math.PI); return [pp(a1, 2.6, 0, 2.2, t, { mood: 'tired' })]; }, [[0, 2.0, 8.2], [0, 1.9, 6.6], [0, 1.0, 0.6], 44], [[1.2, 'badumtss', 0.4]]);

  S.sort((a, b) => a.at - b.at);
  return { shots: S, cues: CUES };
}
