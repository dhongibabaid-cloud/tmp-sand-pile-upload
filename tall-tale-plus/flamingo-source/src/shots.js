// MILLIONAIRE STORY: Tall Tale+ story short (Emma voice for girl lines).
import * as THREE from 'three';
import { clamp, lerp, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import * as WD from './core/world.js';
import * as FL from './core/fl.js';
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
  const RM = FL.room(), FLM = FL.flamingo({ shades: true }), TK = FL.tank(), BW = FL.bowl(), MK = FL.milk(), BG = [FL.bag(), FL.bag(), FL.bag()], DB = FL.ball(), PT = FL.party(), LB = FL.lawnbird(), CHK = FL.flamingo({});
  const CR = []; const HATS = ['#F2C230', '#5AB8E8', '#E85A7A', '#6AC85A', null, null]; for (let i = 0; i < 18; i++) CR.push(FL.flamingo({ shades: i % 3 === 0, hat: HATS[i % 6] }));
  RM.traverse((m) => { if (m.isMesh) m.castShadow = false; });
  const OBJ = [RM, FLM, TK, BW, MK, ...BG, DB, PT, LB, CHK, ...CR]; OBJ.forEach((o) => sc.add(o));
  const mk = (t, c) => WD.signBoard(t, { w: Math.max(1.6, t.length * 0.2), h: 0.55, bg: c[0], fg: c[1] });
  const BD = {}; const bdc = (k, t, bg) => { BD[k] = mk(t, [bg, '#FFFFFF']); sc.add(BD[k]); };
  [['t1', 'YOUR NEW ROOMMATE IS A FLAMINGO', '#D9506E'], ['t2', 'ONE LEG ALL DAY', '#2A2A33'], ['t3', 'TAKES LESS MUSCLE THAN TWO', '#2E6A4A'], ['t4', 'SLEEPS LIKE THAT TOO', '#2E3A7A'], ['t5', 'PINK = SHRIMP + ALGAE', '#D9506E'], ['t6', 'GROCERY LIST: SHRIMP', '#B5372E'], ['t7', 'HE INVITED HIS FRIENDS', '#8A3AB5'], ['t8', 'A GROUP = A FLAMBOYANCE', '#D9506E'], ['t9', '30 FLAMINGOS IN YOUR LIVING ROOM', '#2A2A33'], ['t10', 'VERY FLAMBOYANT', '#8A3AB5'], ['t11', 'FEEDS YOU MILK FROM HIS THROAT', '#B5372E'], ['t12', 'CROP MILK IS REAL', '#2E6A4A'], ['t13', 'YOU GOT A FLAMBOYANCE', '#D9506E'], ['t14', 'YOUR ROOMMATE IS A FLAMINGO', '#D9506E']].forEach(([k, t, c]) => bdc(k, t, c));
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
    add({ id, at: st_, note: id, draw: (lt, d, t, blit) => { resetAll(); const k = eio(clamp(lt / d)); const ppl = setup(lt, d, t, k) || []; board(key, true, bp[0], bp[1], bp[2], bp[3] || 0.95, lt, id === 'L01' ? -0.5 : 0.12); shoot(ppl, V(...cm[0]), V(...cm[1]), V(...cm[2]), k, cm[3]); blit(); } });
    sfx.forEach(([dt, n, g]) => cue(st_ + dt, n, { gain: g ?? 0.5 }));
  };
  const put = (o, x, y, z, ry = 0, rz = 0) => { vis(o, true); o.position.set(x, y, z); o.rotation.set(0, ry, rz); };
  const KC2 = (x, y, z, ty = 1.5, fov = 44) => [[x, y, z], [x, y - 0.1, z - 0.9], [x, ty, 0], fov];
  const rn = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  let RT = 0;
  const day = () => { light(0); vis(RM, true); put(RM, 0, 0, 0); DB.spin(RT); put(DB, 0.4, 4.0, -1.2); };
  const fm = (f, x, z, t, a = {}, ry = 0, s = 1, y = 0) => { put(f, x, y, z, ry); f.scale.setScalar(s); f.anim(t, { blink: blink(t, x), ...a }); return f; };
  const me = (t, o = {}, x = 1.4, z = 0.4) => { vis(you, true); you.at(x, 0.0, z).set({ mood: 'neutral', armL: [10, 0], armR: [10, 0], blink: blink(t, 1), ...o }); return you; };
  const crowd = (n, t, xs = 0) => { for (let i = 0; i < 18; i++) { if (i >= n) continue; const c = CR[i]; fm(c, -4.6 + (i % 6) * 1.75 + (rn(i) - 0.5) * 0.4 + xs, -2.3 + Math.floor(i / 6) * 1.7 + rn(i + 3) * 0.3, t + i, { two: i % 2 === 0, talk: i % 4 === 0, ph: i }, (rn(i + 9) - 0.5) * 0.7, 0.95 + rn(i + 5) * 0.1); } };
  const zz = (lt, x, y) => ZZ.forEach((b, i) => { vis(b, true); const k = ((lt * 0.5 + i / 3) % 1); b.position.set(x + k * 0.5, y + k * 0.8 - 0.8, 1.2); b.scale.setScalar(Math.max(0.01, (0.35 + i * 0.1) * Math.min(1, k * 6) * (1 - Math.max(0, k - 0.8) * 5))); });
  const BP = [0, 4.1, 0.5, 1.4];

  shot('L01', 0.25, 1.87, 't1', BP, (lt, d, t) => { RT = t; day(); fm(FLM, -0.6, 0, t, { sway: 1 }); put(LB, 3.6, 0, 0.6); return [me(t, { mood: 'shock', armR: [140 + Math.sin(t * 6) * 15, 0] })]; }, KC2(0.4, 2.2, 8.6, 1.9, 46), [[0.2, 'pop', 0.35]]);
  shot('L02', 1.87, 4.2, 't2', BP, (lt, d, t) => { RT = t; day(); fm(FLM, -0.3, 0, t); return []; }, [[-0.3, 1.5, 5.4], [-0.3, 1.4, 4.4], [-0.3, 1.2, 0], 42], [[0.3, 'tock', 0.4]]);
  shot('L03', 4.2, 6.35, 't3', BP, (lt, d, t) => { RT = t; day(); fm(FLM, -1.1, 0, t); return [me(t, { mood: 'worried', legs: 'stand', lean: Math.sin(t * 5) * 14, armL: [60 + Math.sin(t * 7) * 30, 0], armR: [60 - Math.sin(t * 7) * 30, 0] }, 1.2, 0.3)]; }, KC2(0, 2.2, 8.0, 1.8, 44), [[1.4, 'boing', 0.35]]);
  shot('L04', 6.35, 8.55, 't4', BP, (lt, d, t) => { RT = t; day(); fm(FLM, -2.7, 0.2, t, { sleep: true }); zz(lt, -2.5, 3.2); put(BW, -2.2, 0, 0.2); return [me(t, { mood: 'tired', armR: [100, 0] }, -0.9, 0.9)]; }, KC2(-2.3, 2.2, 7.6, 1.8, 44), [[0.2, 'snoring', 0.4]]);
  shot('L05', 8.55, 11.0, 't5', BP, (lt, d, t) => { RT = t; day(); vis(TK, true); put(TK, -2.6, 1.06, -2.7); TK.anim(t); fm(FLM, -1.3, -1.6, t, { lean: 0.8 + Math.sin(t * 2) * 0.1, low: 1 }, -1.3); return []; }, [[-2.2, 2.1, 6.0], [-2.2, 2.0, 5.0], [-2.2, 1.7, 0], 42], [[0.4, 'pop', 0.3]]);
  shot('L06', 11.0, 13.58, 't6', BP, (lt, d, t) => { RT = t; day(); fm(FLM, -1.2, -0.8, t, { talk: 1 }); BG.forEach((b, i) => put(b, 0.2 + i * 0.55, 0, 1.6 - i * 0.15, 0.3 * i)); put(BW, 2.8, 0, 1.2); return [me(t, { mood: 'worried', armR: [80, 0] }, 1.5, 0.2)]; }, KC2(0.2, 2.1, 8.2, 1.7, 44), [[0.3, 'tock', 0.35]]);
  shot('L07', 13.58, 15.8, 't7', BP, (lt, d, t) => { RT = t; day(); fm(FLM, -0.6, -0.2, t, { talk: 1 }, 0.5); const k = Math.min(1, lt / 1.8); [0, 1, 2].forEach((i) => fm(CR[i], 5.2 - k * (3.4 - i * 0.7), 0.6 - i * 0.6, t + i, { two: true }, -1.3, 0.95)); return [me(t, { mood: 'shock', armL: [10, 0] }, -2.6, 0.5)]; }, KC2(0.6, 2.2, 8.6, 1.8, 46), [[0.4, 'whoosh', 0.35]]);
  shot('L08', 15.8, 17.85, 't8', BP, (lt, d, t) => { RT = t; day(); vis(PT, true); put(PT, 0, 0, 0); crowd(6, t); fm(FLM, 0.6, 0.4, t, { talk: 1 }); return []; }, KC2(0, 2.2, 8.4, 1.8, 46), [[0.4, 'cheer', 0.35]]);
  shot('L09', 18.05, 19.9, 't9', BP, (lt, d, t) => { RT = t; day(); crowd(18, t); fm(FLM, 0.2, 1.0, t, { talk: 1 }); return [me(t, { mood: 'shock', legs: 'sit', armL: [60, 0], armR: [60, 0] }, 1.6, -1.1)]; }, KC2(0, 2.3, 8.8, 1.8, 48), [[0.2, 'pop', 0.35]]);
  shot('L10', 19.9, 21.19, 't10', BP, (lt, d, t) => { RT = t; day(); crowd(18, t); fm(FLM, -0.2, 1.4, t, { talk: 1 }); return []; }, [[0, 2.2, 5.8], [0, 2.1, 4.6], [0, 1.9, 0], 44], [[0.3, 'cheer', 0.3]]);
  shot('L11', 21.19, 23.8, 't11', BP, (lt, d, t) => { RT = t; day(); fm(FLM, -0.7, 0.2, t, { lean: 1.3, low: 1, talk: 1 }, 0.35); vis(MK, true); MK.position.set(-0.05, 1.55, 1.25); MK.run(t); return [me(t, { mood: 'shock', armL: [140, 0], armR: [140, 0] }, 1.0, 0.8)]; }, KC2(0.2, 2.1, 6.4, 1.7, 44), [[0.4, 'bruh_clip', 0.4]]);
  shot('L12', 23.8, 26.35, 't12', BP, (lt, d, t) => { RT = t; day(); fm(CHK, 0.6, 1.4, t, { two: true, lean: 0.5 }, 0, 0.4); fm(FLM, -0.4, 0.5, t, { lean: 1.0, low: 1 }, 0.2); vis(MK, true); MK.position.set(0.05, 1.5, 1.3); MK.run(t); return []; }, [[0.1, 2.0, 5.2], [0.1, 1.9, 4.4], [0.1, 1.7, 0], 40], [[0.3, 'pop', 0.3]]);
  shot('L13', 26.35, 28.6, 't13', BP, (lt, d, t) => { RT = t; day(); crowd(18, t); fm(FLM, 0.0, 1.0, t, { talk: 1 }); return [me(t, { mood: 'tired', legs: 'sit', armL: [10, 0] }, -0.4, -1.5)]; }, KC2(0, 2.3, 8.8, 1.8, 48), [[0.2, 'trombone', 0.4]]);
  shot('L14', 28.6, 30.4, 't14', BP, (lt, d, t) => { RT = t; day(); fm(FLM, 0.0, 0.8, t, { talk: 1 }); return []; }, [[0, 2.0, 6.2], [0, 1.9, 4.8], [0, 1.9, 0], 42], [[0.5, 'badumtss', 0.4]]);

  S.sort((a, b) => a.at - b.at);
  return { shots: S, cues: CUES };
}
