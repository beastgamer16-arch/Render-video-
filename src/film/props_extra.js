// Custom 3D props & 2D overlays for "Five Seconds" (detailed geometry + exact contact helpers)
import * as THREE from 'three';
import {K, TINT} from '../engine/kit.js';
const {M, box, rbox, mesh, group} = K;
const C = (r1, r2, h, mat, x = 0, y = 0, z = 0, n = 20) => mesh(new THREE.CylinderGeometry(r1, r2, h, n), mat, x, y, z);
const S = (r, mat, x = 0, y = 0, z = 0) => mesh(new THREE.SphereGeometry(r, 18, 12), mat, x, y, z);

// Exact X placement for wedge3D (rotation.y = 0, tip facing -x) so its sloped ramp kisses a circle
// of radius wheelR centered at (wheelX, wheelR) with zero overlap.
const WEDGE_TIP_LOCAL = -0.22; // matches shape moveTo
const WEDGE_LEN = 0.46;        // 0.24 - (-0.22)
const WEDGE_H = 0.22;
const WEDGE_BEVEL = 0.014;
export const wedgeXForWheel = (wheelX, wheelR, scale = 1.0, gap = 0.012) => {
  const m = WEDGE_H / WEDGE_LEN;
  const xTip = wheelX + wheelR * (Math.sqrt(1 + m * m) - 1) / m + gap;
  return xTip + (Math.abs(WEDGE_TIP_LOCAL) + WEDGE_BEVEL) * scale;
};

// Tall village Noon Bell Tower with swinging golden bell and clock hands
export function bellTower(swing = 0, h = 12, m = 0) {
  const g = new THREE.Group();
  const stone = M('#f0e5d1', {roughness: .88}), trim = M('#d8ccb6', {roughness: .85});
  const roof = M('#c83e2b', {roughness: .65}), wood = M('#6e472b', {roughness: .8});
  g.add(rbox(3.4, 7.6, 3.4, .08, stone, 0, 3.8, 0));
  g.add(rbox(3.7, .35, 3.7, .05, trim, 0, .18, 0));
  g.add(rbox(3.65, .28, 3.65, .04, trim, 0, 4.4, 0));
  g.add(rbox(3.7, .3, 3.7, .04, trim, 0, 7.6, 0));
  g.add(rbox(1.15, 2.0, .18, .05, wood, 0, 1.0, 1.72));
  g.add(rbox(1.38, .18, .26, .03, trim, 0, 2.05, 1.74));
  // Clock face on front (+z)
  const cf = C(.95, .95, .14, M('#5f3c24'), 0, 6.0, 1.72, 32).rotateX(Math.PI / 2);
  const face = C(.82, .82, .16, M('#fffaf0'), 0, 6.0, 1.73, 32).rotateX(Math.PI / 2);
  g.add(cf, face);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    const tk = box(i % 3 ? .04 : .08, .16, .04, M('#2c0c72'), Math.sin(a) * .66, 6.0 + Math.cos(a) * .66, 1.83);
    tk.rotation.z = -a;
    g.add(tk);
  }
  const hr = group(box(.09, .44, .04, M('#2c0c72'), 0, .18, 0));
  hr.position.set(0, 6.0, 1.85); hr.rotation.z = -(h % 12 + m / 60) * Math.PI / 6;
  const mn = group(box(.06, .62, .04, M('#c83e2b'), 0, .27, 0));
  mn.position.set(0, 6.0, 1.87); mn.rotation.z = -m * Math.PI / 30;
  g.add(hr, mn, S(.07, M('#2c0c72'), 0, 6.0, 1.89));
  for (const sx of [-1.25, 1.25]) for (const sz of [-1.25, 1.25]) {
    g.add(rbox(.46, 2.7, .46, .04, stone, sx, 9.05, sz));
  }
  g.add(box(2.9, .22, .24, wood, 0, 10.15, 0));
  const pivot = new THREE.Group();
  pivot.position.set(0, 10.1, 0);
  const gold = M('#f4bd33', {roughness: .28, metalness: .45});
  const bellBody = C(.34, .78, 1.25, gold, 0, -.7, 0, 26);
  const bellRim = mesh(new THREE.TorusGeometry(.76, .1, 10, 28).rotateX(Math.PI / 2), gold, 0, -1.32, 0);
  const clapper = S(.16, M('#5f3c24'), 0, -1.42, 0);
  pivot.add(bellBody, bellRim, clapper);
  pivot.rotation.z = swing;
  g.add(pivot);
  g.add(rbox(3.85, .32, 3.85, .05, trim, 0, 10.52, 0));
  const spire = mesh(new THREE.ConeGeometry(2.65, 3.4, 4), roof, 0, 12.35, 0);
  spire.rotation.y = Math.PI / 4;
  g.add(spire, S(.22, gold, 0, 14.1, 0));
  return g;
}

// Brakk's chunky bicycle (runs along +x by default) with fenders, crankset, headlight
export function bicycle(spin = 0) {
  const g = new THREE.Group();
  const tire = M('#262432', {roughness: .72}), rim = M('#d8dde8', {roughness: .3, metalness: .55});
  const frame = M('#1f78c8', {roughness: .35}), seat = M('#5a3220', {roughness: .7});
  const fender = M('#175b98', {roughness: .35});
  const mkWheel = x => {
    const w = new THREE.Group();
    w.position.set(x, .435, 0);
    w.add(mesh(new THREE.TorusGeometry(.38, .055, 10, 32), tire, 0, 0, 0));
    w.add(mesh(new THREE.TorusGeometry(.31, .022, 8, 28), rim, 0, 0, 0));
    for (let i = 0; i < 8; i++) {
      const sp = box(.014, .62, .014, rim, 0, 0, 0);
      sp.rotation.z = i * Math.PI / 8;
      w.add(sp);
    }
    w.add(C(.065, .065, .1, rim, 0, 0, 0, 14).rotateX(Math.PI / 2));
    w.rotation.z = -spin;
    return w;
  };
  g.add(mkWheel(-.68), mkWheel(.68));
  // Curved mudguards/fenders
  for (const fx of [-.68, .68]) {
    const fg = mesh(new THREE.TorusGeometry(.445, .028, 8, 18, Math.PI * .78), fender, fx, .435, 0);
    fg.rotation.z = Math.PI * .11;
    g.add(fg);
  }
  const tube = (x1, y1, x2, y2, r = .034) => {
    const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy);
    const m = C(r, r, l, frame, (x1 + x2) / 2, (y1 + y2) / 2, 0, 10);
    m.rotation.z = -Math.atan2(dx, dy);
    return m;
  };
  g.add(
    tube(-.68, .435, -.12, .435),
    tube(-.68, .435, -.26, .96),
    tube(-.12, .435, -.26, .96),
    tube(-.26, .96, .44, .99),
    tube(-.12, .435, .44, .99),
    tube(.68, .435, .44, 1.18)
  );
  // Crankset & pedal
  g.add(C(.11, .11, .035, rim, -.12, .435, .06, 18).rotateX(Math.PI / 2));
  g.add(rbox(.04, .18, .025, .008, rim, -.12, .36, .085));
  g.add(rbox(.11, .03, .08, .008, tire, -.12, .28, .12));
  // Handlebars, grips & headlight
  g.add(C(.026, .026, .66, rim, .44, 1.2, 0, 10).rotateX(Math.PI / 2));
  for (const sz of [-.32, .32]) g.add(C(.034, .034, .14, M('#e0483a'), .44, 1.2, sz, 10).rotateX(Math.PI / 2));
  g.add(C(.055, .048, .09, M('#f4bd33', {roughness: .3}), .58, 1.1, 0, 14).rotateZ(Math.PI / 2));
  g.add(C(.044, .044, .02, M('#fff8cf', {emissive: '#ffe79e', emissiveIntensity: .6}), .625, 1.1, 0, 14).rotateZ(Math.PI / 2));
  g.add(rbox(.28, .08, .18, .03, seat, -.3, 1.05, 0));
  g.add(rbox(.32, .22, .34, .02, M('#d9a05b'), .66, 1.06, 0));
  return g;
}

// Detailed wooden wheel wedge (doorstop triangle) with wood grain bands, rubber grip ridges & rivets
export function wedge3D(scale = 1) {
  const g = new THREE.Group();
  const s = new THREE.Shape();
  s.moveTo(WEDGE_TIP_LOCAL, 0); s.lineTo(.24, 0); s.lineTo(.24, WEDGE_H); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, {depth: .26, bevelEnabled: true, bevelSize: WEDGE_BEVEL, bevelThickness: WEDGE_BEVEL, bevelSegments: 2});
  geo.translate(0, 0, -.13);
  const woodMain = M('#f0b62e', {roughness: .58});
  const woodDark = M('#c6861b', {roughness: .72});
  const rubber = M('#2d2734', {roughness: .85});
  const brass = M('#ffe184', {roughness: .28, metalness: .6});
  g.add(mesh(geo, woodMain, 0, 0, 0));
  // Thin wood-grain accent strips along both side faces
  for (const sz of [-.145, .145]) {
    const gr1 = box(.34, .016, .008, woodDark, .06, .048, sz); gr1.rotation.z = .04;
    const gr2 = box(.22, .014, .008, woodDark, .12, .105, sz); gr2.rotation.z = .06;
    g.add(gr1, gr2);
    // Brass corner rivets
    g.add(S(.014, brass, .20, .038, sz));
    g.add(S(.014, brass, .20, .17, sz));
  }
  // Dark rubber base strip so it grips the asphalt
  g.add(box(.47, .018, .27, rubber, .01, .009, 0));
  // Raised rubber grip ridges on the sloped ramp face
  const slopeAngle = Math.atan2(WEDGE_H, WEDGE_LEN);
  for (const u of [.22, .45, .68, .86]) {
    const rx = WEDGE_TIP_LOCAL + u * WEDGE_LEN;
    const ry = u * WEDGE_H + .016;
    const bar = box(.026, .014, .24, rubber, rx, ry, 0);
    bar.rotation.z = slopeAngle;
    g.add(bar);
  }
  g.scale.setScalar(scale);
  return g;
}

// Folded striped bakery cloth
export function cloth3D(scale = 1, flat = false) {
  const g = new THREE.Group();
  const cream = M('#fff4dc', {roughness: .95}), red = M('#d94635', {roughness: .95});
  const h = flat ? .045 : .09;
  g.add(rbox(.48, h, .36, .02, cream, 0, h / 2, 0));
  g.add(rbox(.49, h + .006, .07, .01, red, 0, h / 2, -.09));
  g.add(rbox(.49, h + .006, .07, .01, red, 0, h / 2, .09));
  g.scale.setScalar(scale);
  return g;
}

// Thick hemp rope segment or loop
export function ropeSegment(x1, y1, z1, x2, y2, z2, r = .028) {
  const p1 = new THREE.Vector3(x1, y1, z1), p2 = new THREE.Vector3(x2, y2, z2);
  const dir = p2.clone().sub(p1), l = dir.length();
  const m = mesh(new THREE.CylinderGeometry(r, r, l, 10), M('#c99a5b', {roughness: .9}), 0, 0, 0);
  m.position.copy(p1).addScaledVector(dir, .5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return m;
}

export function ropeKnot3D(scale = 1) {
  const g = new THREE.Group();
  const mat = M('#c99a5b', {roughness: .9});
  g.add(mesh(new THREE.TorusGeometry(.11, .028, 8, 20), mat, -.08, 0, 0));
  g.add(mesh(new THREE.TorusGeometry(.11, .028, 8, 20), mat, .08, 0, .02));
  g.add(S(.052, M('#b88446'), 0, 0, .01));
  g.scale.setScalar(scale);
  return g;
}

// Baking tray loaded with 4 golden buns/loaves
export function bakingTray(tip = 0) {
  const g = new THREE.Group();
  const metal = M('#c6cdd6', {roughness: .3, metalness: .55}), crust = M('#d98834', {roughness: .65});
  g.add(rbox(1.1, .045, .64, .01, metal, 0, .02, 0));
  for (const sx of [-.53, .53]) g.add(box(.04, .08, .64, metal, sx, .06, 0));
  for (const sz of [-.3, .3]) g.add(box(1.1, .08, .04, metal, 0, .06, sz));
  for (let i = 0; i < 4; i++) {
    const bun = S(.11, crust, -.34 + i * .22, .12, (i % 2 ? .06 : -.06));
    bun.scale.set(1.25, .75, .95);
    g.add(bun);
  }
  g.rotation.z = tip;
  return g;
}

// Detailed wooden cake cart: spoked wheels with tread lugs, axles, brackets, trim, scalloped 3-tier birthday cake
export function cakeCart(spin = 0) {
  const g = new THREE.Group();
  const wood = M('#c18448', {roughness: .76}), dark = M('#6b4122', {roughness: .85});
  const iron = M('#3f4454', {roughness: .45, metalness: .45});
  const tire = M('#282330', {roughness: .78}), hub = M('#f0be3c', {roughness: .32, metalness: .4});
  // Undercarriage axle beams
  for (const sx of [-.75, .75]) {
    g.add(C(.035, .035, 1.18, iron, sx, .28, 0, 12).rotateX(Math.PI / 2));
    g.add(box(.12, .26, .08, iron, sx, .44, -.44));
    g.add(box(.12, .26, .08, iron, sx, .44, .44));
  }
  // Detailed 4 spoked wheels (radius = 0.28)
  for (const sx of [-.75, .75]) for (const sz of [-.52, .52]) {
    const w = new THREE.Group();
    w.position.set(sx, .28, sz);
    // Outer rubber tread + recessed wooden felloe rim
    w.add(mesh(new THREE.TorusGeometry(.242, .038, 12, 32), tire, 0, 0, 0));
    w.add(C(.225, .225, .068, dark, 0, 0, 0, 26).rotateX(Math.PI / 2));
    w.add(C(.188, .188, .074, wood, 0, 0, 0, 24).rotateX(Math.PI / 2));
    // 8 radial spokes + brass hub cap
    for (let i = 0; i < 4; i++) {
      const sp = box(.032, .42, .046, dark, 0, 0, 0);
      sp.rotation.z = i * Math.PI / 4;
      w.add(sp);
    }
    w.add(C(.08, .08, .105, hub, 0, 0, 0, 18).rotateX(Math.PI / 2));
    w.add(S(.036, iron, 0, 0, sz > 0 ? .058 : -.058));
    // Small tire tread lugs for clear motion readability
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      const lug = box(.026, .022, .068, tire, Math.cos(a) * .276, Math.sin(a) * .276, 0);
      lug.rotation.z = a + Math.PI / 2;
      w.add(lug);
    }
    w.rotation.z = -spin;
    g.add(w);
  }
  // Cart bed, slatted wood side rails, iron corner brackets & decorative trim
  g.add(rbox(2.04, .11, 1.04, .02, wood, 0, .58, 0));
  g.add(rbox(1.94, .3, .06, .01, dark, 0, .78, -.47));
  g.add(rbox(1.94, .3, .06, .01, dark, 0, .78, .47));
  g.add(rbox(.06, .3, .98, .01, dark, -.96, .78, 0));
  g.add(rbox(.06, .3, .98, .01, dark, .96, .78, 0));
  // Red/cream decorative side fascia stripe
  for (const sz of [-.51, .51]) {
    g.add(box(1.9, .055, .018, M('#d94635'), 0, .78, sz));
    g.add(box(1.9, .035, .016, M('#fff4dc'), 0, .71, sz));
  }
  // Corner iron brackets
  for (const sx of [-.96, .96]) for (const sz of [-.47, .47]) {
    g.add(box(.09, .33, .09, iron, sx, .78, sz));
  }
  // Push handle on -x side
  for (const sz of [-.42, .42]) g.add(box(.45, .05, .05, dark, -1.16, .95, sz));
  g.add(C(.038, .038, .9, iron, -1.36, .95, 0, 12).rotateX(Math.PI / 2));
  // 3-tier birthday cake with frosting drips & cherries!
  const cream = M('#fff4e6', {roughness: .65}), pink = M('#ff8ca8', {roughness: .52}), gold = M('#ffd24a', {roughness: .4});
  const cherry = M('#d82a38', {roughness: .28});
  g.add(C(.52, .52, .04, M('#e6ecf2', {roughness: .3, metalness: .3}), .1, .655, 0, 28)); // silver cake board
  g.add(C(.46, .48, .36, cream, .1, .84, 0, 28));
  g.add(C(.48, .48, .07, pink, .1, 1.0, 0, 28));
  for (let i = 0; i < 10; i++) {
    const a = i * 6.283 / 10;
    g.add(S(.048, pink, .1 + Math.cos(a) * .46, .945, Math.sin(a) * .46));
  }
  g.add(C(.34, .36, .32, pink, .1, 1.18, 0, 26));
  g.add(C(.36, .36, .06, cream, .1, 1.32, 0, 26));
  for (let i = 0; i < 8; i++) {
    const a = i * 6.283 / 8;
    g.add(S(.035, cherry, .1 + Math.cos(a) * .31, 1.36, Math.sin(a) * .31));
  }
  g.add(C(.22, .24, .26, cream, .1, 1.47, 0, 24));
  // 5 birthday candles with bright flames
  for (let i = 0; i < 5; i++) {
    const a = i * 6.283 / 5, cx = .1 + Math.cos(a) * .12, cz = Math.sin(a) * .12;
    g.add(C(.022, .022, .18, i % 2 ? M('#2fb6a8') : gold, cx, 1.69, cz, 8));
    g.add(S(.034, M('#fff2a6', {emissive: '#ffb82e', emissiveIntensity: 1.5}), cx, 1.81, cz));
  }
  return g;
}

// Crisp golden concentric bell-ring ripple overlay (drawn in 2D canvas)
export const bellRipple = (u, px = .5, py = .36, col = '#ffcf48') => (x, W, H) => {
  if (u < 0 || u > 1) return;
  const maxR = Math.min(W, H) * .42;
  x.save();
  for (let i = 0; i < 3; i++) {
    const k = Math.max(0, Math.min(1, u * 1.35 - i * .22));
    if (k <= 0 || k >= 1) continue;
    const r = maxR * (.14 + k * .86);
    x.globalAlpha = (1 - k) * .9;
    x.lineWidth = Math.max(3, (1 - k) * 16);
    x.strokeStyle = i === 0 ? '#fff6cf' : col;
    x.beginPath();
    x.arc(px * W, py * H, r, 0, Math.PI * 2);
    x.stroke();
  }
  x.restore();
};

// Big floating countdown number in upper center (clean, safely below 9:16 top 12%)
export const bigCount = (num, u = 1) => (x, W, H) => {
  if (u <= 0 || u >= 1.2) return;
  const s = 1 + .18 * Math.sin(Math.min(1, u * 4) * Math.PI);
  x.save();
  x.translate(W * .5, H * .24);
  x.scale(s, s);
  x.globalAlpha = Math.min(1, u * 6);
  x.font = `900 ${Math.round(Math.min(W, H) * .12)}px Arial, sans-serif`;
  x.textAlign = 'center'; x.textBaseline = 'middle';
  x.lineWidth = Math.round(Math.min(W, H) * .018);
  x.lineJoin = 'round'; x.strokeStyle = '#2c0c72';
  x.strokeText(String(num), 0, 0);
  x.fillStyle = '#ffd34d';
  x.fillText(String(num), 0, 0);
  x.restore();
};

export const FREEZE_TINT = '#eef1ff';
export {TINT};
