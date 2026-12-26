// Custom 3D props & 2D diagram/atmosphere inserts for "Giant Footprints" (16:9)
import * as THREE from 'three';
import {K, bigHand} from '../engine/kit.js';
import * as T from '../engine/textures.js';
const {M, TM, box, rbox, mesh, group} = K;
const C = (r1, r2, h, mat, x = 0, y = 0, z = 0, n = 20) => mesh(new THREE.CylinderGeometry(r1, r2, h, n), mat, x, y, z);
const S = (r, mat, x = 0, y = 0, z = 0) => mesh(new THREE.SphereGeometry(r, 20, 14), mat, x, y, z);
const INK = '#2c0c72';

// Helper: ring of irregular 3D mud clods & pebbles pushed outward around a print
function addClods(g, n, rx, rz, seed = 1, y0 = .02, clodS = 1.0) {
  const r = T.rng(seed);
  const soilMat = TM(T.soil(24, 42, 30), 1, 1);
  const darkMat = M('#3f2918', {roughness: .88});
  const pebMat = M('#8f8474', {roughness: .72});
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2 + (r() - .5) * .35;
    const rad = .98 + r() * .26;
    const sx = Math.cos(a) * rx * rad, sz = Math.sin(a) * rz * rad;
    const sr = (.035 + r() * .055) * clodS;
    const c = S(sr, i % 4 === 0 ? pebMat : (i % 2 ? soilMat : darkMat), sx, y0 + sr * .35, sz);
    c.scale.set(1.15 + r() * .4, .48 + r() * .28, .9 + r() * .4);
    c.rotation.y = r() * 3;
    g.add(c);
  }
}

// Detailed wet mud puddle with outer damp soil skirt, sculpted rim, clods, pebbles, and glistening cloudy water
export function mudPuddle(rx = .55, rz = .36, cloudy = true) {
  const g = new THREE.Group();
  const skirtMat = TM(T.soil(24, 42, 32), 2, 2);
  const rimMat = TM(T.mud(24, 38, 23), 2, 2);
  const poolMat = M(cloudy ? '#7a634b' : '#432d1c', {roughness: .11, metalness: .14});
  // Outer damp earth skirt blending into the yard
  const skirt = C(1, 1, .012, skirtMat, 0, .006, 0, 28);
  skirt.scale.set(rx * 1.28, 1, rz * 1.28);
  // Sculpted wet mud lip
  const rim = mesh(new THREE.TorusGeometry(1, .125, 10, 32).rotateX(Math.PI / 2), rimMat, 0, .024, 0);
  rim.scale.set(rx, .55, rz);
  // Glossy cloudy inner puddle
  const pool = C(1, 1, .026, poolMat, 0, .016, 0, 28);
  pool.scale.set(rx * .94, 1, rz * .94);
  // Soft inner silt highlight crescent
  const sheen = C(1, 1, .006, M('#c8d4dc', {transparent: true, opacity: .24, roughness: .05}), -rx * .16, .031, -rz * .14, 20);
  sheen.scale.set(rx * .42, 1, rz * .26);
  g.add(skirt, rim, pool, sheen);
  addClods(g, 11, rx, rz, 7, .015, .85);
  return g;
}

// Detailed colossal giant mud footprint crater: damp soil apron, sculpted ridges, displaced clods, glistening puddle & scuff groove
export function footprintCrater(scale = 1.0, {cloudy = true, groove = true} = {}) {
  const g = new THREE.Group();
  const skirtMat = TM(T.soil(24, 44, 31), 2.5, 2.5);
  const rimMat = TM(T.mud(24, 40, 22), 2.2, 2.2);
  const pitMat = TM(T.mud(24, 36, 17), 2, 2);
  const waterMat = M(cloudy ? '#7a6955' : '#4a3626', {roughness: .09, metalness: .16});
  const grassMat = M('#5f8e42', {roughness: .9});

  // Wide splashed damp soil apron blending naturally into gravel/grass
  const apron = C(1.22, 1.32, .016, skirtMat, 0, .008, -.1, 32);
  apron.scale.set(1.06, 1, 1.48);
  g.add(apron);

  // Main sole crater pit & thick sculpted mud lip
  const soleRim = mesh(new THREE.TorusGeometry(.9, .16, 12, 34).rotateX(Math.PI / 2), rimMat, 0, .055, .15);
  soleRim.scale.set(.83, .78, 1.33);
  const solePit = C(.85, .74, .042, pitMat, 0, .024, .15, 32);
  solePit.scale.set(.78, 1, 1.28);
  const sheen = C(.72, .72, .018, waterMat, 0, .048, .18, 30);
  sheen.scale.set(.74, 1, 1.15);
  // Subtle sky reflection streak on wet mud puddle
  const reflect = C(.34, .34, .005, M('#d6e2ec', {transparent: true, opacity: .22, roughness: .05}), -.18, .059, -.1, 20);
  reflect.scale.set(.78, 1, 1.25);
  g.add(soleRim, solePit, sheen, reflect);

  // Chunky mud clods & displaced pebbles pushed outward along the sole rim
  addClods(g, 18, .78, 1.22, 13, .035, 1.25);

  // 4 huge sculpted toe craters at the front (-z) with raised mud knuckles
  const toes = [[-.55, -1.08, .26], [-.2, -1.26, .28], [.19, -1.24, .26], [.53, -1.02, .22]];
  toes.forEach(([tx, tz, tr], i) => {
    const trm = mesh(new THREE.TorusGeometry(tr, .08, 10, 22).rotateX(Math.PI / 2), rimMat, tx, .048, tz);
    trm.scale.set(1, .7, 1.15);
    const tpt = C(tr * .88, tr * .78, .036, waterMat, tx, .026, tz, 20);
    g.add(trm, tpt);
    // Small mud knuckle displaced ahead of each toe
    const kn = S(.065, rimMat, tx, .042, tz - tr * 1.18);
    kn.scale.set(1.5, .5, .9);
    g.add(kn);
    // Tiny crushed grass tuft sticking out beside outer toes
    if (i === 0 || i === 3) {
      for (const b of [-.04, 0, .04]) {
        const bl = box(.022, .12, .012, grassMat, tx + (i ? .26 : -.26) + b, .06, tz);
        bl.rotation.z = (i ? -.5 : .5) + b * 4;
        g.add(bl);
      }
    }
  });

  if (groove) {
    // Deep inner arch scuff groove + heel compression ridge showing carried weight
    g.add(rbox(.18, .045, .66, .025, M('#28170c', {roughness: .92}), -.38, .052, .18));
    g.add(rbox(.36, .032, .09, .015, rimMat, 0, .052, .72));
  }
  g.scale.setScalar(scale);
  return g;
}

// Towering friendly Stone Giant (mossy boulder silhouette, glowing lantern eyes, cupped palm)
export function stoneGiant({headPitch = .08, armRaise = 0, footStep = 0, eyeGlow = 1.0, bend = 0} = {}) {
  const g = new THREE.Group();
  const rock = M('#7c7a76', {roughness: .94}), dark = M('#595754', {roughness: .96});
  const moss = M('#5b8d47', {roughness: .9}), mossHi = M('#78ab56', {roughness: .88});
  const eyeMat = M('#ffdf8a', {emissive: '#ffb83c', emissiveIntensity: 1.5 * eyeGlow});

  // Massive boulder legs (left planted, right lifts with footStep)
  const lLeg = group(
    rbox(.95, .62, 1.35, .18, dark, 0, .31, .2),
    rbox(.82, 1.45, .86, .22, rock, 0, 1.18, 0),
    S(.38, moss, -.15, 1.75, .1)
  );
  lLeg.position.set(-.82, 0, 0);
  const rLeg = group(
    rbox(.95, .62, 1.35, .18, dark, 0, .31, .2),
    rbox(.82, 1.45, .86, .22, rock, 0, 1.18, 0),
    S(.38, moss, .15, 1.75, .1)
  );
  rLeg.position.set(.82, footStep * .55, footStep * .42);
  rLeg.rotation.x = -footStep * .2;
  g.add(lLeg, rLeg);

  // Upper body group (can bend/kneel forward gently)
  const upper = new THREE.Group();
  upper.position.set(0, 1.85, 0);
  upper.rotation.x = bend;
  // Barrel-chest stone torso + moss mantle
  upper.add(rbox(2.75, 2.35, 1.85, .52, rock, 0, 1.1, 0));
  upper.add(rbox(2.82, .65, 1.9, .28, moss, 0, 2.02, -.05));
  for (const [mx, my, mz, mr] of [[-1.1, 2.25, .15, .56], [1.05, 2.22, .1, .52], [-.3, 2.38, -.35, .5], [.4, 2.32, -.2, .46]]) {
    upper.add(S(mr, mossHi, mx, my, mz));
  }
  // Head boulder with warm glowing lantern eyes
  const head = new THREE.Group();
  head.position.set(0, 2.75, .15);
  head.rotation.x = headPitch;
  head.add(rbox(1.58, 1.28, 1.36, .42, rock, 0, .36, 0));
  head.add(rbox(1.62, .38, 1.32, .2, moss, 0, .92, -.08));
  head.add(S(.14, eyeMat, -.36, .42, .65));
  head.add(S(.14, eyeMat, .36, .42, .65));
  // Subtle brow stones for gentle expression
  const browL = box(.34, .09, .14, dark, -.36, .62, .64); browL.rotation.z = .12;
  const browR = box(.34, .09, .14, dark, .36, .62, .64); browR.rotation.z = -.12;
  head.add(browL, browR);
  upper.add(head);

  // Arms
  const lArm = group(
    rbox(.72, 1.85, .72, .25, rock, 0, -.75, 0),
    S(.42, dark, 0, -1.78, .12)
  );
  lArm.position.set(-1.68, 1.85, .1);
  lArm.rotation.x = -.15 - armRaise * .7;
  lArm.rotation.z = .08;
  const rArm = group(
    rbox(.72, 1.85, .72, .25, rock, 0, -.75, 0),
    rbox(.82, .28, .88, .12, mossHi, 0, -1.78, .28) // flat cupped mossy palm
  );
  rArm.position.set(1.68, 1.85, .1);
  rArm.rotation.x = -.1 - armRaise * .95;
  rArm.rotation.z = -.08;
  upper.add(lArm, rArm);
  g.add(upper);
  return g;
}

// Tiny injured baby stone creature (fits in the giant's palm)
export function babyGiant(tremble = 0) {
  const g = new THREE.Group();
  const rock = M('#92908c', {roughness: .9}), moss = M('#6fa850', {roughness: .88});
  const eye = M('#7fdcff', {emissive: '#38b8ff', emissiveIntensity: 1.5});
  g.add(S(.32, rock, 0, .38, 0));
  g.add(S(.24, moss, 0, .63, -.03));
  g.add(S(.055, eye, -.11, .43, .29));
  g.add(S(.055, eye, .11, .43, .29));
  g.add(rbox(.16, .22, .16, .06, rock, -.14, .11, 0));
  g.add(rbox(.16, .22, .16, .06, M('#c87e62'), .14, .11, .02)); // scraped knee!
  g.position.x = Math.sin(tremble * 32) * .015;
  return g;
}

// Wooden measuring stick with carved dark notches near handle
export function notchedStick(notches = 5, scale = 1.0) {
  const g = new THREE.Group();
  const wood = M('#b87c42', {roughness: .76}), notch = M('#3a2212', {roughness: .9});
  g.add(C(.032, .025, 1.25, wood, 0, .62, 0, 12));
  for (let i = 0; i < notches; i++) {
    g.add(C(.035, .035, .022, notch, 0, .86 + i * .065, 0, 12));
  }
  g.scale.setScalar(scale);
  return g;
}

// Heavy gleaming brass pocket watch
export function pocketWatch3D(scale = 1.0) {
  const g = new THREE.Group();
  const brass = M('#e9b63c', {roughness: .26, metalness: .55});
  const face = M('#fff8e6', {roughness: .5});
  g.add(C(.16, .16, .06, brass, 0, 0, 0, 24).rotateX(Math.PI / 2));
  g.add(C(.13, .13, .066, face, 0, 0, .005, 24).rotateX(Math.PI / 2));
  g.add(box(.015, .09, .01, M(INK), 0, .035, .042));
  g.add(mesh(new THREE.TorusGeometry(.05, .012, 8, 16), brass, 0, .2, 0));
  g.scale.setScalar(scale);
  return g;
}

// Cream flour sack
export function flourSack(scale = 1.0) {
  const g = new THREE.Group();
  const bag = S(.32, M('#efe0bf', {roughness: .96}), 0, .32, 0);
  bag.scale.set(1.0, 1.2, .85);
  g.add(bag, C(.14, .1, .14, M('#efe0bf'), 0, .74, 0, 16), C(.1, .1, .035, M('#b8803f'), 0, .68, 0, 16));
  g.scale.setScalar(scale);
  return g;
}

// Slatted wooden apple crate
export function appleCrate(scale = 1.0) {
  const g = new THREE.Group();
  const wood = M('#b87c42', {roughness: .82});
  g.add(rbox(.72, .44, .54, .02, wood, 0, .22, 0));
  for (let i = 0; i < 6; i++) {
    g.add(S(.095, M(i % 3 === 0 ? '#5fa84a' : '#d83a2e', {roughness: .45}), -.22 + (i % 3) * .22, .46, i < 3 ? -.12 : .12));
  }
  g.scale.setScalar(scale);
  return g;
}

// Golden straw hay bale
export function hayBale(scale = 1.0) {
  const g = new THREE.Group();
  g.add(rbox(1.15, .72, .78, .08, M('#e6b64c', {roughness: .95}), 0, .36, 0));
  for (const sx of [-.28, .28]) g.add(box(.04, .74, .8, M('#9a6c28'), sx, .36, 0));
  g.scale.setScalar(scale);
  return g;
}

// Brakk's blue bicycle (reused & polished)
export function blueBike(spin = 0) {
  const g = new THREE.Group();
  const tire = M('#262432', {roughness: .72}), rim = M('#d8dde8', {roughness: .3, metalness: .55});
  const frame = M('#1f78c8', {roughness: .35}), seat = M('#5a3220', {roughness: .7});
  const mkWheel = x => {
    const w = new THREE.Group(); w.position.set(x, .42, 0);
    w.add(mesh(new THREE.TorusGeometry(.37, .052, 10, 28), tire, 0, 0, 0));
    w.add(mesh(new THREE.TorusGeometry(.3, .02, 8, 22), rim, 0, 0, 0));
    for (let i = 0; i < 6; i++) { const sp = box(.014, .6, .014, rim); sp.rotation.z = i * Math.PI / 6; w.add(sp); }
    w.rotation.z = -spin; return w;
  };
  g.add(mkWheel(-.66), mkWheel(.66));
  const tube = (x1, y1, x2, y2) => {
    const dx = x2 - x1, dy = y2 - y1, m = C(.032, .032, Math.hypot(dx, dy), frame, (x1 + x2) / 2, (y1 + y2) / 2, 0, 10);
    m.rotation.z = -Math.atan2(dx, dy); return m;
  };
  g.add(tube(-.66, .42, -.12, .42), tube(-.66, .42, -.24, .92), tube(-.12, .42, -.24, .92), tube(-.24, .92, .42, .96), tube(-.12, .42, .42, .96), tube(.66, .42, .42, 1.15));
  g.add(C(.024, .024, .62, rim, .42, 1.16, 0, 10).rotateX(Math.PI / 2));
  g.add(rbox(.26, .08, .18, .03, seat, -.28, 1.0, 0));
  return g;
}

// Mossy carved stone slab with textured stone, 50-year-old giant toe + child boot prints, moss tufts & soil clods
export function carvedWellStone(brushOff = 0) {
  const g = new THREE.Group();
  const st = T.stone(4, 3, 38, 20, 74);
  const stone = TM(st.map, 1.2, 1.2), carve = M('#5f5448', {roughness: .95});
  const moss = M('#5f9148', {roughness: .92}), mossHi = M('#74a854', {roughness: .9});
  g.add(rbox(1.78, .24, 1.28, .06, stone, 0, .12, 0));
  // Subtle damp earth & clods around the stone slab edges
  addClods(g, 14, .92, .68, 21, .012, .9);
  for (const [mx, mz, mr] of [[-.82, .52, .12], [.78, -.48, .13], [.82, .45, .1]]) {
    const t = S(mr, mossHi, mx, .06, mz); t.scale.set(1.2, .45, .95); g.add(t);
  }
  // Carved marks underneath
  g.add(C(.22, .22, .04, carve, -.36, .245, -.05, 18));
  g.add(C(.1, .1, .04, carve, .28, .245, -.06, 16));
  g.add(C(.09, .09, .04, carve, .54, .245, .04, 16));
  // Sheet of moss that slides away when Baba brushes it
  if (brushOff < .99) {
    const m = rbox(1.55 * (1 - brushOff * .85), .07, 1.05, .03, moss, brushOff * .8, .265, 0);
    g.add(m);
  }
  return g;
}

// ---- 2D OVERLAYS (Reference Video D Techniques!) ----

// Soft layered drifting fog mist passing across the foreground lens
export const fogOverlay = (t = 0, density = .38) => (x, W, H) => {
  x.save();
  for (let i = 0; i < 6; i++) {
    const cx = ((i * .29 + t * (.025 + i * .004)) % 1.4 - .2) * W;
    const cy = H * (.45 + (i % 3) * .22);
    const rx = W * (.34 + (i % 2) * .12), ry = H * .2;
    const gr = x.createRadialGradient(cx, cy, 10, cx, cy, rx);
    gr.addColorStop(0, `rgba(232,240,250,${(density * .72).toFixed(3)})`);
    gr.addColorStop(1, 'rgba(232,240,250,0)');
    x.fillStyle = gr;
    x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); x.fill();
  }
  x.restore();
};

// Foreground falling autumn leaves crossing the lens plane
export const autumnLeaves = (t = 0, count = 14) => (x, W, H) => {
  const cols = ['#e66a2e', '#f2a434', '#c93a2b', '#d9882c'];
  x.save();
  for (let i = 0; i < count; i++) {
    const s = (i * 1.37) % 1, sp = .16 + (i % 4) * .05;
    const px = (((i * .23 + t * .09 + Math.sin(t * 2 + i) * .03) % 1.2) - .1) * W;
    const py = (((s + t * sp) % 1.2) - .1) * H;
    x.save(); x.translate(px, py); x.rotate(t * (1.2 + i % 3) + i);
    x.fillStyle = cols[i % cols.length];
    x.beginPath(); x.ellipse(0, 0, 14 + (i % 3) * 5, 7 + (i % 2) * 3, 0, 0, Math.PI * 2); x.fill();
    x.restore();
  }
  x.restore();
};

// Twin concentric rings for "Click, click." private signal
export const tapRipple = (u, px = .5, py = .62, col = '#ffda6b') => (x, W, H) => {
  if (u < 0 || u > 1) return;
  const maxR = Math.min(W, H) * .28;
  x.save();
  for (let i = 0; i < 2; i++) {
    const k = Math.max(0, Math.min(1, u * 1.3 - i * .28));
    if (k <= 0 || k >= 1) continue;
    x.globalAlpha = (1 - k) * .9;
    x.lineWidth = Math.max(3, (1 - k) * 12);
    x.strokeStyle = col;
    x.beginPath(); x.ellipse(px * W, py * H, maxR * (.1 + k * .9), maxR * (.04 + k * .32), 0, 0, Math.PI * 2); x.stroke();
  }
  x.restore();
};

// Top-center deduction clue badge ("1  DEPTH", "2  WATER", etc.)
export const clueBadge = (num, label, u = 1) => (x, W, H) => {
  if (u <= 0) return;
  x.save();
  x.globalAlpha = Math.min(1, u * 5);
  const cx = W * .5, cy = H * .075;
  x.font = `900 ${Math.round(H * .048)}px Arial, sans-serif`;
  x.textAlign = 'center'; x.textBaseline = 'middle';
  const txt = `${num}  ${label}`;
  x.lineWidth = Math.round(H * .013); x.lineJoin = 'round'; x.strokeStyle = INK;
  x.strokeText(txt, cx, cy);
  x.fillStyle = '#ffd34d';
  x.fillText(txt, cx, cy);
  x.restore();
};

// TECHNIQUE #4 (from Reference Video D): Top-down grid-paper clue diagram card + sliding bigHand pointer!
export const clueCard = ({title, subtitle, kind = 'giant', ptrU = .5, who = 'kobi'}) => (x, W, H) => {
  const cw = W * .54, ch = H * .72, ox = (W - cw) / 2, oy = (H - ch) / 2;
  x.save();
  // Soft dim backdrop
  x.fillStyle = 'rgba(28, 18, 44, 0.36)'; x.fillRect(0, 0, W, H);
  // Paper card shadow + cream grid sheet
  x.fillStyle = 'rgba(20, 10, 40, 0.25)'; x.beginPath(); x.roundRect(ox + 12, oy + 14, cw, ch, 18); x.fill();
  x.fillStyle = '#fcf6e6'; x.strokeStyle = INK; x.lineWidth = 8;
  x.beginPath(); x.roundRect(ox, oy, cw, ch, 18); x.fill(); x.stroke();
  // Light blue grid lines
  x.strokeStyle = 'rgba(110, 155, 210, 0.32)'; x.lineWidth = 2;
  for (let gx = ox + 40; gx < ox + cw; gx += 40) { x.beginPath(); x.moveTo(gx, oy + 12); x.lineTo(gx, oy + ch - 12); x.stroke(); }
  for (let gy = oy + 40; gy < oy + ch; gy += 40) { x.beginPath(); x.moveTo(ox + 12, gy); x.lineTo(ox + cw - 12, gy); x.stroke(); }
  // Title
  x.fillStyle = INK; x.font = `900 ${Math.round(H * .048)}px Arial, sans-serif`; x.textAlign = 'center';
  x.fillText(title, ox + cw / 2, oy + ch * .12);
  if (subtitle) {
    x.fillStyle = '#c83e2b'; x.font = `700 ${Math.round(H * .031)}px Arial, sans-serif`;
    x.fillText(subtitle, ox + cw / 2, oy + ch * .2);
  }
  // Diagram drawing positioned cleanly below title & subtitle
  const cx = ox + cw / 2, cy = oy + ch * .64;
  x.strokeStyle = INK; x.lineWidth = 9; x.lineCap = 'round'; x.lineJoin = 'round';
  if (kind === 'postman' || kind === 'giant_depth') {
    x.fillStyle = '#7b583a';
    x.beginPath(); x.ellipse(cx, cy + 32, cw * .105, ch * .16, 0, 0, Math.PI * 2); x.fill(); x.stroke();
    x.fillStyle = '#4a311e';
    x.beginPath(); x.ellipse(cx, cy + 98, cw * .08, ch * .062, 0, 0, Math.PI * 2); x.fill();
    for (const [dx, dy, r] of [[-86, -104, 24], [-28, -122, 27], [32, -119, 26], [88, -96, 22]]) {
      x.fillStyle = '#7b583a'; x.beginPath(); x.arc(cx + dx, cy + dy, r, 0, Math.PI * 2); x.fill(); x.stroke();
    }
    x.fillStyle = INK; x.font = `800 ${Math.round(H * .035)}px Arial, sans-serif`;
    x.fillText(kind === 'postman' ? 'DEEP HEEL' : '4 IN. DEEP', cx + cw * .27, cy + 48);
  } else if (kind === 'hoof') {
    x.fillStyle = '#6c5036';
    for (const [dx, dy] of [[-60, 0], [60, 0]]) {
      x.beginPath(); x.ellipse(cx + dx, cy, 42, 95, dx < 0 ? -.15 : .15, 0, Math.PI * 2); x.fill(); x.stroke();
    }
    x.fillStyle = '#84a8d0'; x.globalAlpha = .55;
    x.beginPath(); x.ellipse(cx, cy, 110, 120, 0, 0, Math.PI * 2); x.fill(); x.globalAlpha = 1;
  } else if (kind === 'giant_scuff') {
    x.fillStyle = '#7b583a';
    x.beginPath(); x.ellipse(cx, cy + 16, cw * .11, ch * .18, 0, 0, Math.PI * 2); x.fill(); x.stroke();
    x.strokeStyle = '#e0483a'; x.lineWidth = 14;
    x.beginPath(); x.moveTo(cx - 52, cy - 34); x.lineTo(cx - 46, cy + 96); x.stroke();
    x.fillStyle = '#e0483a'; x.font = `800 ${Math.round(H * .034)}px Arial, sans-serif`;
    x.fillText('EXTRA WEIGHT', cx + cw * .27, cy + 28);
  } else if (kind === 'giant_stride') {
    x.setLineDash([16, 12]); x.strokeStyle = '#2f6fae'; x.lineWidth = 7;
    x.beginPath(); x.moveTo(cx - 175, cy + 18); x.lineTo(cx + 175, cy - 42); x.stroke(); x.setLineDash([]);
    x.fillStyle = '#7b583a';
    x.beginPath(); x.ellipse(cx - 140, cy + 18, 42, 62, -.2, 0, Math.PI * 2); x.fill(); x.stroke();
    x.beginPath(); x.ellipse(cx + 25, cy - 12, 38, 54, .25, 0, Math.PI * 2); x.fill(); x.stroke();
    x.fillStyle = '#e0483a'; x.font = `800 ${Math.round(H * .034)}px Arial, sans-serif`;
    x.fillText('HALF STRIDE', cx + cw * .2, cy + 98);
  } else {
    // 'carved' 50-year-old prints
    x.fillStyle = '#8b8072';
    x.beginPath(); x.arc(cx - 95, cy, 92, 0, Math.PI * 2); x.fill(); x.stroke();
    x.fillStyle = '#62584c';
    x.beginPath(); x.ellipse(cx + 80, cy - 10, 34, 58, .1, 0, Math.PI * 2); x.fill(); x.stroke();
    x.beginPath(); x.ellipse(cx + 155, cy + 18, 34, 58, .1, 0, Math.PI * 2); x.fill(); x.stroke();
  }
  // Sliding bigHand pointing finger from lower-left!
  const px = .18 + Math.min(1, Math.max(0, ptrU)) * .16;
  const py = .92 - Math.min(1, Math.max(0, ptrU)) * .14;
  bigHand(x, W, H, {who, shape: 'point', px, py, rot: -.78, size: .44});
  x.restore();
};

export const FOG_TINT = '#eef3fa';
