/* Tick-Tock, the metronome boss: a varnished wooden metronome with a nutcracker jaw, a brass bowler hat riding its pendulum and no patience at all.
   It's made of wood and clockwork, so nothing squashes: it rocks on the corners of its base and clacks.
   Idle: tick... tock, a snap at each end of the swing; its eyes follow the hat and its jaw clacks on every beat. Rage: double time, steam.
   Taunt: it rocks from corner to corner shouting "TICK! TOCK!". Hit: knocked back on one corner, clattering down, the pendulum flung right round.
   Damage: a screw pops out and it gets a plaster (25%), the hat slips down to its nose and the corner of its lid breaks off (50%), the arm bends,
   a spring pokes out, the wind-up key drops off and it can't keep time any more (75%). Defeated: the arm flops, springs boing out, the jaw hangs open.
   Loaded after boss-anim.js; registers itself with BossArt.register. */
(function(){
  if(!window.BossArt || !BossArt.parts) return;
  const { INK, MAW, TONGUE, stroke: st, eye, xEye, brow, sweat, plaster, word, tube, fall, sp } = BossArt.parts;
  const GOLD = "#FFB805", GOLDD = "#D99500", PINK = "#D4668C", CREAM = "#FBF1D8", WOOD = "#CB8646", WOODL = "#EBB377", WOODD = "#965828", DARK = "#7A4520", STEEL = "#d9dde0";
  const ticks = () => { let s = ""; for(let y = 82, i = 0; y <= 168; y += 11, i++){ const w = i % 2 ? 8 : 15; s += `M${200 - w} ${y} H${200 + w} `; } return s; };
  // a coil spring drawn up from 0,0
  const coil = "M0 0 l-12 -6 l24 -9 l-24 -9 l24 -9 l-24 -9 l24 -9 l-24 -9 l24 -9 l-12 -5";
  const spring = `<path d="${coil}" fill="none" stroke="${INK}" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/><path d="${coil}" fill="none" stroke="${STEEL}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><circle cy="-76" r="10" fill="${PINK}" ${st} stroke-width="5"/>`;
  const screw = `<circle r="8" fill="${GOLD}" ${st} stroke-width="4"/><path d="M-4 4 L4 -4" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  const key = `<rect x="-16" y="-36" width="32" height="72" rx="16" fill="${GOLD}" ${st} stroke-width="7"/><path d="M8 -26 Q11 0 8 26" fill="none" stroke="#000" stroke-opacity=".2" stroke-width="6" stroke-linecap="round"/><circle cy="-17" r="6" fill="${INK}"/><circle cy="17" r="6" fill="${INK}"/><path d="M-9 -22 V-8" stroke="#fff" stroke-opacity=".75" stroke-width="4" stroke-linecap="round"/>`;
  const FRONT = "M144 56 H256 L336 326 H64Z";
  const teeth = (y, h) => { let s = `<rect x="152" y="${y}" width="96" height="${h}" rx="4" fill="#fff" stroke="${INK}" stroke-width="3.6"/><path d="${[1, 2, 3, 4].map(i => `M${Math.round(151.3 + i * 19.4)} ${y}v${h}`).join("")}" stroke="${INK}" stroke-width="4.4"/>`; return s + `<path d="M154 ${y + h - 4} H246" stroke="#000" stroke-opacity=".13" stroke-width="5"/>`; };

  const svg = () => `<svg class="ba metronome" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <ellipse cx="206" cy="380" rx="146" ry="14" fill="${INK}" opacity=".18"/>
  <g class="ba-hitg"><g class="ba-all"><g class="tt-body">
    <!-- the wind-up key, on the far side -->
    <g class="o3">${tube("M316 236 H352", GOLDD, 9)}<g transform="translate(368 236)"><g class="tt-key">${key}</g></g></g>
    <circle class="d3" cx="334" cy="238" r="8" fill="${INK}"/>
    <!-- springs that boing out when it's beaten -->
    <g class="dd"><g transform="translate(164 58) rotate(-30)"><g class="tt-spring">${spring}</g></g><g transform="translate(240 58) rotate(26)"><g class="tt-spring b">${spring}</g></g></g>
    <!-- the box: a dark side, then the front -->
    <path d="M250 56 H272 L362 326 H330Z" fill="${WOODD}" ${st} stroke-width="10"/><path d="M286 118 L354 324" stroke="#000" stroke-opacity=".18" stroke-width="8"/>
    <path d="${FRONT}" fill="${WOOD}" ${st} stroke-width="10"/>
    <path d="M238 61 H252 L329 321 H300 Q286 180 238 61Z" fill="${WOODD}" opacity=".55"/>
    <path d="M146 70 L78 300" stroke="${WOODL}" stroke-width="7" stroke-linecap="round"/><path d="M75 311 L73 317" stroke="${WOODL}" stroke-width="7" stroke-linecap="round"/>
    <path d="M124 160 Q120 130 134 124 Q146 122 140 142 M98 250 Q104 236 112 250 Q116 268 106 282 M282 262 Q276 284 288 300 M296 250 Q288 280 302 306" fill="none" stroke="${WOODD}" stroke-width="4" stroke-linecap="round"/>
    <!-- the dark slot and the tempo card -->
    <path d="M170 70 H230 L244 178 H156Z" fill="${DARK}" ${st} stroke-width="6"/><path d="M181 74 H219 L226 174 H174Z" fill="${CREAM}"/><path d="M181 74 H219 L220 84 H180Z" fill="#000" opacity=".16"/>
    <path d="${ticks()}" stroke="#6b5a44" stroke-width="3.4" stroke-linecap="round"/>
    <!-- the lid -->
    <path d="M254 32 H284 Q294 32 294 42 V52 Q294 62 284 62 H254Z" fill="${DARK}" ${st} stroke-width="9"/>
    <path d="M158 32 H260 Q270 32 270 42 V52 Q270 62 260 62 H146 L154 52 L148 44Z" fill="${WOODD}" ${st} stroke-width="9"/><path d="M166 41 H238" stroke="${WOODL}" stroke-width="5" stroke-linecap="round"/>
    <g class="o2"><path d="M136 32 H260 Q270 32 270 42 V52 Q270 62 260 62 H136 Q126 62 126 52 V42 Q126 32 136 32Z" fill="${WOODD}" ${st} stroke-width="9"/><path d="M140 41 H238" stroke="${WOODL}" stroke-width="5" stroke-linecap="round"/></g>
    <!-- the base -->
    <path d="M58 360 h40 v14 h-34Z M306 360 h46 l-6 14 h-40Z" fill="${INK}" ${st} stroke-width="4"/>
    <path d="M334 320 H366 Q378 320 378 332 V352 Q378 364 366 364 H334Z" fill="${DARK}" ${st} stroke-width="10"/>
    <rect x="42" y="320" width="306" height="44" rx="13" fill="${WOODD}" ${st} stroke-width="10"/><path d="M47 350 H343 Q342 359 334 359 H56 Q48 359 47 350Z" fill="#000" opacity=".2"/><path d="M60 331 H322" stroke="${WOODL}" stroke-width="5" stroke-linecap="round"/>
    <g transform="translate(66 344)">${screw}</g><circle class="d1" cx="324" cy="344" r="7" fill="${INK}"/><g class="o1" transform="translate(324 344)">${screw}</g>
    <!-- a brass plate -->
    <rect x="128" y="333" width="144" height="22" rx="5" fill="${GOLD}" ${st} stroke-width="4.5"/><text x="200" y="349.5" text-anchor="middle" font-family="Nunito,ui-rounded,system-ui,sans-serif" font-weight="900" font-size="14.5" letter-spacing="1" fill="${INK}">NEVER LATE</text>
    <!-- the nutcracker jaw -->
    <path d="M140 262 H260 L268 322 H132Z" fill="${MAW}" ${st} stroke-width="7"/>
    <path class="tt-tongue" d="M172 316 Q176 290 200 292 Q224 290 228 316Z" fill="${TONGUE}"/>
    ${teeth(264, 17)}
    <g class="tt-jaw"><path d="M170 318 Q166 362 188 364 Q208 364 206 318Z" class="dd" fill="${TONGUE}" ${st} stroke-width="5"/>${teeth(296, 15)}<path d="M136 306 H264 L268 326 Q266 333 258 333 H142 Q134 333 132 326Z" fill="${WOOD}" ${st} stroke-width="6.5"/><path d="M146 313 H232" stroke="${WOODL}" stroke-width="4.5" stroke-linecap="round"/></g>
    <!-- damage on the wood -->
    <path class="d1" d="M252 82 L264 104 L252 116 L272 146" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
    <g class="d1">${plaster(110, 262, -64)}</g>
    <path class="d2" d="M68 318 L92 300 L84 286 L106 268 M140 74 L154 88 L146 100" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
    <g class="d3"><path d="M276 276 L292 262 L300 276 L318 272 L312 290 L322 304 L302 300 L290 312 L286 294Z" fill="${INK}"/><g transform="translate(300 288) rotate(74) scale(.72)"><g class="tt-poke">${spring}</g></g></g>
    <path class="d3" d="M150 326 L162 342 L152 352 L166 364" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- the face -->
    ${eye("l", 147, 206, 34, { lid: .3, tilt: -13, skin: WOOD, px: .1, py: .2 })}${eye("r", 253, 206, 34, { lid: .3, tilt: 13, skin: WOOD, px: -.1, py: .2 })}
    <g class="dd"><circle cx="147" cy="206" r="30" fill="#fff"/><circle cx="253" cy="206" r="30" fill="#fff"/>${xEye(147, 206, 34)}${xEye(253, 206, 34)}</g>
    <g class="tt-bl"><g class="ba-brow">${brow(100, 164, 178, 190, 21)}</g></g><g class="tt-br"><g class="ba-brow">${brow(300, 164, 222, 190, 21)}</g></g>
    <!-- the pendulum, swinging from its brass nose; the hat is the weight -->
    <g class="tt-fling"><g class="tt-arm">
      ${tube("M200 130 V238", STEEL, 8, 1.6, 0)}
      <g class="tt-armtop">${tube("M200 24 V134", STEEL, 8, 1.6, 0)}<circle cx="200" cy="20" r="10" fill="${PINK}" ${st} stroke-width="5.5"/><circle cx="197" cy="17" r="2.6" fill="#fff"/></g>
      <g class="tt-wt"><g class="tt-hat"><path d="M168 114 Q166 72 200 71 Q234 72 232 114Z" fill="${GOLD}" ${st} stroke-width="7"/><path d="M212 76 Q229 82 228 111 H211 Q221 92 212 76Z" fill="#000" opacity=".17"/><path d="M170 100 H230 V113 H169Z" fill="${PINK}"/><path d="M178 94 Q179 82 188 79" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="5" stroke-linecap="round"/>
        <path d="M150 112 Q200 126 250 112 Q254 128 200 130 Q146 128 150 112Z" fill="${GOLD}" ${st} stroke-width="7"/></g></g>
    </g></g>
    <circle cx="200" cy="240" r="21" fill="${GOLD}" ${st} stroke-width="7"/><path d="M213 229 A17 17 0 0 1 190 254 A20 20 0 0 0 213 229Z" fill="#000" opacity=".18"/><circle cx="193" cy="233" r="5" fill="#fff"/>
    <g class="d3">${sweat(318, 176)}</g><g class="d2">${sweat(92, 196, .6)}</g>
    ${sp("d3", 322, 262, 0)}${sp("d2", 134, 56, .7)}
    <!-- tick / tock on the beat, rage steam, smoke at the end -->
    <g class="tt-pops">${word("tt-pop tick", 62, 116, -10, "tick", 27)}${word("tt-pop tock", 340, 116, 10, "tock", 27)}</g>
    <g class="tt-steam"><circle class="ba-smoke" cx="140" cy="34" r="16" fill="#efe9dc" stroke="${INK}" stroke-width="3.5"/><circle class="ba-smoke" cx="266" cy="34" r="14" fill="#efe9dc" stroke="${INK}" stroke-width="3.5" style="animation-delay:.9s"/></g>
    <g class="dd"><circle class="ba-smoke" cx="186" cy="30" r="18" fill="#aaa" style="animation-delay:.3s"/><circle class="ba-smoke" cx="222" cy="34" r="15" fill="#bbb" style="animation-delay:1.1s"/></g>
    <g class="ba-flash"><path d="${FRONT}" fill="#fff"/><rect x="42" y="320" width="336" height="44" rx="13" fill="#fff"/><rect x="124" y="32" width="170" height="30" rx="11" fill="#fff"/></g>
    <g class="tt-shout">${word("tt-sh a", 74, 84, -14, "TICK!", 44)}${word("tt-sh b", 332, 84, 14, "TOCK!", 44)}</g>
  </g></g></g>
  ${fall(1, 324, 344, 312, 385, 500, screw)}
  ${fall(2, 138, 46, 58, 380, -260, `<path d="M-16 -12 H12 L4 12 H-16 Q-22 12 -22 4 V-4 Q-22 -12 -16 -12Z" fill="${WOODD}" ${st} stroke-width="7"/>`)}
  ${fall(3, 368, 236, 366, 372, 340, `<g transform="rotate(78)">${key}</g>`)}
  <g class="ba-fx"></g>
</svg>`;

  const V = "transform-box:view-box;transform-origin";
  const css = `
.ba.metronome .ba-all{animation:none}
/* the beat: the arm waits a hair at each end, then snaps across; the box leans the other way; the jaw clacks */
.ba.metronome{--tk:1.7s}.ba.metronome.rage{--tk:.84s}.ba.metronome.st3{--tk:1.5s}
.ba.metronome .tt-arm{${V}:200px 240px;animation:tt-swing var(--tk) infinite}
@keyframes tt-swing{0%,100%{transform:rotate(-17deg);animation-timing-function:cubic-bezier(.6,0,.3,1)}38%{transform:rotate(18.5deg)}50%{transform:rotate(17deg);animation-timing-function:cubic-bezier(.6,0,.3,1)}88%{transform:rotate(-18.5deg)}}
.ba.metronome.st3 .tt-arm{animation:tt-late 2.6s infinite}
@keyframes tt-late{0%,100%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.6,0,.3,1)}14%{transform:rotate(10deg)}26%{transform:rotate(-3deg)}34%,52%{transform:rotate(24deg);animation-timing-function:cubic-bezier(.6,0,.3,1)}66%{transform:rotate(-20deg)}74%{transform:rotate(-8deg)}84%{transform:rotate(-24deg)}}
.ba.metronome .tt-body{${V}:200px 372px;animation:tt-rock var(--tk) infinite}
@keyframes tt-rock{0%,100%{transform:rotate(.7deg)}24%{transform:rotate(.2deg)}36%{transform:rotate(-1.1deg)}50%{transform:rotate(-.7deg)}74%{transform:rotate(-.2deg)}86%{transform:rotate(1.1deg)}}
.ba.metronome .tt-jaw{animation:tt-clack calc(var(--tk)/2) infinite}
@keyframes tt-clack{0%,52%{transform:none}66%{transform:translateY(7px)}78%{transform:none}84%{transform:translateY(1.5px)}90%,100%{transform:none}}
.ba.metronome .ba-look{animation:tt-look var(--tk) infinite}
@keyframes tt-look{0%,100%{transform:translateX(-6px)}38%,50%{transform:translateX(6px)}88%{transform:translateX(-6px)}}
.ba.metronome.st3 .ba-look{animation-duration:2.6s}
.ba.metronome .tt-hat{${V}:200px 122px;animation:tt-hat var(--tk) infinite}
@keyframes tt-hat{0%,100%{transform:rotate(0)}22%{transform:rotate(-9deg)}42%{transform:rotate(7deg)}50%{transform:rotate(0)}72%{transform:rotate(9deg)}92%{transform:rotate(-7deg)}}
.ba.metronome .tt-key{transform-box:fill-box;transform-origin:center;animation:tt-key 2.6s linear infinite}
@keyframes tt-key{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.2)}}
.ba.metronome.rage .tt-key{animation-duration:1s}
/* wood doesn't squash: it tips on to a corner of its base and clatters down */
.ba.metronome.hit .ba-hitg{transform-origin:calc(200px - var(--hd,1)*150px) 372px;animation:tt-knock .78s}
@keyframes tt-knock{0%{transform:rotate(var(--tilt,0deg))}14%{transform:translateX(calc(var(--hd,1)*-10px*var(--hs,1))) rotate(calc(var(--hd,1)*-8deg*var(--hs,1)));animation-timing-function:cubic-bezier(.5,0,.9,.6)}36%{transform:rotate(0);animation-timing-function:cubic-bezier(.1,.6,.4,1)}48%{transform:rotate(calc(var(--hd,1)*-3deg*var(--hs,1)));animation-timing-function:cubic-bezier(.6,0,.9,.6)}62%{transform:rotate(0)}71%{transform:rotate(calc(var(--hd,1)*-1.2deg))}80%{transform:rotate(0)}100%{transform:rotate(var(--tilt,0deg))}}
.ba.metronome .tt-fling{${V}:200px 240px}
.ba.metronome.hit .tt-fling{animation:tt-fling .78s cubic-bezier(.3,.4,.4,1)}
@keyframes tt-fling{16%{transform:rotate(calc(var(--hd,1)*30deg*var(--hs,1)))}38%{transform:rotate(calc(var(--hd,1)*-22deg*var(--hs,1)))}58%{transform:rotate(calc(var(--hd,1)*13deg))}78%{transform:rotate(calc(var(--hd,1)*-6deg))}}
.ba.metronome.st3.hit .tt-fling{animation-name:tt-round}
@keyframes tt-round{0%{transform:rotate(0)}72%{transform:rotate(calc(var(--hd,1)*380deg))}88%{transform:rotate(calc(var(--hd,1)*352deg))}100%{transform:rotate(calc(var(--hd,1)*360deg))}}
.ba.metronome.hit .tt-jaw{animation:tt-chatter .78s}
@keyframes tt-chatter{14%{transform:translateY(16px)}30%{transform:none}42%{transform:translateY(9px)}54%{transform:none}64%{transform:translateY(5px)}74%{transform:none}}
/* the taunt: rocking from corner to corner on the beat */
.ba.metronome.taunt .ba-hitg{animation:tt-stomp 1.02s}
@keyframes tt-stomp{0%{transform:none;animation-timing-function:ease-out}10%{transform:rotate(3deg)}28%{transform:translate(-14px,-16px) rotate(-9deg);animation-timing-function:cubic-bezier(.5,0,.9,.6)}42%{transform:none;animation-timing-function:cubic-bezier(.1,.6,.4,1)}64%{transform:translate(14px,-16px) rotate(9deg);animation-timing-function:cubic-bezier(.5,0,.9,.6)}80%{transform:none}87%{transform:rotate(-1.4deg)}94%,100%{transform:none}}
.ba.metronome.taunt .tt-fling{animation:tt-whack 1.02s cubic-bezier(.5,0,.3,1)}
@keyframes tt-whack{10%{transform:rotate(-12deg)}30%{transform:rotate(34deg)}44%{transform:rotate(18deg)}66%{transform:rotate(-34deg)}82%{transform:rotate(-10deg)}92%{transform:rotate(5deg)}}
.ba.metronome.taunt .tt-jaw{animation:tt-yell 1.02s}
@keyframes tt-yell{8%{transform:none}18%,34%{transform:translateY(24px)}43%,50%{transform:none}58%,72%{transform:translateY(24px)}81%{transform:none}87%{transform:translateY(5px)}}
.ba.metronome .tt-armtop{${V}:200px 132px;transition:transform .5s cubic-bezier(.3,1.6,.5,1)}
.ba.metronome.st3 .tt-armtop{transform:rotate(34deg)}
.ba.metronome .tt-wt{transition:transform .6s cubic-bezier(.6,0,.6,1.3)}
.ba.metronome.st2 .tt-wt{transform:translateY(66px)}
.ba.metronome .tt-poke{animation:tt-poke .9s ease-in-out infinite}
@keyframes tt-poke{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(10deg) scaleY(1.08)}}
.ba.metronome .tt-bl,.ba.metronome .tt-br{transition:transform .4s}
.ba.metronome .tt-bl{${V}:178px 190px}.ba.metronome .tt-br{${V}:222px 190px}
.ba.metronome.rage .tt-bl{transform:translateY(5px) rotate(7deg)}.ba.metronome.rage .tt-br{transform:translateY(5px) rotate(-7deg)}
.ba.metronome.st3 .tt-br{transform:translateY(-12px) rotate(16deg)}
.ba.metronome .tt-steam{opacity:0;transition:opacity .4s}.ba.metronome.rage .tt-steam{opacity:1}
.ba.metronome.dead{--tilt:0deg}
.ba.metronome.dead .tt-steam,.ba.metronome.dead .tt-pops,.ba.metronome.taunt .tt-pops,.ba.metronome .tt-shout{opacity:0}
.ba.metronome.taunt .tt-shout{opacity:1}
.ba.metronome .tt-sh{transform-box:fill-box;transform-origin:center;opacity:0}
.ba.metronome.taunt .tt-sh{animation:tt-shout .52s ease-out .16s both}.ba.metronome.taunt .tt-sh.b{animation-delay:.5s}
@keyframes tt-shout{0%{transform:scale(.2);opacity:0}22%{transform:scale(1.2);opacity:1}40%{transform:scale(1)}78%{opacity:1}100%{transform:translateY(-8px);opacity:0}}
.ba.metronome .tt-pop{transform-box:fill-box;transform-origin:center;opacity:0;animation:tt-pop var(--tk) ease-out infinite;animation-delay:calc(var(--tk)*-.16)}
.ba.metronome .tt-pop.tock{animation-delay:calc(var(--tk)*-.66)}
.ba.metronome.st3 .tt-pop{opacity:0;animation:none}
@keyframes tt-pop{0%{opacity:0;transform:scale(.5)}7%{opacity:1;transform:scale(1.18)}14%,26%{opacity:1;transform:none}40%,100%{opacity:0;transform:translateY(-10px)}}
/* beaten: it stops, teeters, thumps back down, and everything it had wound up lets go */
.ba.metronome.dead .tt-body,.ba.metronome.dead .ba-look,.ba.metronome.dead .tt-hat{animation:none}
.ba.metronome.dead .ba-hitg{animation:tt-teeter 1.5s forwards;transform-origin:330px 372px}
@keyframes tt-teeter{0%{transform:none}16%{transform:rotate(7deg)}30%{transform:rotate(8.5deg);animation-timing-function:cubic-bezier(.6,0,.9,.5)}46%{transform:none}56%{transform:rotate(3deg);animation-timing-function:cubic-bezier(.6,0,.9,.5)}66%{transform:none}100%{transform:none}}
.ba.metronome.dead .tt-arm{animation:tt-flop 1.3s .55s both}
@keyframes tt-flop{0%{transform:rotate(0);animation-timing-function:cubic-bezier(.6,0,.9,.6)}40%{transform:rotate(-104deg);animation-timing-function:ease-out}56%{transform:rotate(-82deg);animation-timing-function:ease-in}70%{transform:rotate(-100deg);animation-timing-function:ease-out}84%{transform:rotate(-92deg)}100%{transform:rotate(-97deg)}}
.ba.metronome.dead .tt-armtop{transform:rotate(12deg);transition-delay:.9s}
.ba.metronome.dead .tt-jaw{animation:tt-drop .7s .5s cubic-bezier(.4,0,.6,1.6) both}
@keyframes tt-drop{to{transform:translateY(20px) rotate(2deg)}}
.ba.metronome .tt-jaw{${V}:140px 320px}
.ba.metronome .tt-spring{transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(0)}
.ba.metronome.dead .tt-spring{animation:tt-boing 1.2s .55s cubic-bezier(.3,0,.4,1) forwards}.ba.metronome.dead .tt-spring.b{animation-delay:.72s}
@keyframes tt-boing{0%{transform:scaleY(0)}28%{transform:scaleY(1.5) rotate(4deg)}46%{transform:scaleY(.7) rotate(-6deg)}62%{transform:scaleY(1.22) rotate(4deg)}78%{transform:scaleY(.9) rotate(-2deg)}100%{transform:none}}
.ba.metronome.dead .tt-bl{transform:translateY(-14px) rotate(-26deg)}.ba.metronome.dead .tt-br{transform:translateY(-14px) rotate(26deg)}
@media (prefers-reduced-motion:reduce){.ba.metronome.dead .tt-arm{transform:rotate(-97deg)}.ba.metronome.dead .tt-jaw{transform:translateY(20px)}.ba.metronome.dead .tt-spring{transform:none}}
`;
  BossArt.register("metronome", { name: "Tick-Tock", svg, css, ms: { hit: 800, taunt: 1040 } });
})();
