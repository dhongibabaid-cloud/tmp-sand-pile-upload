// MILLIONAIRE STORY: Tall Tale+ story short (Emma voice for girl lines).
import * as THREE from 'three';
import { clamp, lerp, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import * as WD from './core/world.js';
import * as PW from './core/pigwar.js';
import * as SL from './core/sl.js';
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
  const CAR = SL.car(), SLO = SL.sloth({ cap: '#2FA84F' }), GP = SL.gps(), TUR = SL.turtle(), SNA = SL.snail(), OLD = SL.oldman(), SLO2 = SL.sloth({});
  CAR.traverse((m) => { if (m.isMesh) m.castShadow = false; });
  const OBJ = [CAR, GP, TUR, SNA, OLD, SLO2]; OBJ.forEach((o) => sc.add(o));
  const mk = (t, c) => WD.signBoard(t, { w: Math.max(1.6, t.length * 0.2), h: 0.55, bg: c[0], fg: c[1] });
  const BD = {}; const bdc = (k, t, bg) => { BD[k] = mk(t, [bg, '#FFFFFF']); sc.add(BD[k]); };
  [['t1', 'YOUR UBER DRIVER IS A SLOTH', '#2E6A4A'], ['t2', 'ETA: 4 MIN... 3 DAYS AGO', '#B5372E'], ['t3', '41 YARDS A DAY', '#2A2A33'], ['t4', 'AIRPORT: 30 MILES', '#2E3A7A'], ['t5', '3.5 YEAR TRIP', '#B5372E'], ['t6', 'WANT SOME MUSIC?', '#8A3AB5'], ['t7', 'THEN HE FELL ASLEEP', '#2A2A33'], ['t8', 'A TURTLE PASSED US', '#2E6A4A'], ['t9', 'THEN A SNAIL', '#B5372E'], ['t10', 'THEN A VERY OLD MAN', '#2E3A7A'], ['t11', 'HALFWAY: I HAVE TO GO', '#B5372E'], ['t12', 'CLIMBS DOWN ONCE A WEEK', '#2A2A33'], ['t13', 'WAITING...', '#8A3AB5'], ['t14', '5 STARS', '#2E6A4A'], ['t15', 'HE SEES IT NEXT TUESDAY', '#B5372E'], ['t16', 'YOUR DRIVER IS A SLOTH', '#2E6A4A']].forEach(([k, t, c]) => bdc(k, t, c));
  const boards = Object.values(BD);
  const you = person(YOU);
  const SP = [you, SLO]; SP.forEach((p) => sc.add(p.group || p));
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
    add({ id, at: st_, note: id, draw: (lt, d, t, blit) => { resetAll(); const k = eio(clamp(lt / d)); const ppl = setup(lt, d, t, k) || []; board(key, true, bp[0], bp[1], bp[2], bp[3] || 0.95, lt, id === 'S01' ? -0.5 : 0.12); shoot(ppl, V(...cm[0]), V(...cm[1]), V(...cm[2]), k, cm[3]); blit(); } });
    sfx.forEach(([dt, n, g]) => cue(st_ + dt, n, { gain: g ?? 0.5 }));
  };
  const put = (o, x, y, z, ry = 0, rz = 0) => { vis(o, true); o.position.set(x, y, z); o.rotation.set(0, ry, rz); };
  const KC2 = (x, y, z, ty = 1.5, fov = 44) => [[x, y, z], [x, y - 0.1, z - 0.9], [x, ty, 0], fov];
  let RT = 0;
  const day = () => { light(0); vis(CAR, true); put(CAR, 0, 0, 0); CAR.scn.scroll(RT); CAR.hang.rotation.z = Math.sin(RT * 1.4) * 0.06; CAR.hang.scale.setScalar(0.7); CAR.seats.visible = true; CAR.roof.visible = true; CAR.hang.visible = true; CAR.wheel.rotation.z = Math.sin(RT * 0.6) * 0.03; };
  const drv = (t, a = {}, x = -0.95) => { vis(SLO, true); SLO.position.set(x, 0.42, 0.05); SLO.rotation.set(0, 0, 0); SLO.scale.setScalar(0.95); SLO.anim(t, { armL: 52, armR: 52, ...a }); return SLO; };
  const me = (t, o = {}) => { vis(you, true); you.at(0.95, 0.62, 0.05).set({ mood: 'neutral', armL: [10, 0], armR: [10, 0], legs: 'sit', blink: blink(t, 1), ...o }); return you; };
  const zz = (lt, x, y) => ZZ.forEach((b, i) => { vis(b, true); const k = ((lt * 0.5 + i / 3) % 1); b.position.set(x + k * 0.5, y + k * 1.0, 1.0); b.scale.setScalar(Math.max(0.01, (0.35 + i * 0.1) * Math.min(1, k * 6) * (1 - Math.max(0, k - 0.8) * 5))); });
  const gpsAt = (x, y, z, s = 1) => { put(GP, x, y, z); GP.scale.setScalar(s); };
  const pass = (obj, lt, d, y, s, dir = 1) => { vis(obj, true); const k = lt / d; obj.position.set(dir * (-3.2 + k * 6.4), y, -3.0); obj.scale.setScalar(s); obj.rotation.y = dir > 0 ? 0 : Math.PI; };
  const bob = (o, t, a = 0.03) => (o.position.y += Math.sin(t * 6) * a);

  shot('S01', 0.25, 2.8, 't1', [0, 3.9, 0.5], (lt, d, t) => { RT = t; day(); drv(t, { smile: 1, talk: 1 }); return [me(t, { mood: 'shock', armR: [140 + Math.sin(t * 6) * 15, 0] })]; }, KC2(0, 2.3, 8.4, 1.6, 46), [[0.2, 'pop', 0.35]]);
  shot('S02', 2.8, 5.99, 't2', [0, 3.9, 0.5], (lt, d, t) => { RT = t; day(); drv(t, { sleep: lt > 1.4 }); const p = me(t, { mood: 'tired', armL: [10, 0] }); gpsAt(0, 1.8, 1.6, 0.9); GP.rotation.y = 0; return [p]; }, [[0, 2.2, 8.4], [0, 2.0, 6.6], [0, 1.6, 0], 44], [[0.5, 'tock', 0.4], [1.6, 'tock', 0.4]]);
  shot('S03', 5.99, 7.4, 't3', [0, 3.9, 0.5], (lt, d, t) => { RT = t; day(); drv(t, { talk: 1, smile: 1, armL: 50, armR: 50 }); return []; }, [[-0.95, 2.0, 4.4], [-0.95, 1.95, 3.4], [-0.95, 1.7, 0], 40], [[0.2, 'pop', 0.3]]);
  shot('S04', 7.4, 8.87, 't3', [-0.2, 3.9, 0.5], (lt, d, t) => { RT = t; day(); const k = Math.min(1, lt / 1.4); drv(t, { armL: 52 + k * 8, armR: 52 }); return []; }, [[-0.95, 1.2, 4.2], [-0.95, 1.2, 3.0], [-0.95, 1.1, 0.6], 40], [[0.2, 'step', 0.3]]);
  shot('S05', 8.87, 10.7, 't4', [0, 3.9, 0.5], (lt, d, t) => { RT = t; day(); drv(t); gpsAt(0, 1.7, 1.3, 1.7 + lt * 0.05); return []; }, [[0, 1.8, 5.2], [0, 1.8, 3.6], [0, 1.7, 0], 40], [[0.3, 'switch', 0.3]]);
  shot('S06', 10.7, 12.57, 't5', [0, 3.9, 0.5], (lt, d, t) => { RT = t; day(); drv(t, { sleep: true }); return [me(t, { mood: 'shock', armL: [150, 0], armR: [150, 0] })]; }, KC2(0.1, 2.2, 7.8, 1.6, 44), [[0.1, 'trombone', 0.4]]);
  shot('S07', 12.57, 14.4, 't6', [0, 3.9, 0.5], (lt, d, t) => { RT = t; day(); drv(t, { talk: 1, smile: 1 }); return [me(t, { mood: 'happy' })]; }, KC2(-0.1, 2.1, 7.6, 1.6, 42), [[0.2, 'pop', 0.3]]);
  shot('S08', 14.4, 16.19, 't7', [0, 3.9, 0.5], (lt, d, t) => { RT = t; day(); drv(t, { sleep: true }); zz(lt, -0.7, 2.5); return [me(t, { mood: 'angry', armR: [130 + Math.sin(t * 10) * 20, 0] })]; }, KC2(0, 2.1, 7.4, 1.6, 42), [[0.1, 'snoring', 0.45]]);
  shot('S09', 16.19, 17.4, 't8', [0, 3.6, -1.0], (lt, d, t) => { RT = t; day(); CAR.seats.visible = false; CAR.roof.visible = false; CAR.hang.visible = false; pass(TUR, lt, d, 1.55, 0.9); bob(TUR, t); return []; }, [[0, 3.4, 3.0], [0, 3.3, 2.4], [0, 2.0, -3], 40], [[0.3, 'whoosh', 0.35]]);
  shot('S10', 17.4, 18.6, 't9', [0, 3.6, -1.0], (lt, d, t) => { RT = t; day(); CAR.seats.visible = false; CAR.roof.visible = false; CAR.hang.visible = false; pass(SNA, lt, d, 1.55, 1.0); return []; }, [[0, 3.4, 3.0], [0, 3.3, 2.4], [0, 2.0, -3], 40], [[0.3, 'whoosh', 0.35]]);
  shot('S11', 18.6, 19.99, 't10', [0, 3.6, -1.0], (lt, d, t) => { RT = t; day(); CAR.seats.visible = false; CAR.roof.visible = false; CAR.hang.visible = false; pass(OLD, lt, d, 1.45, 0.85); bob(OLD, t, 0.015); return []; }, [[0, 3.4, 3.0], [0, 3.3, 2.4], [0, 2.0, -3], 40], [[0.3, 'whoosh', 0.35], [0.9, 'ohhhhhh', 0.5]]);
  shot('S12', 19.99, 21.5, 't11', [0, 3.9, 0.5], (lt, d, t) => { RT = t; day(); drv(t, { talk: 1, armL: 20, armR: 20 }); return [me(t, { mood: 'worried' })]; }, KC2(0, 2.2, 7.8, 1.6, 44), [[0.3, 'pop', 0.3]]);
  shot('S13', 21.5, 23.6, 't12', [0, 3.9, 0.5], (lt, d, t) => { RT = t; day(); const k = Math.min(1, lt / 1.8); vis(SLO, true); SLO.position.set(-0.95 - k * 2.0, 0.42 - k * 0.0, 0.05); SLO.anim(t, { armL: 100 - k * 40, armR: 20, smile: 1 }); const c = CAR; return [me(t, { mood: 'shock', armL: [10, 0] })]; }, KC2(-1.3, 2.2, 8.0, 1.6, 46), [[0.4, 'creak', 0.3]]);
  shot('S14', 23.6, 25.25, 't13', [0, 3.6, -1.0], (lt, d, t) => { RT = t; day(); CAR.seats.visible = false; CAR.roof.visible = false; CAR.hang.visible = false; vis(SLO2, true); const k = Math.min(1, lt / 1.6); SLO2.position.set(0.4, 1.5 + k * 0.5, -2.95); SLO2.scale.setScalar(0.6); SLO2.anim(t, { armL: 160, armR: 160 }); return []; }, [[0.4, 3.0, 3.0], [0.4, 3.0, 2.4], [0.4, 2.0, -3], 40], []);
  shot('S15', 25.25, 26.6, 't14', [0, 3.9, 0.5], (lt, d, t) => { RT = t; day(); drv(t, { sleep: true }); return [me(t, { mood: 'proud', armL: [120, 0] })]; }, KC2(0, 2.2, 7.6, 1.6, 44), [[0.2, 'cheer', 0.3]]);
  shot('S16', 26.6, 27.97, 't15', [0, 3.9, 0.5], (lt, d, t) => { RT = t; day(); drv(t, { sleep: true }); zz(lt, -0.7, 2.5); return [me(t, { mood: 'tired', armR: [10, 0] })]; }, [[0, 2.2, 8.0], [0, 2.0, 6.4], [0, 1.6, 0], 44], [[0.2, 'snoring', 0.35]]);
  shot('S17', 27.97, 29.7, 't16', [0, 3.9, 0.5], (lt, d, t) => { RT = t; day(); drv(t, { smile: 1, talk: 1, armL: 52, armR: 52 }); return [me(t, { mood: 'sly' })]; }, [[0, 2.1, 8.0], [0, 1.9, 6.0], [0, 1.6, 0], 42], [[0.5, 'badumtss', 0.4]]);

  S.sort((a, b) => a.at - b.at);
  return { shots: S, cues: CUES };
}
