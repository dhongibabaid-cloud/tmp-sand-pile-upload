// MILLIONAIRE STORY: Tall Tale+ story short (Emma voice for girl lines).
import * as THREE from 'three';
import { clamp, lerp, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import * as WD from './core/world.js';
import * as SE from './core/sea.js';
import * as DC from './core/decor.js';
import { assertDistinct } from './core/cast.js';
import { Toon } from './core/toon.js';
import { bx, cy, sp } from './core/boston.js';
import { mat } from './core/world.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const mix = (a, b, k) => a.clone().lerp(b, k);
const blink = (t, off = 0) => (((t + off) % 3.3) < 0.12 ? 1 : 0);
const person = (l, o) => new Toon({ ...l, extra: [...(l.extra || [])] }, o);
const ROY = { body: '#4A5A3A', hat: 'visor', hatCol: '#1A2A4A', extra: ['mustache'], pattern: 'vest', patCol: '#2A3A2A' };
const WRK = { body: '#E8803A', hat: 'cap', hatCol: '#F2C230', extra: ['freckles'] };
const JDG = { body: '#222222', hat: 'bun', hatCol: '#EEEEEE', extra: ['glasses'] };
const MRC = { body: '#2A2A2A', hat: 'beanie', hatCol: '#111111', extra: ['mustache'] };
const SON = { body: '#3A6AA8', hat: 'cap', hatCol: '#C0392B', extra: ['blush'] };
const MR2 = { body: '#5A5A3A', hat: 'beanie', hatCol: '#7A7A4A', extra: ['glasses'] };
export function buildShots(E) {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cam = camera(36), LK = { bloom: 0.14, aperture: 0.0010, maxblur: 0.007 };
  const vis = (o, v) => { (o.group || o).visible = v; };
  const pop = (lt, t0, dur = 0.3) => eob(clamp((lt - t0) / dur));
  const V = (x, y, z) => V3(x, y, z);
  const W = WD.meadow(E, { sunset: false, fenceOn: false, treesOn: false, flowers: false });
  W.sun.key.position.set(5, 11, 10); W.sun.key.target.position.set(0, 0, 0); Object.assign(W.sun.key.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12 }); W.sun.key.shadow.camera.updateProjectionMatrix();
  const sc = W.scene; const worldKids = sc.children.filter((c) => !c.isLight && !(c.geometry && c.geometry.type === 'SphereGeometry' && c.geometry.parameters.radius > 100));
  const SEA = SE.sea(), FRT = SE.fort(), BOT = SE.boat(), CRT = SE.court(), PSP = SE.passport(), COIN = SE.coin(), STP = SE.stamp(), CRW = SE.crown(), PUF = new THREE.Group();
  for (let i = 0; i < 8; i++) PUF.add(new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 6), new THREE.MeshStandardMaterial({ color: '#E8E8E8', roughness: 1 })));
  [SEA, FRT, BOT, CRT].forEach((r) => r.traverse((m) => { if (m.isMesh) m.castShadow = false; }));
  const OBJ = [SEA, FRT, BOT, CRT, PSP, COIN, STP, CRW, PUF]; OBJ.forEach((o) => sc.add(o));
  const mk = (t, c) => WD.signBoard(t, { w: Math.max(1.6, t.length * 0.2), h: 0.55, bg: c[0], fg: c[1] });
  const BD = {}; const bdc = (k, t, bg) => { BD[k] = mk(t, [bg, '#FFFFFF']); sc.add(BD[k]); };
  [['t1', 'AN ABANDONED WWII FORT AT SEA', '#2A2A33'], ['t2', 'HE DECLARED IT A COUNTRY', '#B5372E'], ['t3', 'THIS IS SEALAND', '#2E3A7A'], ['t4', 'A FEW MILES OFF ENGLAND', '#2E6A4A'], ['t5', '1967: ROY BATES MOVES IN', '#2A2A33'], ['t6', 'HE MADE HIMSELF A PRINCE', '#8A3AB5'], ['t7', 'TOTAL SIZE: 400 SQ METERS', '#B5372E'], ['t8', 'WARNING SHOTS AT WORKERS', '#B5372E'], ['t9', 'BRITAIN TOOK THEM TO COURT', '#2A2A33'], ['t10', 'OUTSIDE BRITISH WATERS. CASE CLOSED.', '#2E6A4A'], ['t11', 'OWN FLAG + PASSPORTS', '#2E3A7A'], ['t12', 'OWN COINS + STAMPS', '#8A3AB5'], ['t13', '1978: ARMED MEN TOOK THE FORT', '#B5372E'], ['t14', 'HIS SON WON IT BACK', '#2E6A4A'], ['t15', 'TODAY: ONE PERMANENT RESIDENT', '#2A2A33'], ['t16', 'A RUSTY FORT THAT BECAME A COUNTRY', '#D9506E']].forEach(([k, t, c]) => bdc(k, t, c));
  const boards = Object.values(BD);
  const roy = person(ROY), wrk = person(WRK), jdg = person(JDG), mrc = person(MRC), son = person(SON), mr2 = person(MR2);
  assertDistinct([ROY, WRK, JDG, MRC, SON, MR2]);
  const SP = [roy, wrk, jdg, mrc, son, mr2]; SP.forEach((p) => sc.add(p.group || p));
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
    add({ id, at: st_, note: id, draw: (lt, d, t, blit) => { resetAll(); const k = eio(clamp(lt / d)); const ppl = setup(lt, d, t, k) || []; board(key, true, bp[0], bp[1], bp[2], bp[3] || 0.95, lt, id === 'W01' ? -0.5 : 0.12); shoot(ppl, V(...cm[0]), V(...cm[1]), V(...cm[2]), k, cm[3]); blit(); } });
    sfx.forEach(([dt, n, g]) => cue(st_ + dt, n, { gain: g ?? 0.5 }));
  };
  const put = (o, x, y, z, ry = 0, rz = 0) => { vis(o, true); o.position.set(x, y, z); o.rotation.set(0, ry, rz); };
  let RT = 0; const DY = 3.97;
  const seaS = (lg = 0) => { light(lg); vis(SEA, true); put(SEA, 0, 0, 0); SEA.anim(RT); vis(FRT, true); put(FRT, 0, 0, -2); FRT.anim(RT); };
  const bob = (o, x, y, z, t, ry = 0) => put(o, x, y + Math.sin(t * 1.5) * 0.06, z, ry, Math.sin(t * 1.2) * 0.03);
  const pp = (p, x, y, z, t, o = {}) => { vis(p, true); p.at(x, y, z).set({ mood: 'neutral', armL: [10, 0], armR: [10, 0], blink: ((t + x) % 3.3) < 0.12, ...o }); return p; };
  const puff = (x, y, z, k) => { vis(PUF, true); PUF.position.set(x, y, z); PUF.children.forEach((m, i) => { const a = i * 0.8, r = k * (0.4 + (i % 3) * 0.2); m.position.set(Math.cos(a) * r, Math.sin(a * 1.3) * r * 0.6 + k * 0.2, Math.sin(a) * r * 0.5); m.scale.setScalar(Math.max(0.01, 1 - k * 0.6)); m.visible = k > 0 && k < 1.5; }); };
  const BP = (y = 7.2, z = 0.5) => [0, y, z, 1.5];

  shot('W01', 0.25, 2.6, 't1', BP(6.6, 3), (lt, d, t) => { RT = t; seaS(); bob(BOT, 4.2, 0, 2.0, t, 0.3); return []; }, [[0, 2.4, 13.5], [0, 2.8, 11.5], [0, 3.6, -2], 50], [[0.2, 'whoosh', 0.3]]);
  shot('W02', 2.6, 5.11, 't2', BP(7.2, 1), (lt, d, t) => { RT = t; seaS(); return [pp(roy, -0.4, DY, -1.0, t, { mood: 'proud', armR: [150, 0] })]; }, [[0.4, 5.6, 7.4], [0.4, 5.5, 6.0], [0.4, 4.8, -1.5], 44], [[0.4, 'pop', 0.35]]);
  shot('W03', 5.11, 6.9, 't3', BP(6.4, 3), (lt, d, t) => { RT = t; seaS(); return []; }, [[0, 3.0, 9.0], [0, 3.4, 7.0], [0, 4.2, -2], 44], [[0.3, 'tock', 0.3]]);
  shot('W04', 6.9, 8.65, 't4', BP(6.4, 3), (lt, d, t) => { RT = t; seaS(); bob(BOT, 2.0 + lt * 0.5, 0, 3.0, t, 0.2); return []; }, [[3.5, 2.0, 12.0], [2.5, 2.6, 10.0], [0.5, 3.6, -2], 48], []);
  shot('W05', 8.65, 10.7, 't5', BP(7.2, 1), (lt, d, t) => { RT = t; seaS(); const k = Math.min(1, lt / 1.6); return [pp(roy, 2.1 - k * 1.0, 1.0 + k * 2.97, 0.0 - k * 1.0, t, { mood: 'happy', armL: [60, 0] })]; }, [[1.6, 4.0, 8.4], [1.4, 4.2, 7.0], [1.4, 3.2, -1], 44], [[0.5, 'step', 0.3], [1.1, 'step', 0.3]]);
  shot('W06', 10.7, 12.82, 't6', BP(7.4, 1), (lt, d, t) => { RT = t; seaS(); pp(roy, 0.0, DY, -1.0, t, { mood: 'proud', armR: [90, 0] }); vis(CRW, true); CRW.position.set(0.0, DY + 2.55 + Math.max(0, 1.2 - lt * 2.0), -1.0); CRW.rotation.y = t * 2; return [roy]; }, [[0, 5.6, 7.0], [0, 5.5, 5.8], [0, 5.0, -1.2], 42], [[0.9, 'pop', 0.4]]);
  shot('W07', 13.02, 15.9, 't7', BP(10.5, -1), (lt, d, t) => { RT = t; seaS(); pp(roy, 0.3, DY, -1.0, t, { mood: 'worried' }); return [roy]; }, [[0, 7.0, 24], [0, 7.4, 20], [0, 3.0, -2], 50], [[0.4, 'tock', 0.35]]);
  shot('W08', 15.9, 18.4, 't8', BP(6.8, 1), (lt, d, t) => { RT = t; seaS(); bob(BOT, 3.4, 0, 1.0, t, 0.5); pp(roy, 0.5, DY, -0.8, t, { mood: 'angry', armR: [150 + Math.sin(t * 12) * 20, 0] }); pp(wrk, 3.2, 0.6, 1.1, t, { mood: 'shock', armL: [140, 0], armR: [140, 0] }); puff(0.0, DY + 1.8, -0.3, (lt % 1) * 1.4); return [roy, wrk]; }, [[1.8, 4.6, 9.2], [1.8, 4.4, 8.0], [1.8, 3.3, -0.5], 48], [[0.3, 'boom', 0.3], [1.2, 'boom', 0.3]]);
  shot('W09', 18.4, 20.6, 't9', [0, 4.4, 0.5, 1.5], (lt, d, t) => { RT = t; light(0.1); vis(CRT, true); put(CRT, 0, 0, 0); return [pp(jdg, 0, 1.45, -1.6, t, { mood: 'neutral', armR: [90, 0], legs: 'sit' }), pp(roy, -1.5, 0, 1.0, t, { mood: 'angry' }), pp(wrk, 1.5, 0, 1.0, t, { mood: 'angry' })]; }, [[0, 2.6, 8.4], [0, 2.5, 7.0], [0, 1.7, -1], 46], [[0.4, 'tock', 0.35]]);
  shot('W10', 20.6, 23.63, 't10', [0, 4.4, 0.5, 1.5], (lt, d, t) => { RT = t; light(0.1); vis(CRT, true); put(CRT, 0, 0, 0); CRT.gavel.rotation.z = (lt > 1.2 && lt < 1.5) ? -0.8 : 0.2; return [pp(jdg, 0, 1.45, -1.6, t, { mood: 'neutral', armR: [lt > 1.2 && lt < 1.5 ? 170 : 90, 0], legs: 'sit' }), pp(roy, -1.5, 0, 1.0, t, { mood: lt > 1.3 ? 'happy' : 'angry', armL: [lt > 1.3 ? 160 : 10, 0], armR: [lt > 1.3 ? 160 : 10, 0] }), pp(wrk, 1.5, 0, 1.0, t, { mood: lt > 1.3 ? 'shock' : 'angry' })]; }, [[0, 2.6, 8.4], [0, 2.5, 6.8], [0, 1.7, -1], 46], [[1.2, 'thud', 0.5]]);
  shot('W11', 23.63, 25.2, 't11', BP(6.0, 3), (lt, d, t) => { RT = t; seaS(0.05); vis(PSP, true); put(PSP, -0.8, 5.2, 1.0, t * 1.5); PSP.scale.setScalar(1.4); return [pp(roy, 1.4, DY, -0.6, t, { mood: 'proud', armL: [120, 0] })]; }, [[0.2, 5.3, 8.0], [0.2, 5.2, 6.6], [0.2, 4.8, -1], 44], [[0.3, 'stamp', 0.4]]);
  shot('W12', 25.2, 26.98, 't12', BP(6.0, 3), (lt, d, t) => { RT = t; seaS(0.05); vis(COIN, true); put(COIN, -1.0, 5.4, 1.0, t * 2); COIN.scale.setScalar(0.9); vis(STP, true); put(STP, 1.1, 5.3, 1.0, Math.sin(t) * 0.3); STP.scale.setScalar(1.0); return [pp(roy, 0.0, DY, -0.6, t, { mood: 'happy' })]; }, [[0, 5.3, 8.0], [0, 5.2, 6.6], [0, 4.8, -1], 44], [[0.3, 'coin', 0.4]]);
  shot('W13', 26.98, 29.4, 't13', BP(7.2, 1), (lt, d, t) => { RT = t; seaS(0.3); bob(BOT, 3.2, 0, 0.5, t, 0.6); pp(mrc, -0.6, DY, -0.9, t, { mood: 'angry', armL: [100, 0] }); pp(mr2, 0.6, DY, -0.9, t, { mood: 'angry', armR: [100, 0] }); return [mrc, mr2]; }, [[0, 5.6, 8.0], [0, 5.5, 6.6], [0, 4.8, -1.2], 44], [[0.3, 'whoosh', 0.3]]);
  shot('W14', 29.4, 31.997, 't14', BP(7.2, 1), (lt, d, t) => { RT = t; seaS(0.1); pp(son, 0.0, DY, -0.6, t, { mood: 'proud', armL: [160, 0], armR: [160, 0] }); const k = Math.min(1, lt / 2.0); bob(BOT, 2.0 + k * 6, 0, 1.5, t, 0.5); pp(mrc, 2.0 + k * 6, 0.62, 1.5, t, { mood: 'sad' }); pp(mr2, 2.9 + k * 6, 0.62, 1.4, t, { mood: 'sad' }); return [son, mrc, mr2]; }, [[2.0, 5.2, 9.4], [2.0, 5.0, 8.4], [2.0, 3.8, -0.5], 48], [[0.4, 'cheer', 0.4]]);
  shot('W15', 32.0, 34.29, 't15', BP(7.4, 1), (lt, d, t) => { RT = t; seaS(0.45); pp(roy, 0.8, DY, -1.0, t, { mood: 'tired', armL: [10, 0] }); return [roy]; }, [[0.8, 5.8, 8.8], [0.8, 5.7, 7.2], [0.8, 4.8, -1.2], 44], [[0.4, 'tock', 0.3]]);
  shot('W16', 34.29, 37.2, 't16', BP(7.4, 3), (lt, d, t) => { RT = t; seaS(); bob(BOT, 3.5 + lt * 0.2, 0, 2.0, t, 0.5); return []; }, [[0, 2.6, 12.5], [0, 3.2, 10.0], [0, 4.0, -2], 50], [[1.4, 'badumtss', 0.4]]);

  S.sort((a, b) => a.at - b.at);
  return { shots: S, cues: CUES };
}
