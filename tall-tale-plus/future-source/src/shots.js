// MILLIONAIRE STORY: Tall Tale+ story short (Emma voice for girl lines).
import * as THREE from 'three';
import { clamp, lerp, eo, eio, eob } from './core/lib.js';
import { L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import * as WD from './core/world.js';
import * as PW from './core/pigwar.js';
import * as RX from './core/rex.js';
import * as GR from './core/gir.js';
import * as GH from './core/gh.js';
import * as RC from './core/rc.js';
import * as DR from './core/dr.js';
import * as BD2 from './core/bd.js';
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
  const BR = BD2.bedroom(), PH = BD2.phone(), HND = BD2.hand(), VIG = BD2.vig(), TRS = BD2.tears();
  const HW = new THREE.Group(); bx(12, 7, 0.2, mat({ color: '#7A745E', roughness: 0.9 }), 0, 3.5, 0, HW); bx(0.9, 0.5, 0.05, mat({ color: '#C8A030', roughness: 0.3 }), 1.6, 2.6, 0.12, HW); bx(0.6, 1.8, 0.3, mat({ color: '#5A3E22', roughness: 0.8 }), -1.8, 0.9, 0.2, HW); bx(12, 0.2, 5, mat({ color: '#4A4638', roughness: 0.9 }), 0, 0.0, 2.5, HW); sp(0.2, new THREE.MeshStandardMaterial({ color: '#FFF2B0', emissive: new THREE.Color('#FFF2B0'), emissiveIntensity: 2 }), 0, 4.6, 1.4, HW);
  const OBJ = [BR, PH, HND, VIG, TRS, HW]; OBJ.forEach((o) => sc.add(o));
  const mk = (t, c) => WD.signBoard(t, { w: Math.max(1.6, t.length * 0.2), h: 0.55, bg: c[0], fg: c[1] });
  const BD = {}; const bdc = (k, t, bg) => { BD[k] = mk(t, [bg, '#FFFFFF']); sc.add(BD[k]); };
  const B = [['call', 'AT 2 AM: MY OWN NUMBER CALLED', '#2A2A33'], ['ans', 'I ANSWERED', '#2E3A7A'], ['whis', "DON'T OPEN YOUR BEDROOM DOOR", '#B5372E'], ['bro', 'BRO, WHO IS THIS?', '#2E6A4A'], ['knock', 'THEN SOMEONE KNOCKED', '#B5372E'], ['peep', 'I LOOKED THROUGH THE PEEPHOLE', '#2A2A33'], ['me', 'IT WAS ME.', '#B5372E'], ['pol', 'I CALLED THE POLICE', '#2E3A7A'], ['sorry', "I'M SORRY. I COULDN'T SAVE YOU.", '#2A2A33'], ['cry', 'HE STARTED CRYING', '#2E3A7A'], ['fut', "I'M YOUR FUTURE SELF", '#8A3AB5'], ['hand', 'I REACHED FOR THE HANDLE', '#B5372E'], ['ring', 'MY PHONE RANG AGAIN', '#2A2A33'], ['only', "YOU'RE THE ONLY PERSON INSIDE", '#B5372E'], ['turn', 'I TURNED AROUND', '#2A2A33'], ['smile', 'HE WAS SMILING', '#B5372E']];
  B.forEach(([k, t, c]) => bdc(k, t, c));
  const boards = Object.values(BD);
  const you = person(YOU), fut = person(YOU);
  const SP = [you, fut]; SP.forEach((p) => sc.add(p.group));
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
    add({ id, at: st_, note: id, draw: (lt, d, t, blit) => { resetAll(); const k = eio(clamp(lt / d)); const ppl = setup(lt, d, t, k) || []; board(key, true, bp[0], bp[1], bp[2], bp[3] || 0.95, lt, 0.12); shoot(ppl, V(...cm[0]), V(...cm[1]), V(...cm[2]), k, cm[3]); blit(); } });
    sfx.forEach(([dt, n, g]) => cue(st_ + dt, n, { gain: g ?? 0.5 }));
  };
  const idleY = (p, x, y, z, t, i, o = {}) => idle(p, x, y, z, t, i, o);
  const put = (o, x, y, z, ry = 0, rz = 0) => { vis(o, true); o.position.set(x, y, z); o.rotation.set(0, ry, rz); };
  const KC2 = (x, y, z, ty = 1.5, fov = 44) => [[x, y, z], [x, y - 0.1, z - 0.9], [x, ty, 0], fov];
  let RT = 0;
  const NT = (k = 0.9) => { light(k); vis(BR, true); put(BR, 0, 0, 0); BR.children.forEach((c) => { if (c.userData.l) c.material.emissiveIntensity = 0.8 + Math.abs(Math.sin(RT * 4 + c.position.x * 3)) * 1.2; }); BR.light.visible = false; };
  const bed = (p, t, o = {}) => { vis(p, true); p.at(-1.3, 0.98, -1.3).set({ mood: 'tired', armL: [10, 0], armR: [10, 0], legs: 'sit', blink: blink(t, 1), ...o }); };
  const phoneAt = (x, y, z, k, s = 0.8, ry = 0) => { put(PH, x, y, z, ry); PH.scale.setScalar(s); PH.show(k); };
  const peep = (camz = 3.6) => { light(0.35); vis(HW, true); put(HW, 30, 0, -0.5); const cx = 30; return cx; };
  const vigAt = (cx, cy2, camz) => { vis(VIG, true); VIG.position.set(cx, cy2, camz - 1.0); VIG.rotation.set(0, 0, 0); VIG.scale.setScalar(0.45); };
  shot('F01', 0, 3.4, 'call', [0.2, 4.5, 0], (lt, d, t) => { RT = t; NT(); bed(you, t, { mood: 'sleepy' }); phoneAt(0.05 + Math.sin(t * 40) * 0.015, 1.25, -2.4, 'call', 0.7); return [you]; }, KC2(-0.7, 2.2, 6.4, 1.7, 48), [[0.2, 'alarm', 0.25], [1.2, 'alarm', 0.25], [2.2, 'alarm', 0.25]]);
  shot('F02', 3.4, 5.4, 'ans', [0, 4.2, 0], (lt, d, t) => { RT = t; NT(); phoneAt(0.0, 1.9, 0.6, 'call', 1.5, 0); put(PH, 0.2, 1.5, 0.6, 0); PH.scale.setScalar(1.2); PH.show('call'); return []; }, [[0.2, 1.9, 4.8], [0.2, 1.9, 4.0], [0.2, 1.8, 0], 42], [[0.3, 'switch', 0.3], [1.0, 'heartbeat', 0.4]]);
  shot('F03', 5.4, 8.4, 'whis', [0.2, 4.5, 0], (lt, d, t) => { RT = t; NT(0.95); BR.door.rotation.y = Math.sin(t * 30) * 0.01; return []; }, [[1.5, 1.6, 5.8], [1.5, 1.5, 3.6], [1.55, 1.5, 0], 44], [[0.4, 'heartbeat', 0.4], [1.6, 'creak', 0.3]]);
  shot('F04', 8.4, 10.0, 'bro', [0, 4.2, 0], (lt, d, t) => { RT = t; NT(); bed(you, t, { mood: 'laugh', armR: [120, 0], armL: [10, 0] }); return [you]; }, KC2(-0.6, 2.0, 5.2, 1.7, 44), [[0.3, 'cheer', 0.25]]);
  shot('F05', 10.0, 11.7, 'knock', [0.2, 4.5, 0], (lt, d, t) => { RT = t; NT(0.95); BR.door.rotation.y = (Math.sin(lt * 60) * 0.015) * (lt > 0.35 ? 1 : 0); BR.light.visible = true; bed(you, t, { mood: 'shock' }); return [you]; }, KC2(0.2, 2.1, 6.2, 1.6, 48), [[0.35, 'knock', 0.6], [0.75, 'knock', 0.6], [1.15, 'knock', 0.6]]);
  shot('F06', 11.7, 13.1, 'peep', [1.55, 3.7, 0], (lt, d, t) => { RT = t; NT(0.95); BR.light.visible = true; idleY(you, 0.9, 0.4, 0.2, t, 1, { mood: 'worried', armL: [10, 0] }); return [you]; }, KC2(1.0, 1.9, 4.6, 1.5, 44), [[0.2, 'step', 0.3], [0.7, 'tock', 0.3]]);
  shot('F07', 13.1, 14.6, 'me', [30, 3.6, 0], (lt, d, t) => { RT = t; const cx = peep(); put(HW, cx, 0, -0.5); idleY(fut, cx, 0.4, 1.9, t, 2, { mood: 'neutral', armL: [10, 0], armR: [10, 0] }); vigAt(cx, 1.95, 4.2); return [fut]; }, [[30, 1.95, 4.2], [30, 1.95, 4.2], [30, 1.95, 0], 38], [[0.1, 'bruh_clip', 0.4], [0.6, 'heartbeat', 0.4]]);
  shot('F08', 14.6, 16.1, 'pol', [0, 4.4, 0], (lt, d, t) => { RT = t; NT(0.95); idleY(you, -0.6, 0.4, 0.6, t, 1, { mood: 'shock', armL: [150 + Math.sin(t * 14) * 10, 0], armR: [150, 0] }); phoneAt(0.3, 1.4, 1.2, 'dial', 0.9, 0); return [you]; }, KC2(-0.2, 2.0, 5.4, 1.6, 44), [[0.2, 'alarm', 0.25]]);
  shot('F09', 16.1, 17.8, 'sorry', [0, 4.4, 0], (lt, d, t) => { RT = t; NT(); idleY(you, -0.6, 0.4, 0.6, t, 1, { mood: 'worried', armL: [90, 0] }); phoneAt(0.4, 1.5, 1.3, 'msg', 0.9, -0.2); return [you]; }, KC2(-0.1, 2.0, 5.4, 1.6, 44), [[0.2, 'pop', 0.3]]);
  shot('F10', 17.8, 19.1, 'sorry', [0, 4.2, 0], (lt, d, t) => { RT = t; NT(); phoneAt(0.0, 1.9, 0.6, 'msg', 1.6, 0); return []; }, [[0, 1.9, 4.6], [0, 1.9, 3.8], [0, 1.9, 0], 42], [[0.2, 'heartbeat', 0.4]]);
  shot('F11', 19.1, 21.1, 'cry', [30, 3.6, 0], (lt, d, t) => { RT = t; const cx = peep(); idleY(fut, cx, 0.4, 1.9, t, 2, { mood: 'sad', armL: [100, 0], armR: [100, 0], bob: Math.sin(t * 12) * 3 }); vis(TRS, true); TRS.position.set(cx, 1.85, 1.85); TRS.run(t); vigAt(cx, 1.95, 4.2); return [fut]; }, [[30, 1.95, 4.2], [30, 1.95, 4.2], [30, 1.95, 0], 38], [[0.2, 'heartbeat', 0.4]]);
  shot('F12', 21.1, 23.7, 'fut', [30, 3.6, 0], (lt, d, t) => { RT = t; const cx = peep(); idleY(fut, cx, 0.4, 1.7 + lt * 0.1, t, 2, { mood: 'sad', armL: [100, 0], armR: [100, 0], talk: 1 }); vis(TRS, true); TRS.position.set(cx, 1.85, 1.7 + lt * 0.1); TRS.run(t); vigAt(cx, 1.95, 4.2); return [fut]; }, [[30, 1.95, 4.2], [30, 1.95, 4.2], [30, 1.95, 0], 38], [[0.3, 'creak', 0.3]]);
  shot('F13', 23.7, 25.4, 'hand', [1.55, 3.9, 0], (lt, d, t) => { RT = t; NT(0.95); BR.light.visible = true; put(HND, 1.1 + Math.min(1, lt / 1.2) * 0.35, 1.3 + Math.sin(t * 20) * 0.01, -2.85, 0.0); HND.rotation.z = 1.4; return []; }, [[1.2, 1.6, 4.4], [1.35, 1.5, 3.2], [1.4, 1.35, 0], 40], [[0.3, 'heartbeat', 0.45], [1.3, 'creak', 0.3]]);
  shot('F14', 25.4, 27.9, 'ring', [0, 4.4, 0], (lt, d, t) => { RT = t; NT(0.95); idleY(you, 0.2, 0.4, 0.6, t, 1, { mood: 'shock', armL: [10, 0] }); phoneAt(0.7 + Math.sin(t * 40) * 0.015, 1.5, 1.3, 'police', 0.9, -0.2); return [you]; }, KC2(0.3, 2.0, 5.4, 1.6, 44), [[0.2, 'alarm', 0.25], [1.2, 'alarm', 0.25]]);
  shot('F15', 27.9, 31.7, 'only', [0, 4.4, 0], (lt, d, t) => { RT = t; NT(1.0); idleY(you, -0.2, 0.4, 0.8, t, 1, { mood: 'shock', armL: [140, 0], armR: [10, 0] }); return [you]; }, [[-0.2, 2.0, 6.0], [-0.2, 1.9, 4.2], [-0.2, 1.6, 0], 42], [[0.4, 'heartbeat', 0.45], [2.0, 'heartbeat', 0.5]]);
  shot('F16', 31.7, 34.4, 'turn', [0, 4.4, 0], (lt, d, t) => { RT = t; NT(1.0); idleY(you, -0.5, 0.4, 0.8, t, 1, { mood: 'shock', armL: [10, 0] }); idleY(fut, 0.5, 0.4, -1.2, t, 2, { mood: 'neutral', armL: [10, 0], armR: [10, 0] }); return [you, fut]; }, [[0, 2.0, 6.4], [0, 1.9, 5.0], [0, 1.6, 0], 44], [[0.2, 'heartbeat', 0.5]]);
  shot('F17', 34.4, 36.9, 'smile', [0, 4.3, 0], (lt, d, t) => { RT = t; NT(1.0); idleY(fut, 0.0, 0.4, 0.4, t, 2, { mood: 'sly', armL: [10, 0], armR: [10, 0] }); return [fut]; }, [[0, 1.9, 4.8], [0, 1.9, 3.4], [0, 1.9, 0], 40], [[0.3, 'heartbeat', 0.5], [1.4, 'badumtss', 0.4]]);

  S.sort((a, b) => a.at - b.at);
  return { shots: S, cues: CUES };
}
