// Rabbits for the Napoleon rabbit-hunt short. Cartoon rabbit facing +z, ~0.5 m tall at s=1.8.
import * as THREE from 'three';
import { mat } from './world.js';
const PAL = [['#F4F1EA', '#F2B7C0'], ['#B98A5E', '#F2D9C0'], ['#8E8E96', '#F4F1EA'], ['#6A4A3A', '#E8D5BC'], ['#E9D7B4', '#F2B7C0'], ['#CDBBA4', '#FFFFFF']];
const ink = () => new THREE.MeshBasicMaterial({ color: '#1F1C33' });
export function rabbit(i = 0, s = 1.8) {
  const [c, inner] = PAL[i % PAL.length], g = new THREE.Group(), p = new THREE.Group(); g.add(p);
  const m = mat({ color: c, roughness: 1 }), mi = mat({ color: inner, roughness: 1 });
  const sp = (r, mm, x, y, z, sx = 1, sy = 1, sz = 1) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 9), mm); o.position.set(x, y, z); o.scale.set(sx, sy, sz); p.add(o); return o; };
  sp(0.15, m, 0, 0.17, 0, 0.9, 0.9, 1.25).castShadow = i % 4 === 0;
  sp(0.1, m, 0, 0.27, 0.17);
  sp(0.055, new THREE.MeshBasicMaterial({ color: '#FFFFFF' }), 0, 0.15, -0.2);
  [-1, 1].forEach((sx) => { const e = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 0.2, 6), m); e.position.set(sx * 0.05, 0.43, 0.15); e.rotation.z = -sx * 0.18; p.add(e);
    const ei = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.02, 0.16, 6), mi); ei.position.set(sx * 0.05, 0.43, 0.165); ei.rotation.z = -sx * 0.18; p.add(ei);
    sp(0.016, ink(), sx * 0.05, 0.3, 0.255); });
  sp(0.014, new THREE.MeshBasicMaterial({ color: '#F2A0B0' }), 0, 0.26, 0.275);
  g.scale.setScalar(s); g.p = p;
  g.hop = (t, off = 0, sp2 = 1, amp = 0.2) => { const k = Math.abs(Math.sin((t * 7 * sp2) + off)); p.position.y = k * amp; p.rotation.x = Math.cos(t * 7 * sp2 + off) * 0.18; };
  g.sit = () => { p.position.y = 0; p.rotation.x = 0; };
  return g;
}
export function carriage(s = 1) {
  const g = new THREE.Group(), wood = mat({ color: '#2B3A67', roughness: 0.8 }), gold = mat({ color: '#C9A13B', roughness: 0.5, metalness: 0.4 }), dk = mat({ color: '#2A2420', roughness: 1 });
  const b = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.0, 2.2), wood); b.position.y = 0.95; b.castShadow = true; g.add(b);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.12, 2.4), gold); roof.position.y = 1.5; g.add(roof);
  const win = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.45, 0.9), new THREE.MeshBasicMaterial({ color: '#BFE0F4' })); win.position.y = 1.1; g.add(win);
  g.wheels = [];
  [[-0.8, -0.7], [0.8, -0.7], [-0.8, 0.7], [0.8, 0.7]].forEach(([x, z]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.1, 18), gold); w.rotation.z = Math.PI / 2; w.position.set(x, 0.42, z); w.castShadow = true; g.add(w);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.14, 8), dk); hub.rotation.z = Math.PI / 2; hub.position.set(x, 0.42, z); g.add(hub); g.wheels.push(w); });
  g.scale.setScalar(s); return g;
}
