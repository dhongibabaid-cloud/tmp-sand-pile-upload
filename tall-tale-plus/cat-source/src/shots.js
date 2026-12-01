// MILLIONAIRE STORY: Tall Tale+ story short (Emma voice for girl lines).
import * as THREE from 'three';
import { clamp, lerp, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import * as WD from './core/world.js';
import * as CT from './core/ct.js';
import * as DC from './core/decor.js';
import { assertDistinct } from './core/cast.js';
import { Toon } from './core/toon.js';
import { bx, cy, sp } from './core/boston.js';
import { mat } from './core/world.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const mix = (a, b, k) => a.clone().lerp(b, k);
const blink = (t, off = 0) => (((t + off) % 3.3) < 0.12 ? 1 : 0);
const person = (l, o) => new Toon({ ...l, extra: [...(l.extra || [])] }, o);
const YOU = { body: '#E2663C', hat: 'cap', hatCol: '#222222', pattern: 'stripes', patCol: '#A8401F', extra: ['freckles'] };
export function buildShots(E) {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cam = camera(36), LK = { bloom: 0.14, aperture: 0.0010, maxblur: 0.007 };
  const vis = (o, v) => { (o.group || o).visible = v; };
  const pop = (lt, t0, dur = 0.3) => eob(clamp((lt - t0) / dur));
  const V = (x, y, z) => V3(x, y, z);
  const W = WD.meadow(E, { sunset: false, fenceOn: false, treesOn: false, flowers: false });
  W.sun.key.position.set(5, 11, 10); W.sun.key.target.position.set(0, 0, 0); Object.assign(W.sun.key.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12 }); W.sun.key.shadow.camera.updateProjectionMatrix();
  const sc = W.scene; const worldKids = sc.children.filter((c) => !c.isLight && !(c.geometry && c.geometry.type === 'SphereGeometry' && c.geometry.parameters.radius > 100));
  const RM = CT.bedroom(), CAT = CT.cat({}), CAT2 = CT.cat({ collar: '#3EA050' }), PHN = CT.phone(), CUP = CT.cup(), GLS = CT.glass(), PLN = CT.plant(), MIC = CT.mic(), NT = CT.notes();
  const CROWN = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.28, 5), new THREE.MeshStandardMaterial({ color: '#F2C230', metalness: 0.8, roughness: 0.3 })); sc.add(CROWN);
  const FISH = new THREE.Group(); (() => { const m = new THREE.MeshStandardMaterial({ color: '#7AB8E8', roughness: 0.4 }); const b = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), m); b.scale.set(1.4, 0.7, 0.5); FISH.add(b); const t = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.2, 3), m); t.rotation.z = Math.PI / 2; t.position.x = -0.32; FISH.add(t); const p = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.03, 16), new THREE.MeshStandardMaterial({ color: '#EEE', roughness: 0.3 })); p.position.y = -0.18; FISH.add(p); })(); sc.add(FISH);
  RM.traverse((m) => { if (m.isMesh) m.castShadow = false; });
  const OBJ = [RM, CAT, CAT2, PHN, CUP, GLS, PLN, MIC, NT, CROWN, FISH]; OBJ.forEach((o) => sc.add(o));
  const mk = (t, c) => WD.signBoard(t, { w: Math.max(1.6, t.length * 0.2), h: 0.55, bg: c[0], fg: c[1] });
  const BD = {}; const bdc = (k, t, bg) => { BD[k] = mk(t, [bg, '#FFFFFF']); sc.add(BD[k]); };
  [['t1', 'YOU CAN TALK TO YOUR CAT. ONE DAY.', '#E8913A'], ['t2', 'WHY DO YOU MEOW AT 3 AM?', '#2A2A33'], ['t3', "BECAUSE YOU WERE ASLEEP. I WASN'T.", '#B5372E'], ['t4', 'CATS SLEEP 12-16 HOURS A DAY', '#2E3A7A'], ['t5', 'THE REST: BIG PLANS', '#B5372E'], ['t6', 'I ONLY MEOW AT HUMANS', '#8A3AB5'], ['t7', "CATS DON'T MEOW AT EACH OTHER", '#2E6A4A'], ['t8', 'WHY DO YOU KNOCK STUFF OFF?', '#2A2A33'], ['t9', '*PUSHES PHONE OFF*', '#B5372E'], ['t10', 'DO YOU LOVE ME?', '#E85A7A'], ['t11', 'YOU ARE MY STAFF.', '#8A3AB5'], ['t12', 'I LOVE YOU. BUT...', '#E85A7A'], ['t13', 'STOP SINGING IN THE SHOWER', '#B5372E'], ['t14', 'BY MIDNIGHT: BACK TO STARING AT THE WALL', '#2A2A33']].forEach(([k, t, c]) => bdc(k, t, c));
  const boards = Object.values(BD);
  const you = person(YOU);
  const SP = [you]; SP.forEach((p) => sc.add(p.group || p));
  const ZZ = [0, 1, 2].map(() => { const b = WD.signBoard('Z', { w: 0.6, h: 0.6, bg: '#2A3A6A', fg: '#FFFFFF' }); sc.add(b); return b; }); boards.push(...ZZ);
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
    add({ id, at: st_, note: id, draw: (lt, d, t, blit) => { resetAll(); const k = eio(clamp(lt / d)); const ppl = setup(lt, d, t, k) || []; board(key, true, bp[0], bp[1], bp[2], bp[3] || 0.95, lt, id === 'K01' ? -0.5 : 0.12); shoot(ppl, V(...cm[0]), V(...cm[1]), V(...cm[2]), k, cm[3]); blit(); } });
    sfx.forEach(([dt, n, g]) => cue(st_ + dt, n, { gain: g ?? 0.5 }));
  };
  const put = (o, x, y, z, ry = 0, rz = 0) => { vis(o, true); o.position.set(x, y, z); o.rotation.set(0, ry, rz); };
  const KC2 = (x, y, z, ty = 1.5, fov = 44) => [[x, y, z], [x, y - 0.1, z - 0.9], [x, ty, 0], fov];
  let RT = 0;
  const night = () => { light(0.45); vis(RM, true); put(RM, 0, 0, 0); };
  const ct = (c, x, y, z, t, a = {}, ry = 0, s = 0.8) => { put(c, x, y, z, ry); c.scale.setScalar(s); c.anim(t, { blink: ((t + x) % 3.4) < 0.12, ...a }); return c; };
  const me = (t, o = {}, x = 0.6, z = 0.4, y = 0) => { vis(you, true); you.at(x, y, z).set({ mood: 'neutral', armL: [10, 0], armR: [10, 0], blink: ((t + 1) % 3.3) < 0.12, ...o }); return you; };
  const zz = (lt, x, y) => ZZ.forEach((b, i) => { vis(b, true); const k = ((lt * 0.5 + i / 3) % 1); b.position.set(x + k * 0.5, y + k * 0.8, 1.2); b.scale.setScalar(Math.max(0.01, (0.35 + i * 0.1) * Math.min(1, k * 6) * (1 - Math.max(0, k - 0.8) * 5))); });
  const BP = [0, 4.1, 0.5, 1.4];
  const fall = (o, x0, y0, z0, lt, t0, vx, spin = 3) => { vis(o, true); const k = Math.max(0, lt - t0); const y = Math.max(0.0, y0 - 6 * k * k); o.position.set(x0 + vx * Math.min(k, 0.6), y, z0); o.rotation.set(0, 0, k > 0 && y > 0 ? k * spin : 0); };

  shot('K01', 0.25, 3.2, 't1', BP, (lt, d, t) => { RT = t; night(); ct(CAT, 0.5, 1.05, -0.9, t, { wide: true, tail: 1.5 }, 0.2, 0.7); return [me(t, { mood: 'shock', legs: 'sit', armR: [140 + Math.sin(t * 6) * 15, 0] }, 1.9, -1.4, 0.98)]; }, KC2(1.0, 2.3, 8.2, 1.7, 46), [[0.2, 'pop', 0.35]]);
  shot('K02', 3.4, 6.0, 't2', BP, (lt, d, t) => { RT = t; night(); ct(CAT, 0.2, 0.0, 0.8, t, { talk: false, tailF: 3 }, 0, 0.95); return [me(t, { mood: 'tired', armR: [100, 0] }, 1.6, -0.3)]; }, KC2(0.9, 2.1, 7.0, 1.6, 44), [[0.4, 'tock', 0.4]]);
  shot('K03', 6.0, 9.18, 't3', BP, (lt, d, t) => { RT = t; night(); ct(CAT, 0.0, 0.0, 1.0, t, { talk: true, tailF: 5, wide: lt > 1.5 }, 0, 1.0); return []; }, [[0, 1.9, 5.8], [0, 1.9, 4.4], [0, 1.6, 0], 40], []);
  shot('K04', 9.18, 11.3, 't4', [4.3, 4.1, 0.5, 1.2], (lt, d, t) => { RT = t; night(); ct(CAT, 5.0, 2.12, -1.7, t, { sleep: true, tail: 0.3 }, -0.3, 0.7); zz(lt, 4.8, 3.6); return []; }, [[4.2, 2.8, 8.0], [4.4, 2.8, 6.4], [4.9, 2.8, 0], 44], [[0.2, 'snoring', 0.45]]);
  shot('K05', 11.3, 13.27, 't5', BP, (lt, d, t) => { RT = t; night(); ct(CAT, -1.8, 1.1, -2.2, t, { wide: true, tail: 1.5, talk: false, look: -0.1 }, 0.0, 0.8); return []; }, [[-1.8, 1.9, 6.4], [-1.8, 2.0, 4.8], [-1.8, 2.1, 0], 40], [[0.3, 'whoosh', 0.3]]);
  shot('K06', 13.27, 15.7, 't6', BP, (lt, d, t) => { RT = t; night(); ct(CAT, 0.0, 0.0, 1.0, t, { talk: true, tilt: 0.1 }, 0, 1.0); return [me(t, { mood: 'happy' }, 1.6, 0.0)]; }, KC2(0.6, 2.1, 6.8, 1.6, 44), []);
  shot('K07', 15.7, 18.26, 't7', BP, (lt, d, t) => { RT = t; night(); ct(CAT, -0.8, 0.0, 0.8, t, { tail: 1 }, 0.9, 0.9); ct(CAT2, 0.8, 0.0, 0.8, t, { tail: 1 }, -0.9, 0.85); return []; }, KC2(0, 1.9, 6.8, 1.4, 42), [[0.4, 'tock', 0.35]]);
  shot('K08', 18.26, 20.5, 't8', BP, (lt, d, t) => { RT = t; night(); ct(CAT, -1.8, 1.1, -2.4, t, { wide: true, tail: 2 }, 0, 0.55); vis(PHN, true); put(PHN, -1.2, 1.11, -2.2, 0, 0); PHN.rotation.x = -Math.PI / 2; put(CUP, -2.4, 1.1, -2.2); put(GLS, -2.2, 1.1, -2.0); return [me(t, { mood: 'angry', armR: [140, 0] }, 1.0, 0.0)]; }, KC2(-0.6, 2.1, 7.4, 1.5, 44), []);
  shot('K09', 20.5, 23.19, 't9', BP, (lt, d, t) => { RT = t; night(); const pa = Math.min(1, lt / 0.9); ct(CAT, -1.8, 1.1, -2.4, t, { talk: false, tail: 3 }, 0.0, 0.55); CAT.position.x = -1.8 + Math.min(1, Math.max(0, lt - 0.5) / 0.5) * 0.4; fall(PHN, -1.2, 1.11, -2.2, lt, 0.9, 0.5); PHN.rotation.x = -Math.PI / 2 + Math.max(0, lt - 0.9) * 3; fall(CUP, -2.4, 1.1, -2.2, lt, 1.4, 0.3); fall(GLS, -2.2, 1.1, -2.0, lt, 1.9, 0.3); return [me(t, { mood: 'shock', armL: [130, 0] }, 1.0, 0.0)]; }, KC2(-0.9, 1.9, 7.2, 1.2, 44), [[1.6, 'thud', 0.5], [2.1, 'thud', 0.5]]);
  shot('K10', 23.19, 25.0, 't10', BP, (lt, d, t) => { RT = t; night(); ct(CAT, 0.2, 0.0, 0.8, t, { tail: 1 }, 0, 1.0); return [me(t, { mood: 'happy', armL: [100, 0], armR: [100, 0] }, 1.6, 0.4)]; }, KC2(0.8, 2.1, 7.0, 1.6, 44), []);
  shot('K11', 25.0, 26.59, 't11', [4.3, 4.3, 0.5, 1.2], (lt, d, t) => { RT = t; night(); ct(CAT, 5.0, 2.12, -1.7, t, { talk: true, tail: 2 }, -0.5, 0.75); vis(CROWN, true); CROWN.position.set(4.95, 2.12 + (1.4 + 0.45) * 0.75, -1.6); vis(FISH, true); FISH.position.set(4.2, 1.3, 0.0); FISH.rotation.set(0, 0.3, 0); return [me(t, { mood: 'worried', armL: [100, 0], armR: [100, 0] }, 3.6, 0.5)]; }, [[4.2, 2.4, 6.8], [4.4, 2.4, 5.6], [4.4, 1.8, 0], 44], [[0.3, 'pop', 0.3]]);
  shot('K12', 26.59, 28.6, 't12', BP, (lt, d, t) => { RT = t; night(); ct(CAT, 0.0, 0.0, 1.0, t, { talk: true, tilt: -0.15 }, 0, 1.0); return []; }, [[0, 1.9, 5.8], [0, 1.9, 4.6], [0, 1.6, 0], 38], []);
  shot('K13', 28.6, 30.4, 't13', BP, (lt, d, t) => { RT = t; night(); ct(CAT, -1.2, 0.0, 1.0, t, { sleep: true, tilt: 0.2 }, 0.3, 0.9); vis(NT, true); NT.position.set(1.4, 2.4, 1.2); NT.run(t); vis(MIC, true); put(MIC, 1.9, 1.35, 0.6); return [me(t, { mood: 'laugh', armL: [120, 0], armR: [10, 0], talk: 1 }, 1.4, 0.4)]; }, KC2(0.2, 2.2, 7.8, 1.7, 46), [[0.3, 'boing', 0.3]]);
  shot('K14', 30.37, 34.4, 't14', BP, (lt, d, t) => { RT = t; night(); ct(CAT, -3.9, 0.0, -2.4, t, { tail: 2 }, Math.PI, 0.9); return [me(t, { mood: 'tired', legs: 'sit', armL: [10, 0] }, 0.4, -0.2, 0.0)]; }, [[-1.2, 2.2, 8.4], [-1.9, 2.0, 6.4], [-3.2, 1.6, 0], 44], [[1.2, 'trombone', 0.35], [3.0, 'badumtss', 0.4]]);

  S.sort((a, b) => a.at - b.at);
  return { shots: S, cues: CUES };
}
