// "What If Your Grandfather Secretly Trained You to Read Giant Footprints in the Mud?"
// 16:9 YouTube long-form (1920x1080, 24 fps) — Audio: 431.42s + 1.0s tail = 432.42s
// Integrates ALL 8 frame-by-frame techniques from Reference Video D:
//   1) 3-beat walk-in hook (feet/back -> 3/4 front -> tight push-in)
//   2) Progressive macro bigHand curl (curl: 0 -> 1 over ~1.1s, hold 0.4s)
//   3) Floor-level print/clue step-in
//   4) Through-legs foreground crowd reveal
//   5) Top-down grid-paper clueCard insert + sliding bigHand pointer
//   6) Subtle dutch tilts on shock/imbalance (roll in cam look/offset)
//   7) 3-step impact escalation + foreground fog/leaves crossing the lens
//   8) Low-angle leg-only towering reveal & overhead top-down crowd ring
import {F, act, ramp, ease, HD, ITEM, bigHand, sin, abs, PI, fc, say, fist, open, point, who, me, walk, sits, gab, cam, day, dust, director, makeFilm} from '../engine/kit.js';
import {mudPuddle, footprintCrater, stoneGiant, babyGiant, notchedStick, pocketWatch3D, flourSack, appleCrate, hayBale, blueBike, carvedWellStone, fogOverlay, autumnLeaves, tapRipple, clueBadge, clueCard, FOG_TINT} from './props_giant.js';

export const FORMAT = '16:9';
const {L, S} = director();
const INK = '#2c0c72';

// Custom small 2D hand-held items
const up = fn => (c, {rot, flip}) => { c.save(); c.translate(24, 0); c.scale(1, flip); c.rotate(-rot); fn(c); c.restore(); };
const ink = (c, w = 10) => { c.lineWidth = w; c.strokeStyle = INK; c.lineJoin = c.lineCap = 'round'; c.stroke(); };
const HAND_STICK = () => up(c => {
  c.save(); c.rotate(-.35);
  c.beginPath(); c.roundRect(-10, -210, 20, 260, 8); ink(c); c.fillStyle = '#b87c42'; c.fill();
  c.fillStyle = '#3a2212'; for (let i = 0; i < 5; i++) c.fillRect(-10, -145 + i * 18, 20, 7);
  c.restore();
});
const HAND_WATCH = () => up(c => {
  c.beginPath(); c.arc(0, -18, 36, 0, Math.PI * 2); ink(c, 9); c.fillStyle = '#e9b63c'; c.fill();
  c.beginPath(); c.arc(0, -18, 26, 0, Math.PI * 2); c.fillStyle = '#fff8e6'; c.fill();
  c.strokeStyle = INK; c.lineWidth = 5;
  c.beginPath(); c.moveTo(0, -18); c.lineTo(0, -34); c.moveTo(0, -18); c.lineTo(12, -12); c.stroke();
});

const tapHands = (T, t0, t1, y = -390) => {
  const k = Math.max(
    ramp(T, t0, t0 + .1) * (1 - ramp(T, t0 + .12, t0 + .22)),
    ramp(T, t1, t1 + .1) * (1 - ramp(T, t1 + .12, t1 + .22))
  );
  return [{}, fist(165, y + k * 75, HAND_STICK(), {rot: -.2, over: true})];
};

// ---------------- ACT 1: HOOK (0.00 - 29.20) — 3-beat walk-in hook! ----------------
S(0.00, 'What if your grandfather spent thirteen years teaching you to read mud?', {
  set: 'yard', setOpts: {season: 'green'}, dof: 4,
  // Beat 1: low behind feet walking toward mud puddle
  cam: cam([.2, .72, 4.1], [.4, .55, .4], 38, [.3, .9, 3.3], [.4, .65, .4], 36),
  U: ({add}) => { const p = add(mudPuddle(.6, .4, true)); p.position.set(.4, 0, .5); },
  C: (t, T) => [
    walk('kobi', T, [[0, [0, 0, 2.2]], [2.8, [.3, 0, .8]]], {end: PI}, fc(F.deadpan, t, 1), {hands: [{}, fist(150, -430, HAND_STICK())]})
  ]
});
S(3.25, 'Not books. Not maps. Mud.', {
  set: 'yard', setOpts: {season: 'green'}, dof: 8,
  // Beat 2 -> 3: 3/4 front then tight chest-up push-in!
  cam: cam([1.4, 1.2, 3.1], [.2, .85, .5], 34, [.8, 1.15, 2.45], [.2, .92, .5], 30),
  U: ({add}) => { const p = add(mudPuddle(.65, .42, true)); p.position.set(.4, 0, .15); },
  C: (t) => [
    me([.2, 0, .5], .35, fc(F.deadpan, t, 2), {hands: [{}, fist(155, -450, HAND_STICK())]})
  ]
});
S(6.25, 'At age six, you think everyone does this.', {
  set: 'yard', setOpts: {season: 'green'}, label: day('Age 6'), dof: 3,
  cam: cam([-.6, 1.65, 5.8], [.4, 1.0, .2], 40, [-.2, 1.5, 4.8], [.4, .95, .2], 38),
  U: ({add}) => { const p = add(mudPuddle(.55, .38, true)); p.position.set(.6, 0, .6); },
  C: (t) => [
    who('baba', [-.35, 0, .2], .7, fc(F.deadpan, t, 3)),
    who('kobi6', [.75, 0, .35], -.7, fc(F.deadpan, t, 4))
  ]
});
S(8.65, 'Every morning, Baba hands you a stick.', {
  set: 'yard', setOpts: {season: 'green'}, dof: 6,
  cam: cam([.1, 1.25, 3.8], [.2, .9, .2], 34, [.1, 1.2, 3.3], [.2, .9, .2], 32),
  C: (t, T) => [
    who('baba', [-.45, 0, .2], 1.1, fc(F.happy, t, 5), {hands: [{}, fist(195, -600, HAND_STICK(), {rot: -.3, over: true})]}),
    who('kobi6', [.55, 0, .25], -1.1, fc(F.deadpan, t, 6), {hands: [open(-175, -360, {rot: 2.9}), {}]})
  ]
});
S(10.55, 'Five neat notches carved near the handle.', {
  set: 'yard', setOpts: {season: 'green'}, dof: 30, focus: .7,
  // TECHNIQUE #2: Progressive macro bigHand curl (0 -> 1, hold 0.4s)!
  cam: cam([0, 1.3, 3.0], [0, 1.0, 0], 34),
  C: (t, T) => [
    {insert: (x, W, H) => bigHand(x, W, H, {who: 'kobi', shape: 'open', curl: ramp(T, 10.75, 11.85), px: .5, py: .82, size: .55, item: c => {
      c.fillStyle = '#b87c42'; c.strokeStyle = INK; c.lineWidth = 4;
      c.beginPath(); c.roundRect(-220, -28, 340, 26, 8); c.fill(); c.stroke();
      c.fillStyle = '#3a2212'; for (let i = 0; i < 5; i++) c.fillRect(-130 + i * 24, -28, 8, 12);
    }})}
  ]
});
S(12.95, 'He points at the well puddle.', {
  set: 'yard', setOpts: {season: 'green'}, dof: 5,
  cam: cam([.2, 1.55, 4.9], [.6, .85, .3], 38, [.3, 1.45, 4.2], [.6, .75, .3], 36),
  U: ({add}) => { const p = add(mudPuddle(.6, .42, true)); p.position.set(.95, 0, .85); },
  C: (t) => [
    who('baba', [-.25, 0, .5], 1.0, fc(F.deadpan, t, 7), {hands: [{}, point(220, -560, {rot: -.4})]}),
    who('kobi6', [.75, 0, .4], -.4, fc(F.deadpan, t, 8))
  ]
});
S(14.55, '"Who walked past?" he asks.', {
  set: 'yard', setOpts: {season: 'green'}, dof: 10,
  cam: cam([-.2, 1.52, 2.7], [-.25, 1.32, .2], 30, [-.2, 1.5, 2.4], [-.25, 1.32, .2], 28),
  C: (t, T) => {
    const m = say(T, [14.65, 15.45]);
    return [who('baba', [-.25, 0, .2], .2, fc(F.deadpan, t, 9, m), {hands: [{}, gab(open(180, -640), T, m)]})];
  }
});
S(16.65, 'You crouch low. Left heel deep. Right toe dragging.', {
  set: 'yard', setOpts: {season: 'green'}, dof: 8,
  // TECHNIQUE #3: Floor-level clue view!
  cam: cam([1.3, .42, 2.6], [.4, .22, .6], 36, [1.1, .38, 2.1], [.4, .18, .6], 34),
  U: ({add}) => { const p = add(mudPuddle(.68, .44, true)); p.position.set(.4, 0, .6); },
  C: (t) => [who('kobi6', [.0, 0, .3], .6, fc(F.deadpan, t, 10), {hipY: 160, lean: .28, hands: [{}, fist(155, -240, HAND_STICK())]})]
});
S(19.90, '"Postman," you say flatly. "Heavy bag."', {
  set: 'yard', setOpts: {season: 'green'}, dof: 10,
  cam: cam([.25, 1.05, 2.5], [.2, .78, .3], 30, [.2, 1.02, 2.25], [.2, .8, .3], 28),
  C: (t, T) => {
    const m = say(T, [20.39, 20.8], [22.15, 22.65]);
    return [who('kobi6', [.2, 0, .3], 0, fc(F.deadpan, t, 11, m))];
  }
});
S(23.25, 'Baba checks his brass pocket watch. "Four seconds. Too slow."', {
  set: 'yard', setOpts: {season: 'green'}, dof: 9,
  cam: cam([-.2, 1.48, 3.0], [-.25, 1.24, .2], 32, [-.2, 1.45, 2.6], [-.25, 1.24, .2], 30),
  C: (t, T) => {
    const m = say(T, [25.35, 25.95], [27.05, 27.53]);
    return [who('baba', [-.25, 0, .2], .1, fc(F.smug, t, 12, m), {headPitch: .16, hands: [{}, fist(150, -640, HAND_WATCH(), {over: true})]})];
  }
});

// ---------------- RULE & LIMIT (29.20 - 44.30) — TECHNIQUE #4 clueCard! ----------------
S(29.20, 'Here is his rule. Depth shows the weight. Water shows the time.', {
  set: 'yard', setOpts: {season: 'green'}, dof: 26,
  cam: cam([0, 1.6, 5.2], [0, .8, 0], 38),
  C: (t, T) => [
    {insert: clueCard({title: 'READ THE MUD', subtitle: 'DEPTH = WEIGHT  |  WATER = TIME', kind: 'postman', ptrU: ramp(T, 29.5, 32.0)})}
  ]
});
S(34.50, 'Width shows the hurry. One slide shows fear.', {
  set: 'yard', setOpts: {season: 'green'}, dof: 26,
  cam: cam([0, 1.6, 5.2], [0, .8, 0], 38),
  C: (t, T) => [
    {insert: clueCard({title: 'SPEED & FEAR', subtitle: 'WIDTH = HURRY  |  SLIDE = FEAR', kind: 'giant_stride', ptrU: ramp(T, 34.8, 37.8)})}
  ]
});
S(38.90, 'And the limit? Rain wipes everything in five minutes.', {
  set: 'yard', setOpts: {season: 'green'}, dof: 6,
  cam: cam([-.3, 1.4, 4.8], [.2, .85, .3], 38, [-.1, 1.35, 4.2], [.2, .8, .3], 36),
  U: ({add}) => { const p = add(mudPuddle(.75, .5, false)); p.position.set(.2, 0, .4); },
  C: (t) => [who('kobi6', [-.5, 0, .4], .5, fc(F.deadpan, t, 13)), {insert: (x, W, H) => { x.fillStyle = 'rgba(130,170,220,.14)'; x.fillRect(0, 0, W, H); }}]
});
S(42.05, 'And you must touch the ground.', {
  set: 'yard', setOpts: {season: 'green'}, dof: 30, focus: .7,
  cam: cam([0, 1.1, 3.0], [0, .7, 0], 34),
  C: (t, T) => [
    {insert: (x, W, H) => bigHand(x, W, H, {who: 'kobi', shape: 'open', curl: ramp(T, 42.3, 43.2), px: .5, py: .82, size: .5})}
  ]
});

// ---------------- MINA & PRIVATE SIGNAL (44.30 - 63.70) ----------------
S(44.30, 'Your little sister Mina watches from the porch. "Take me to the forest."', {
  set: 'yard', setOpts: {season: 'green'}, dof: 6,
  cam: cam([.4, 1.3, 4.1], [.1, .9, .1], 36, [.3, 1.25, 3.6], [.1, .9, .1], 34),
  C: (t, T) => {
    const m = say(T, [46.49, 48.04]);
    return [
      who('mina', [.55, 0, .25], -.6, fc(F.happy, t, 14, m), {hands: [gab(open(-170, -470, {rot: 2.9}), T, m), {}]}),
      who('kobi6', [-.55, 0, .35], .7, fc(F.deadpan, t, 15))
    ];
  }
});
S(48.55, '"Tomorrow," you say. You always say tomorrow.', {
  set: 'yard', setOpts: {season: 'green'}, dof: 10,
  cam: cam([-.4, 1.15, 2.7], [-.55, .86, .35], 30, [-.45, 1.12, 2.4], [-.55, .86, .35], 28),
  C: (t, T) => [who('kobi6', [-.55, 0, .35], .2, fc(F.deadpan, t, 16, say(T, [48.62, 49.15])))]
});
S(52.70, 'Before you leave, Baba taps the dirt twice. Click, click.', {
  set: 'yard', setOpts: {season: 'green'}, dof: 6,
  cam: cam([.3, 1.15, 3.7], [.1, .65, .2], 36, [.2, 1.05, 3.2], [.1, .6, .2], 34),
  C: (t, T) => [
    who('baba', [-.35, 0, .2], .5, fc(F.happy, t, 17), {hands: tapHands(T, 54.78, 55.12, -460)}),
    who('kobi6', [.7, 0, .3], -.6, fc(F.deadpan, t, 18)),
    {insert: tapRipple(ramp(T, 54.78, 55.65), .42, .68)}
  ]
});
S(55.90, '"Lost in the fog? Listen for two taps." You laugh and tap back.', {
  set: 'yard', setOpts: {season: 'green'}, dof: 7,
  cam: cam([.2, 1.25, 3.6], [.15, .85, .25], 34, [.15, 1.2, 3.2], [.15, .85, .25], 32),
  C: (t, T) => {
    const m = say(T, [55.95, 56.65], [57.79, 58.66]);
    return [
      who('baba', [-.45, 0, .2], .6, fc(F.happy, t, 19, m)),
      who('kobi6', [.55, 0, .3], -.6, fc(act(T, [[0, F.happy], [59.8, F.joy]], .15), t, 20), {hands: tapHands(T, 59.95, 60.35, -360)}),
      {insert: tapRipple(ramp(T, 59.95, 60.8), .62, .7)}
    ];
  }
});

// ---------------- ACT 2: AGE 8 — ROSA'S FLOUR SACK (63.70 - 89.90) ----------------
S(63.70, 'At age eight, Rosa loses her flour sack.', {
  set: 'road', label: day('Age 8'), dof: 4,
  cam: cam([0, 1.55, 5.8], [0, 1.0, -.5], 40, [.2, 1.48, 5.1], [0, 1.0, -.5], 38),
  C: (t) => [
    who('rosa', [-.6, 0, -.3], .4, fc(F.worried, t, 21), {hands: [open(-180, -640), open(180, -640)]}),
    who('tom', [.9, 0, -.6], -.8, fc(F.raise, t, 22)),
    me([1.8, 0, .2], -.9, fc(F.deadpan, t, 23))
  ]
});
S(68.25, 'You kneel in the alley mud. Not boots. Hooves.', {
  set: 'road', dof: 8,
  cam: cam([.7, .78, 3.6], [-.1, .48, .25], 38, [.55, .72, 3.1], [-.1, .45, .25], 36),
  U: ({add}) => { const p = add(mudPuddle(.55, .36, true)); p.position.set(.25, 0, .25); },
  C: (t) => [me([-.85, 0, .25], .8, fc(F.deadpan, t, 24), {hipY: 140, lean: .22})]
});
S(73.50, 'The water inside is still cloudy. "Three minutes old."', {
  set: 'road', dof: 26,
  cam: cam([0, 1.4, 4.0], [0, .8, 0], 36),
  C: (t, T) => [{insert: clueCard({title: 'HOOF PRINT', subtitle: 'CLOUDY WATER = 3 MIN OLD', kind: 'hoof', ptrU: ramp(T, 73.8, 76.2)})}]
});
S(79.10, 'Rosa blinks twice. "How do you know?" "The rim hasn\'t sunk yet."', {
  set: 'road', dof: 7,
  cam: cam([0, 1.38, 3.8], [0, 1.0, 0], 34, [0, 1.35, 3.4], [0, 1.0, 0], 32),
  C: (t, T) => {
    const mR = say(T, [80.82, 81.47]), mK = say(T, [82.59, 83.43]);
    return [
      who('rosa', [-.6, 0, 0], .8, fc(F.wide, t, 25, mR)),
      me([.55, 0, .1], -.8, fc(F.deadpan, t, 26, mK))
    ];
  }
});
S(84.25, 'You find the sack by a sleepy goat. They hand you a warm bun.', {
  set: 'yard', setOpts: {season: 'green'}, dof: 5,
  cam: cam([.2, 1.35, 4.6], [0, .85, 0], 38, [0, 1.3, 4.1], [0, .85, 0], 36),
  U: ({add}) => { const fs = add(flourSack(1.0)); fs.position.set(-1.1, 0, -.2); },
  C: (t) => [
    who('goatling', [-.5, 0, .3], .4, fc(F.sleepy, t, 27)),
    who('rosa', [.2, 0, -.3], .5, fc(F.happy, t, 28), {hands: [{}, fist(180, -580, ITEM.loaf(), {over: true})]}),
    me([1.1, 0, -.1], -.7, fc(F.deadpan, t, 29))
  ]
});

// ---------------- ACT 3: AGE 9 — OMAR'S APPLE CRATE (89.90 - 124.60) ----------------
S(89.90, 'At age nine, Omar loses an apple crate.', {
  set: 'farm', label: day('Age 9'), dof: 4,
  cam: cam([-.2, 1.65, 5.8], [0, 1.0, -.4], 40, [.1, 1.55, 5.1], [0, 1.0, -.4], 38),
  U: ({add}) => { const hb = add(hayBale(1.1)); hb.position.set(1.8, 0, -.8); },
  C: (t) => [
    who('omar', [-.6, 0, .1], .5, fc(F.worried, t, 30), {hands: [open(-180, -640), open(180, -640)]}),
    me([.6, 0, .25], -.5, fc(F.deadpan, t, 31))
  ]
});
S(97.70, 'You wait for the drizzle to stop. Press the notched stick into one mark.', {
  set: 'farm', dof: 8,
  cam: cam([.4, .82, 3.6], [-.1, .52, .3], 38, [.25, .76, 3.1], [-.1, .48, .3], 36),
  U: ({add}) => { const p = add(mudPuddle(.6, .4, true)); p.position.set(.35, 0, .3); },
  C: (t) => [me([-.72, 0, .3], .7, fc(F.deadpan, t, 32), {hipY: 135, lean: .22, hands: [{}, fist(155, -240, HAND_STICK())]})]
});
S(102.50, '"Two inches deep. Not a cow. Behind the hay bale."', {
  set: 'farm', dof: 6,
  cam: cam([.3, 1.35, 4.9], [.8, .85, -.3], 38, [.5, 1.3, 4.4], [.9, .85, -.3], 36),
  U: ({add}) => {
    const hb = add(hayBale(1.15)); hb.position.set(1.5, 0, -.5);
    const ac = add(appleCrate(1.0)); ac.position.set(1.5, 0, .35);
  },
  C: (t, T) => [
    me([-.8, 0, .3], .8, fc(F.deadpan, t, 33, say(T, [102.6, 104.7], [107.7, 109.6])), {hands: [{}, point(185, -450, {rot: -.2})]}),
    who('omar', [.4, 0, .25], .9, fc(F.wide, t, 34))
  ]
});
S(113.80, 'Omar stares at your tiny hands. "Who taught you that?" "Checking the well."', {
  set: 'farm', dof: 7,
  cam: cam([0, 1.38, 3.7], [0, 1.0, .1], 34, [0, 1.35, 3.3], [0, 1.0, .1], 32),
  C: (t, T) => {
    const mO = say(T, [116.79, 117.4]), mK = say(T, [118.8, 119.35]);
    return [
      who('omar', [-.6, 0, .1], .8, fc(F.raise, t, 35, mO)),
      me([.55, 0, .15], -.8, fc(F.deadpan, t, 36, mK))
    ];
  }
});
S(120.95, 'Behind the fence, Brakk snorts.', {
  set: 'farm', dof: 9,
  cam: cam([.2, 1.62, 3.0], [0, 1.35, -1.6], 30, [.1, 1.6, 2.65], [0, 1.35, -1.6], 28),
  C: (t) => [who('brakk', [0, 0, -1.6], 0, fc(F.annoyed, t, 37))]
});

// ---------------- ACT 4: AGE 10 — BRAKK'S BIKE (124.60 - 153.20) ----------------
S(124.60, 'Brakk is twice your size, teal mohawk. He calls you Mud Boy every day.', {
  set: 'road', label: day('Age 10'), dof: 5,
  // Low-angle towering rival intro!
  cam: cam([0, .75, 4.6], [0, 1.35, 0], 38, [0, .82, 4.1], [0, 1.35, 0], 36),
  C: (t) => [
    who('brakk', [-.45, 0, 0], .35, fc(F.smug, t, 38)),
    me([.65, 0, .2], -.45, fc(F.deadpan, t, 39))
  ]
});
S(129.65, 'At age ten, Brakk loses his blue bike. He blames half the street.', {
  set: 'road', dof: 4,
  cam: cam([-.2, 1.55, 5.6], [0, 1.0, -.2], 40, [0, 1.48, 5.0], [0, 1.0, -.2], 38),
  C: (t) => [
    who('brakk', [-.3, 0, 0], .2, fc(F.annoyed, t, 40), {hands: [open(-220, -640), open(220, -640)]}),
    who('rosa', [-1.8, 0, -.6], .5, fc(F.wide, t, 41)),
    me([1.2, 0, .2], -.7, fc(F.deadpan, t, 42))
  ]
});
S(133.65, 'You walk straight to the ditch. Two long tread marks curve sharp.', {
  set: 'road', dof: 6,
  cam: cam([.4, .95, 4.2], [.2, .55, .2], 36, [.3, .85, 3.6], [.2, .48, .2], 34),
  U: ({add}) => { const bk = add(blueBike(1.2)); bk.position.set(1.6, .02, -1.6); bk.rotation.y = -.28; },
  C: (t, T) => [walk('kobi', T, [[133.65, [-1.2, 0, .4]], [136.5, [.4, 0, .2]]], {end: .3}, fc(F.deadpan, t, 43))]
});
S(137.65, '"Nobody stole it. Braked too late. Look down the gully."', {
  set: 'road', dof: 6,
  cam: cam([0, 1.42, 4.4], [.2, 1.0, -.2], 36, [0, 1.38, 3.9], [.2, 1.0, -.2], 34),
  U: ({add}) => { const bk = add(blueBike(1.2)); bk.position.set(1.7, .02, -1.5); bk.rotation.y = -.28; },
  C: (t, T) => [
    who('brakk', [-.6, 0, 0], .7, fc(F.wide, t, 44)),
    me([.5, 0, .2], -.5, fc(F.deadpan, t, 45, say(T, [137.73, 141.67])), {hands: [{}, point(185, -450, {rot: -.25})]})
  ]
});
S(142.65, 'Brakk leans over. His bike sits tangled in the ferns. He blinks slowly.', {
  set: 'road', dof: 8,
  cam: cam([-.3, 1.55, 3.2], [-.3, 1.25, -.3], 32, [-.3, 1.5, 2.8], [-.3, 1.25, -.3], 30),
  U: ({add}) => { const bk = add(blueBike(1.2)); bk.position.set(1.1, .02, -1.5); bk.rotation.y = -.28; },
  C: (t, T) => [who('brakk', [-.45, 0, -.2], .2, fc(F.wide, t, 46, 0, {eyes: .9 * (T > 146.3 && T < 146.55 ? .08 : 1)}))]
});
S(148.40, '"You\'re alright, Mud Boy," he mutters. He never mocks you again.', {
  set: 'road', dof: 7,
  cam: cam([0, 1.4, 4.0], [0, 1.08, 0], 34, [0, 1.38, 3.6], [0, 1.08, 0], 32),
  C: (t, T) => [
    who('brakk', [-.55, 0, 0], .8, fc(F.happy, t, 47, say(T, [148.54, 149.4]))),
    me([.55, 0, .15], -.8, fc(F.smug, t, 48))
  ]
});

// ---------------- ACT 5: AGE 12 — AUTUMN RIDGE & WATCH (153.20 - 189.00) ----------------
S(153.20, 'At age twelve, autumn fog fills the ridge. Below sits the old wooden river bridge.', {
  set: 'yard', setOpts: {season: 'autumn'}, tint: FOG_TINT, label: day('Age 12'), dof: 2,
  cam: cam([-.5, 2.2, 6.8], [0, 1.1, -.8], 42, [.2, 2.0, 5.8], [0, 1.1, -.8], 40),
  C: (t) => [
    who('baba', [-.5, 0, 0], .3, fc(F.deadpan, t, 49)),
    me([.55, 0, .2], -.2, fc(F.deadpan, t, 50)),
    {insert: fogOverlay(t, .32)},
    {insert: autumnLeaves(t, 12)}
  ]
});
S(159.25, 'Baba hands you his brass pocket watch. Heavy enough to test soft moss.', {
  set: 'yard', setOpts: {season: 'autumn'}, tint: FOG_TINT, dof: 8,
  cam: cam([0, 1.32, 3.2], [0, 1.0, .2], 32, [0, 1.28, 2.8], [0, 1.0, .2], 30),
  C: (t, T) => [
    who('baba', [-.48, 0, .2], .9, fc(F.deadpan, t, 51), {hands: [{}, fist(180, -610, HAND_WATCH(), {over: true})]}),
    me([.5, 0, .25], -.9, fc(F.deadpan, t, 52)),
    {insert: fogOverlay(t, .25)}
  ]
});
S(164.95, '"The town forgets why we keep the ridge path clear." "Clear for who?"', {
  set: 'yard', setOpts: {season: 'autumn'}, tint: FOG_TINT, dof: 7,
  cam: cam([0, 1.38, 3.8], [0, 1.08, .2], 34, [0, 1.35, 3.4], [0, 1.08, .2], 32),
  C: (t, T) => [
    who('baba', [-.5, 0, .2], .8, fc(F.deadpan, t, 53, say(T, [165.0, 168.7]))),
    me([.55, 0, .25], -.8, fc(F.raise, t, 54, say(T, [169.53, 170.04]))),
    {insert: autumnLeaves(t, 10)}
  ]
});
S(171.25, 'Baba taps the flat stone twice. Click, click.', {
  set: 'yard', setOpts: {season: 'autumn'}, tint: FOG_TINT, dof: 8,
  cam: cam([.2, 1.1, 3.4], [-.1, .65, .2], 34, [.15, 1.05, 2.95], [-.1, .6, .2], 32),
  C: (t, T) => [
    who('baba', [-.35, 0, .2], .4, fc(F.deadpan, t, 55), {hands: tapHands(T, 173.5, 174.1, -460)}),
    me([.65, 0, .25], -.6, fc(F.deadpan, t, 56)),
    {insert: tapRipple(ramp(T, 173.5, 174.6), .42, .68)}
  ]
});
S(175.50, '"If mud ever grows wider than your bed, do not ring the bell. Do not shout. Read it. Lead it home."', {
  set: 'yard', setOpts: {season: 'autumn'}, tint: FOG_TINT, dof: 10, long: true,
  cam: cam([-.35, 1.52, 2.6], [-.35, 1.32, .2], 30, [-.35, 1.48, 2.2], [-.35, 1.32, .2], 28),
  C: (t, T) => [
    who('baba', [-.35, 0, .2], .1, fc(F.deadpan, t, 57, say(T, [175.6, 184.5]))),
    {insert: fogOverlay(t, .28)}
  ]
});
S(186.00, 'You tuck the watch inside your jacket.', {
  set: 'yard', setOpts: {season: 'autumn'}, tint: FOG_TINT, dof: 30, focus: .7,
  // Progressive bigHand curl gripping the heavy brass watch!
  cam: cam([0, 1.2, 3.0], [0, 1.0, 0], 34),
  C: (t, T) => [
    {insert: (x, W, H) => bigHand(x, W, H, {who: 'kobi', shape: 'open', curl: ramp(T, 186.3, 187.5), px: .5, py: .8, size: .5, watch: true, readout: '12', sweep: .2})}
  ]
});

// ---------------- ACT 6: AGE 13 — FOGGY DAWN & COLOSSAL CRATERS (189.00 - 244.50) ----------------
S(189.00, 'Then you turn thirteen. One foggy dawn, nothing moves.', {
  set: 'yard', setOpts: {season: 'autumn'}, tint: FOG_TINT, label: day('Age 13'), dof: 2,
  cam: cam([0, 1.9, 6.8], [0, 1.0, -.5], 42, [0, 1.75, 5.9], [0, 1.0, -.5], 40),
  C: (t) => [{insert: fogOverlay(t, .44)}]
});
S(195.40, 'No birds. No rooster. No carts. You step outside with your stick.', {
  set: 'yard', setOpts: {season: 'autumn'}, tint: FOG_TINT, dof: 6,
  cam: cam([.4, 1.35, 4.4], [0, .95, .2], 36, [.2, 1.3, 3.8], [0, .95, .2], 34),
  C: (t, T) => [
    walk('kobi', T, [[195.4, [-1.0, 0, .2]], [199.8, [.2, 0, .4]]], {end: .2}, fc(F.deadpan, t, 58), {hands: [{}, fist(155, -450, HAND_STICK())]}),
    {insert: fogOverlay(t, .38)}
  ]
});
S(201.55, 'Beside the well, the garden is flat. Three colossal craters.', {
  set: 'yard', setOpts: {season: 'autumn'}, tint: FOG_TINT, dof: 2,
  // TECHNIQUE #7: Overhead wide showing 3 colossal craters dwarfing Kobi!
  cam: cam([.8, 6.4, 7.6], [.9, .2, 1.4], 46, [.8, 5.7, 6.8], [.9, .2, 1.4], 44),
  U: ({add}) => {
    const c1 = add(footprintCrater(.92)); c1.position.set(-.8, 0, 2.7); c1.rotation.y = .2;
    const c2 = add(footprintCrater(.95)); c2.position.set(1.5, 0, 2.4); c2.rotation.y = -.1;
    const c3 = add(footprintCrater(.92)); c3.position.set(3.4, 0, .9); c3.rotation.y = .15;
  },
  C: (t) => [me([.35, 0, 3.2], .3, fc(F.wide, t, 59)), {insert: fogOverlay(t, .3)}]
});
S(207.60, 'Each footprint wider than your kitchen floor. The fence stepped over.', {
  set: 'yard', setOpts: {season: 'autumn'}, tint: FOG_TINT, dof: 4,
  cam: cam([.4, .95, 5.6], [1.2, .35, 2.2], 40, [.6, .85, 5.0], [1.2, .35, 2.2], 38),
  U: ({add}) => { const c = add(footprintCrater(1.05)); c.position.set(1.4, 0, 2.3); },
  C: (t) => [me([-.1, 0, 2.8], .8, fc(F.wide, t, 60)), {insert: fogOverlay(t, .28)}]
});
S(217.90, 'The whole street pours out. Rosa drops her bread basket.', {
  set: 'yard', setOpts: {season: 'autumn'}, tint: FOG_TINT, dof: 4,
  // TECHNIQUE #3: Low floor-level through-legs crowd framing!
  cam: cam([1.4, .65, 6.2], [1.4, .75, 2.0], 42, [1.4, .72, 5.6], [1.4, .82, 2.0], 40),
  U: ({add}) => { const c = add(footprintCrater(1.0)); c.position.set(1.5, 0, 2.0); },
  C: (t, T) => [
    walk('rosa', T, [[217.9, [-.8, 0, 3.2]], [220.8, [.6, 0, 2.6]]], {end: .5}, fc(F.wide, t, 61)),
    walk('brakk', T, [[218.2, [3.6, 0, 3.1]], [221.4, [2.3, 0, 2.5]]], {end: -.5, run: 1}, fc(F.smug, t, 62)),
    me([1.4, 0, 2.0], 0, fc(F.deadpan, t, 63), {hipY: 140}),
    {insert: fogOverlay(t, .24)}
  ]
});
S(223.45, '"Nice prank, Mud Boy!" He jumps inside one toe print. Sinks past his knees.', {
  set: 'yard', setOpts: {season: 'autumn'}, tint: FOG_TINT, dof: 6,
  cam: cam([2.6, 1.25, 6.2], [2.4, .72, 2.2], 36, [2.5, 1.15, 5.5], [2.4, .62, 2.2], 34),
  U: ({add}) => { const c = add(footprintCrater(1.1)); c.position.set(2.4, 0, 2.2); },
  C: (t, T) => [
    who('brakk', [2.4, -ramp(T, 225.4, 226.4, ease.in) * .48, 2.2], 0, fc(act(T, [[0, F.smug], [226.2, F.wide]], .12), t, 64), {lean: .08 * sin(T * 12)}),
    {insert: fogOverlay(t, .24)}
  ]
});
S(229.45, 'His smile vanishes. "Okay. Not a prank."', {
  set: 'yard', setOpts: {season: 'autumn'}, tint: FOG_TINT, dof: 10,
  cam: cam([.2, 1.12, 2.7], [.2, .88, -.1], 30, [.2, 1.1, 2.35], [.2, .88, -.1], 28),
  C: (t, T) => [who('brakk', [.2, -.45, -.1], 0, fc(F.wide, t, 65, say(T, [232.2, 232.6], [234.4, 234.9])), {sweat: 1})]
});
S(236.60, 'Mina tugs your sleeve. "Follow it?" You drop to one knee.', {
  set: 'yard', setOpts: {season: 'autumn'}, tint: FOG_TINT, dof: 6,
  cam: cam([.1, 1.15, 3.6], [0, .82, .2], 34, [0, .95, 3.1], [0, .72, .2], 32),
  C: (t, T) => [
    who('mina', [-.55, 0, .25], .7, fc(F.wide, t, 66, say(T, [238.45, 238.8]))),
    me([.35, 0, .2], -.4, fc(F.deadpan, t, 67), {hipY: ramp(T, 240.1, 240.8) * 145, lean: ramp(T, 240.1, 240.8) * .25})
  ]
});

// ---------------- ACT 7: 4-CLUE RAPID DEDUCTION (244.50 - 276.40) ----------------
S(244.50, 'One. Depth. Four inches in hard clay. Gentle weight.', {
  set: 'yard', setOpts: {season: 'autumn'}, tint: FOG_TINT, dof: 26,
  cam: cam([0, 1.4, 4.0], [0, .8, 0], 36),
  C: (t, T) => [
    {insert: clueCard({title: 'CLUE 1: DEPTH', subtitle: '4 INCHES — GENTLE WEIGHT', kind: 'giant_depth', ptrU: ramp(T, 245.5, 248.5)})},
    {insert: clueBadge(1, 'DEPTH', ramp(T, 244.7, 245.3))}
  ]
});
S(253.75, 'Two. Water. The muddy rim still shines. "Ten minutes old."', {
  set: 'yard', setOpts: {season: 'autumn'}, tint: FOG_TINT, dof: 8,
  cam: cam([.4, .92, 3.9], [-.1, .58, 0], 38, [.25, .86, 3.4], [-.1, .54, 0], 36),
  U: ({add}) => { const c = add(footprintCrater(1.05, {cloudy: true})); c.position.set(.2, 0, 0); },
  C: (t, T) => [
    me([-1.15, 0, .35], .9, fc(F.deadpan, t, 68), {hipY: 125, lean: .22}),
    {insert: clueBadge(2, 'WATER', ramp(T, 253.85, 254.4))}
  ]
});
S(260.35, 'Three. The scuff. Left heel sinks deeper. "It\'s carrying something tiny."', {
  set: 'yard', setOpts: {season: 'autumn'}, tint: FOG_TINT, dof: 26,
  cam: cam([0, 1.4, 4.0], [0, .8, 0], 36),
  C: (t, T) => [
    {insert: clueCard({title: 'CLUE 3: SCUFF', subtitle: 'CARRYING SOMETHING TINY', kind: 'giant_scuff', ptrU: ramp(T, 261.2, 264.8)})},
    {insert: clueBadge(3, 'SCUFF', ramp(T, 260.45, 261.0))}
  ]
});
S(268.85, 'Four. The stride. Half the length. "It\'s limping. And scared."', {
  set: 'yard', setOpts: {season: 'autumn'}, tint: FOG_TINT, dof: 26,
  cam: cam([0, 1.4, 4.0], [0, .8, 0], 36),
  C: (t, T) => [
    {insert: clueCard({title: 'CLUE 4: STRIDE', subtitle: 'LIMPING & SCARED', kind: 'giant_stride', ptrU: ramp(T, 269.4, 273.0)})},
    {insert: clueBadge(4, 'STRIDE', ramp(T, 268.9, 269.4))}
  ]
});

// ---------------- ACT 8: CHOICE & SPRINT (276.40 - 319.60) ----------------
S(276.40, '"Ring the tower bell!" "No! Ring that bell and it bolts onto the wooden bridge."', {
  set: 'yard', setOpts: {season: 'autumn'}, tint: FOG_TINT, dof: 5,
  cam: cam([0, 1.42, 4.8], [0, 1.0, 0], 38, [0, 1.38, 4.2], [0, 1.0, 0], 36),
  C: (t, T) => [
    me([0, 0, .25], 0, fc(F.wide, t, 69, say(T, [279.6, 284.7])), {hands: [open(-180, -520, {over: true}), open(180, -520, {over: true})]}),
    who('rosa', [-1.4, 0, -.5], .6, fc(F.worried, t, 70)),
    who('brakk', [1.4, 0, -.5], -.6, fc(F.wide, t, 71)),
    {insert: fogOverlay(t, .28)}
  ]
});
S(288.65, 'Brakk climbs out, dripping mud. "Keep them behind the wall. No lights. No shouts."', {
  set: 'yard', setOpts: {season: 'autumn'}, tint: FOG_TINT, dof: 6,
  cam: cam([0, 1.38, 4.0], [0, 1.02, 0], 34, [0, 1.35, 3.6], [0, 1.02, 0], 32),
  C: (t, T) => [
    who('brakk', [-.6, 0, 0], .8, fc(F.worried, t, 72, say(T, [290.6, 291.1]))),
    me([.55, 0, .15], -.8, fc(F.deadpan, t, 73, say(T, [291.7, 294.1])))
  ]
});
S(296.00, 'A tiny sniff stops you. Mina\'s yellow boot is stuck in the crater.', {
  set: 'yard', setOpts: {season: 'autumn'}, tint: FOG_TINT, dof: 7,
  cam: cam([.3, 1.08, 3.5], [0, .62, .1], 36, [.2, 1.02, 3.0], [0, .6, .1], 34),
  U: ({add}) => { const c = add(footprintCrater(1.0)); c.position.set(-.1, 0, .1); },
  C: (t) => [
    who('mina', [-.1, -.18, .1], .3, fc(F.worried, t, 74), {tears: 1, hands: [open(-160, -450), open(160, -450)]}),
    me([.85, 0, .25], -.9, fc(F.wide, t, 75))
  ]
});
S(302.40, 'You don\'t make a speech. You turn right back. Hand her to Brakk. "Go get it, Mud Boy."', {
  set: 'yard', setOpts: {season: 'autumn'}, tint: FOG_TINT, dof: 6,
  cam: cam([0, 1.38, 4.2], [0, 1.0, .1], 36, [0, 1.35, 3.8], [0, 1.0, .1], 34),
  C: (t, T) => [
    who('brakk', [-.65, 0, .05], .8, fc(F.deadpan, t, 76, say(T, [309.85, 310.6]))),
    who('mina', [-.05, 0, .2], -.4, fc(F.worried, t, 77)),
    me([.7, 0, .2], -.8, fc(F.deadpan, t, 78, say(T, [306.55, 306.9])))
  ]
});
S(311.35, 'You sprint into the mist alone. Straight toward the creaking bridge.', {
  set: 'river', tint: FOG_TINT, dof: 2,
  cam: cam([-2.8, 1.4, 5.2], [-.5, 1.0, -.5], 42, [-1.5, 1.35, 4.2], [-.5, 1.0, -.5], 40),
  C: (t, T) => [
    walk('kobi', T, [[311.35, [-2.4, .4, 1.2]], [318.8, [-.8, .4, .2]]], {end: PI, run: 1}, fc(F.effort, t, 79, 0, {red: .1})),
    {insert: fogOverlay(t, .44)}
  ]
});

// ---------------- ACT 9: THE STONE GIANT AT THE BRIDGE (319.60 - 395.50) ----------------
S(319.60, 'Then you stop. Through the white fog rises a mountain of stone.', {
  set: 'river', tint: FOG_TINT, dof: 2,
  // TECHNIQUE #7: Low-angle LEG-ONLY towering reveal tilting upward!
  cam: cam([-.6, .95, 2.2], [-1.2, 1.6, -7.2], 46, [-.6, 1.3, 1.8], [-1.2, 3.6, -7.2], 44),
  U: ({add}) => {
    const gt = add(stoneGiant({headPitch: .1, footStep: .35, eyeGlow: 1.0}));
    gt.position.set(-1.2, .4, -7.2);
  },
  C: (t) => [me([-.2, .4, .6], PI, fc(F.wide, t, 80)), {insert: fogOverlay(t, .45)}]
});
S(323.30, 'Two quiet lantern eyes blink through the pines. One massive foot hovers over the weak planks.', {
  set: 'river', tint: FOG_TINT, dof: 4,
  cam: cam([-.2, 2.3, 2.8], [-1.2, 3.6, -7.0], 44, [-.2, 2.2, 2.1], [-1.2, 3.3, -7.0], 42),
  U: ({add}, T) => {
    const blink = (T > 324.4 && T < 324.65) ? .15 : 1.0;
    const gt = add(stoneGiant({headPitch: .14, footStep: .65, eyeGlow: blink}));
    gt.position.set(-1.2, .4, -7.0);
  },
  C: (t) => [{insert: fogOverlay(t, .4)}]
});
S(331.40, 'You cannot shout. You cannot push a mountain. You tap the wet stone twice. Click, click.', {
  set: 'river', tint: FOG_TINT, dof: 8,
  cam: cam([.4, 1.15, 3.3], [-.2, .85, .5], 34, [.25, 1.05, 2.8], [-.2, .82, .5], 32),
  C: (t, T) => [
    me([-.2, .4, .5], -.5, fc(F.deadpan, t, 81), {hipY: 120, hands: tapHands(T, 340.3, 340.7, -360)}),
    {insert: tapRipple(ramp(T, 340.3, 341.4), .48, .72)},
    {insert: fogOverlay(t, .32)}
  ]
});
S(341.50, 'The giant freezes. Slowly, it lowers its huge head.', {
  set: 'river', tint: FOG_TINT, dof: 3, long: true,
  cam: cam([0, 2.1, 3.4], [-1.2, 2.9, -7.0], 46, [0, 2.0, 2.6], [-1.2, 2.6, -7.0], 44),
  U: ({add}, T) => {
    const u = ramp(T, 342.8, 346.0);
    const gt = add(stoneGiant({headPitch: .1 + u * .35, bend: u * .45, armRaise: u * .85}));
    gt.position.set(-1.2, .4, -7.0);
    const bg = add(babyGiant(T)); bg.position.set(.45, 2.35 - u * .9, -5.0);
  },
  C: (t) => [{insert: fogOverlay(t, .32)}]
});
S(347.00, 'In its mossy palm sits a tiny creature. Smaller than a baby goat.', {
  set: 'river', tint: FOG_TINT, dof: 10,
  cam: cam([.45, 1.82, -1.9], [.45, 1.65, -5.0], 34, [.45, 1.78, -2.35], [.45, 1.65, -5.0], 32),
  U: ({add}, T) => {
    const gt = add(stoneGiant({bend: .45, armRaise: .85})); gt.position.set(-1.2, .4, -7.0);
    const bg = add(babyGiant(T)); bg.position.set(.45, 1.45, -5.0);
  },
  C: (t) => [{insert: fogOverlay(t, .22)}]
});
S(355.15, 'You pull Baba\'s brass watch. Test the mud. Too soft. Climb the stone shelf. Solid. Dry. Safe.', {
  set: 'river', tint: FOG_TINT, dof: 6,
  cam: cam([1.4, 1.25, 3.2], [-.2, .85, .2], 38, [.8, 1.2, 2.6], [-.2, .85, .2], 36),
  C: (t, T) => [
    me([-.2, .4, .3], .5, fc(F.deadpan, t, 82), {hands: [{}, fist(150, -470, HAND_WATCH(), {over: true})]}),
    {insert: fogOverlay(t, .26)}
  ]
});
S(366.50, 'You tap the rock twice. Click, click. The giant follows you step by step.', {
  set: 'river', tint: FOG_TINT, dof: 2, long: true,
  cam: cam([1.8, 2.1, 3.6], [-1.0, 2.0, -6.5], 44, [2.4, 2.2, 2.8], [-1.4, 2.0, -7.0], 42),
  U: ({add}, T) => {
    const walkU = ramp(T, 371.6, 384.5);
    const gt = add(stoneGiant({footStep: .45 * sin(T * 2.2), eyeGlow: 1.1}));
    gt.position.set(-1.2 - walkU * 2.6, .4, -7.0);
  },
  C: (t, T) => [
    walk('kobi', T, [[366.5, [.2, .4, .2]], [384.0, [-1.8, .4, -1.2]]], {end: PI}, fc(F.deadpan, t, 83), {hands: tapHands(T, 367.5, 367.9, -390)}),
    {insert: tapRipple(ramp(T, 367.5, 368.6), .52, .68)},
    {insert: fogOverlay(t, .22)}
  ]
});
S(385.80, 'The giant kneels beside the clear water. With one mossy finger, taps twice. Click, click.', {
  set: 'river', dof: 3, long: true,
  cam: cam([.8, 2.0, 2.8], [-.8, 1.7, -6.2], 42, [.5, 1.9, 2.0], [-.8, 1.6, -6.2], 40),
  U: ({add}, T) => {
    const gt = add(stoneGiant({bend: .55, armRaise: .5, eyeGlow: 1.2})); gt.position.set(-1.2, .15, -6.8);
    const bg = add(babyGiant(0)); bg.position.set(.6, .4, -5.0);
  },
  C: (t, T) => [
    me([-.2, .4, -2.4], PI, fc(F.happy, t, 84)),
    {insert: tapRipple(ramp(T, 394.1, 395.2), .52, .68, '#ffe06b')}
  ]
});

// ---------------- ACT 10: THE WELL STONE REVEAL & TWIST (395.50 - 432.42) ----------------
S(395.50, 'Back at the well, the fog clears. Baba waits calmly on his bench.', {
  set: 'yard', setOpts: {season: 'green'}, dof: 3,
  cam: cam([.2, 1.6, 6.8], [.2, 1.0, 2.0], 40, [.2, 1.5, 6.0], [.2, 1.0, 2.0], 38),
  C: (t) => [
    who('baba', [-.5, 0, 2.0], .7, fc(F.happy, t, 85)),
    me([.65, 0, 2.1], -.7, fc(F.deadpan, t, 86), {hands: [{}, fist(155, -470, HAND_WATCH(), {over: true})]}),
    who('rosa', [-2.1, 0, 1.4], .5, fc(F.wide, t, 87)),
    who('brakk', [2.2, 0, 1.5], -.5, fc(F.happy, t, 88))
  ]
});
S(403.20, '"You knew." Baba brushes green moss off the well stone.', {
  set: 'yard', setOpts: {season: 'green'}, dof: 6,
  cam: cam([.2, 1.35, 5.4], [0, .55, 2.1], 34, [.1, 1.25, 4.8], [0, .48, 2.1], 32),
  U: ({add}, T) => { const st = add(carvedWellStone(ramp(T, 407.0, 408.7))); st.position.set(0, 0, 2.15); },
  C: (t, T) => [
    who('baba', [-1.05, 0, 2.0], .7, fc(F.happy, t, 89)),
    me([1.05, 0, 2.1], -.7, fc(F.wide, t, 90, say(T, [403.28, 403.65])))
  ]
});
S(409.20, 'Carved underneath: one huge toe print, and tiny child boot prints. Fifty years old.', {
  set: 'yard', setOpts: {season: 'green'}, dof: 26,
  cam: cam([0, 1.4, 4.0], [0, .8, 0], 36),
  C: (t, T) => [
    {insert: clueCard({title: '50 YEARS AGO', subtitle: 'GIANT TOE + CHILD BOOTS', kind: 'carved', ptrU: ramp(T, 410.5, 415.0)})}
  ]
});
S(416.90, '"Your father walked the ridge," Baba whispers. "And I walked it before him."', {
  set: 'yard', setOpts: {season: 'green'}, dof: 9,
  cam: cam([-.4, 1.48, 4.5], [-.4, 1.26, 2.0], 30, [-.4, 1.44, 4.1], [-.4, 1.26, 2.0], 28),
  C: (t, T) => [who('baba', [-.4, 0, 2.0], .15, fc(F.happy, t, 91, say(T, [416.99, 420.56])))]
});
S(423.20, 'Behind you, Mina holds a twig with three uneven notches. Taps the well stone twice. Click, click.', {
  set: 'yard', setOpts: {season: 'green'}, dof: 6, long: true,
  cam: cam([0, 1.38, 5.6], [0, .88, 2.1], 36, [0, 1.32, 5.0], [0, .88, 2.1], 34),
  U: ({add}) => { const st = add(carvedWellStone(1)); st.position.set(0, 0, 2.1); },
  C: (t, T) => [
    who('mina', [0, 0, 2.5], 0, fc(F.smug, t, 92), {hands: tapHands(T, 430.85, 431.2, -360)}),
    who('baba', [-1.2, 0, 1.9], .6, fc(F.happy, t, 93)),
    me([1.15, 0, 1.95], -.6, fc(F.happy, t, 94)),
    {insert: tapRipple(ramp(T, 430.85, 432.0), .5, .72)}
  ]
});

export const film = makeFilm(L, {
  format: FORMAT,
  end: 432.42,
  audio: 'vo.mp3',
  sfx: 'sfx.mp3',
  ss: 1,
  title: 'Giant Footprints in the Mud'
});
