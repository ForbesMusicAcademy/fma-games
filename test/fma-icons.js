/* FMA icons, drawn in the games' own style: a thick ink outline and flat brand colours, like the characters,
   the bosses and the diamond. They stand in for the emojis the games used to show (Dave, 15 Dec 2026: emojis
   read as AI-made).
     FMAIcon("guitar")       an <svg> string, sized by CSS (1em by default)
     FMAIcon("guitar", 40)   the same at 40px
     FMAIcon.uri("guitar")   a data: URL, for an <img> or a canvas
     <i data-ic="guitar"></i> in a page is swapped for the icon when the page loads
     FMAIcon.names           every icon there is
   Shared with the band class rig (Group Guitar Rig/shared/fma-icons.js is a copy). */
(function () {
  const C = { K: "#26211F", Y: "#FFB805", L: "#FFDF7A", S: "#8ECAE6", D: "#5DA9D4", P: "#D8EFFA", M: "#CD499D", N: "#E7A6D0",
    W: "#FFFFFF", G: "#7CC36B", E: "#3E9A57", R: "#E8433F", O: "#FF8A3D", B: "#B07A45", A: "#CFC8BA", F: "#F4C9A0", U: "#9B7BC8", T: "#5A534C" };
  const I = {
    /* ---- badges ---- */
    fist: `<path d="M14 30v-6a6 6 0 0 1 12 0v-3a6 6 0 0 1 12 0v1a6 6 0 0 1 12 0v4a6 6 0 0 1 4 6v8c0 12-8 20-20 20h-2c-10 0-18-8-18-18z" fill="{L}"/><path d="M26 24v6M38 22v8M50 26v6" stroke-width="3"/><path d="M14 34h16a6 6 0 0 1 0 12h-8" fill="{L}"/>`,
    guitar: `<g transform="rotate(38 32 32)"><rect x="29" y="2" width="6" height="30" fill="{B}"/><path d="M29 12h6M29 19h6M29 26h6" stroke-width="2"/><rect x="26.5" y="-2" width="11" height="9" rx="2.5" fill="{T}"/><path d="M32 29c-9 0-13 5-11 10-6 2-8 8-5 13 5 7 27 7 32 0 3-5 1-11-5-13 2-5-2-10-11-10z" fill="{Y}"/><circle cx="32" cy="42" r="4.5" fill="{K}"/><path d="M26 54h12" stroke-width="4"/></g>`,
    bolt: `<path d="M37 3 13 36h15l-5 25 28-36H35z" fill="{Y}"/><path d="M51 25 23 61 30 34 38 30H28L35 25z" fill="{K}" opacity=".17" stroke="none"/><path d="M31 17 21 31" stroke="{W}" stroke-width="3"/>`,

    /* ---- Song Packs ---- */
    sprout: `<path d="M32 52V30" stroke-width="4"/><path d="M32 34C31 22 22 15 9 17c0 13 10 19 23 17z" fill="{G}"/><path d="M32 29c0-11 9-17 22-15 0 12-9 17-22 15z" fill="{E}"/><path d="M12 58c3-7 37-7 40 0z" fill="{B}"/>`,
    compass: `<circle cx="32" cy="32" r="26" fill="{D}"/><circle cx="32" cy="32" r="19" fill="{W}"/><path d="M32 12l7 20H25z" fill="{R}"/><path d="M32 52l-7-20h14z" fill="{S}"/><circle cx="32" cy="32" r="3" fill="{K}"/>`,
    bridge: `<path d="M4 58c5-3 9 3 14 0s9 3 14 0 9 3 14 0 9 3 14 0" stroke="{D}" stroke-width="4"/><path d="M14 8h7v45h-7zM43 8h7v45h-7z" fill="{R}"/><path d="M17.5 11Q32 38 46.5 11M17.5 11Q12 24 3 30M46.5 11Q52 24 61 30" stroke-width="3"/><path d="M25 22v14M32 25v11M39 22v14" stroke-width="2.2"/><path d="M3 36h58v7H3z" fill="{Y}"/>`,
    arrows: `<path d="M6 16h32V8l18 14-18 14v-8H6z" fill="{Y}"/><path d="M58 36H26v-8L8 42l18 14v-8h32z" fill="{S}"/>`,
    strings: `<path d="M12 3h40v58H12z" fill="{B}"/><path d="M44 3h8v58h-8z" fill="{K}" opacity=".17" stroke="none"/><path d="M12 21h40M12 41h40" stroke="{A}" stroke-width="4"/><circle cx="26.5" cy="31" r="3" fill="{W}" stroke="none"/><path d="M20 3v58" stroke="{W}" stroke-width="4"/><path d="M32 3v58" stroke="{W}" stroke-width="3"/><path d="M43 3v58" stroke="{W}" stroke-width="2"/><path d="M12 3h40v58H12z"/><circle cx="32" cy="31" r="6" fill="{M}" stroke-width="3"/>`,
    target: `<circle cx="30" cy="34" r="25" fill="{W}"/><circle cx="30" cy="34" r="17" fill="{M}"/><circle cx="30" cy="34" r="9" fill="{W}"/><circle cx="30" cy="34" r="3" fill="{K}"/><path d="M30 34 55 9" stroke-width="4"/><path d="M47 7h9v9" stroke-width="4"/>`,
    neck: `<rect x="3" y="22" width="58" height="20" rx="3" fill="{B}"/><path d="M15 22v20M27 22v20M38 22v20M48 22v20M57 22v20" stroke="{A}" stroke-width="2.5"/><circle cx="21" cy="32" r="2.5" fill="{W}" stroke="none"/><circle cx="43" cy="32" r="2.5" fill="{W}" stroke="none"/><path d="M3 27h58M3 32h58M3 37h58" stroke="{L}" stroke-width="1.2"/><rect x="3" y="22" width="58" height="20" rx="3"/>`,
    record: `<circle cx="32" cy="32" r="27" fill="{K}"/><circle cx="32" cy="32" r="20" stroke="{T}" stroke-width="2"/><circle cx="32" cy="32" r="15" stroke="{T}" stroke-width="2"/><circle cx="32" cy="32" r="9" fill="{M}" stroke="none"/><circle cx="32" cy="32" r="2" fill="{K}" stroke="none"/><path d="M17 17a21 21 0 0 1 12-6" stroke="{W}" stroke-width="2.5"/>`,
    pick: `<path d="M32 59C18 45 9 31 9 19c0-9 11-14 23-14s23 5 23 14c0 12-9 26-23 40z" fill="{Y}"/><path d="M42 6c9 2 13 7 13 13 0 12-9 26-23 40 10-18 15-36 10-53z" fill="{K}" opacity=".17" stroke="none"/><path d="M17 19c1-5 6-8 13-8" stroke="{W}" stroke-width="3.5"/>`,
    pumpkin: `<path d="M32 17c-6-5-25-3-25 19 0 16 12 21 25 21s25-5 25-21c0-22-19-24-25-19z" fill="{O}"/><path d="M44 14c10 0 13 10 13 22 0 16-12 21-25 21q-8 0-14-3 24 2 28-14 2-14-2-26z" fill="{K}" opacity=".17" stroke="none"/><path d="M32 17c-7 5-9 34 0 40M32 17c7 5 9 34 0 40" stroke-width="3"/><path d="M32 18c0-6 2-10 7-12" stroke-width="5"/>`,
    tree: `<rect x="27" y="50" width="10" height="10" fill="{B}"/><path d="M32 9 13 31h8L8 51h48L43 31h8z" fill="{E}"/><circle cx="24" cy="40" r="3" fill="{R}"/><circle cx="40" cy="44" r="3" fill="{Y}"/><circle cx="34" cy="28" r="3" fill="{S}"/><path d="M32 2l3 6 6.5.8-4.7 4.5 1.2 6.4L32 16.6l-6 3.1 1.2-6.4-4.7-4.5L29 8z" fill="{Y}" stroke-width="2.5"/>`,
    santahat: `<path d="M8 46C13 25 25 11 41 11c11 0 16 9 13 20" fill="{R}"/><circle cx="54" cy="33" r="6.5" fill="{W}"/><rect x="4" y="43" width="50" height="13" rx="6.5" fill="{W}"/>`,

    /* ---- Riff Lab ---- */
    note: `<path d="M30 48V8c8 2 17 7 17 17-3-4-8-6-17-7" fill="{K}" stroke-width="3"/><ellipse cx="21" cy="48" rx="11" ry="8" transform="rotate(-20 21 48)" fill="{S}"/>`,
    mute: `<path d="M6 24h11l15-13v42L17 40H6z" fill="{W}"/><path d="M41 24l15 16M56 24 41 40" stroke-width="5"/>`,
    slide: `<rect x="3" y="32" width="58" height="15" rx="3" fill="{B}"/><path d="M18 32v15M32 32v15M46 32v15" stroke="{A}" stroke-width="2.5"/><rect x="3" y="32" width="58" height="15" rx="3"/><path d="M10 24c10-10 30-11 42-3" stroke-width="4.5"/><path d="M44 13l10 8-12 4" stroke-width="4.5"/>`,
    hammer: `<g transform="rotate(-30 32 32)"><rect x="28" y="22" width="9" height="40" rx="3" fill="{B}"/><path d="M10 8h38l9 5v11H10z" fill="{A}"/><path d="M48 8v16" stroke-width="2.5"/></g>`,
    hook: `<path d="M39 8v28c0 11-7 18-16 18s-15-7-15-16" stroke-width="9"/><path d="M39 8v28c0 11-7 18-16 18s-15-7-15-16" stroke="{A}" stroke-width="4"/><path d="M5 40l3-12 9 9z" fill="{A}"/><circle cx="39" cy="8" r="5" fill="{W}"/>`,
    moon: `<path d="M40 6A27 27 0 1 0 58 44 21 21 0 0 1 40 6z" fill="{L}"/><path d="M58 44A27 27 0 0 1 14 50q22 8 32-3z" fill="{K}" opacity=".17" stroke="none"/><circle cx="20" cy="27" r="4" fill="{Y}" stroke-width="2"/><circle cx="29" cy="44" r="3" fill="{Y}" stroke-width="2"/>`,
    wave: `<path d="M4 32c5-12 9-12 14 0s9 12 14 0 9-12 14 0 9 12 14 0" stroke-width="11"/><path d="M4 32c5-12 9-12 14 0s9 12 14 0 9-12 14 0 9 12 14 0" stroke="{M}" stroke-width="5"/>`,
    fire: `<path d="M32 3c4 11 19 17 19 35a19 19 0 0 1-38 0c0-9 4-15 9-19 0 7 2 11 6 13 0-11 0-21 4-29z" fill="{O}"/><path d="M39 14c5 6 12 12 12 24a19 19 0 0 1-24 18q18-6 17-22 0-10-5-20z" fill="{K}" opacity=".17" stroke="none"/><path d="M32 31c4 6 10 9 10 16a10 10 0 0 1-20 0c0-7 6-9 10-16z" fill="{L}"/>`,
    crown: `<path d="M7 22l13 12 12-21 12 21 13-12-4 31H11z" fill="{Y}"/><path d="M57 22 53 53H11l1-6q34 2 35-14z" fill="{K}" opacity=".17" stroke="none"/><path d="M11.5 45h41" stroke-width="3"/><circle cx="32" cy="37" r="3.5" fill="{M}" stroke-width="2"/><circle cx="7" cy="20" r="3.5" fill="{R}" stroke-width="2.5"/><circle cx="32" cy="11" r="4" fill="{R}" stroke-width="2.5"/><circle cx="57" cy="20" r="3.5" fill="{R}" stroke-width="2.5"/>`,

    /* ---- Groove Lab ---- */
    bricks: `<rect x="5" y="11" width="54" height="42" rx="2" fill="#D9684A"/><path d="M5 25h54M5 39h54M23 11v14M43 11v14M13 25v14M33 25v14M53 25v14M23 39v14M43 39v14" stroke-width="2.5"/>`,
    train: `<rect x="5" y="22" width="34" height="22" rx="3" fill="{R}"/><rect x="33" y="10" width="22" height="34" rx="3" fill="{R}"/><rect x="38" y="15" width="12" height="11" rx="1.5" fill="{P}"/><rect x="11" y="12" width="9" height="10" fill="{T}"/><path d="M3 55h58" stroke-width="3"/><circle cx="15" cy="47" r="6" fill="{K}"/><circle cx="30" cy="47" r="6" fill="{K}"/><circle cx="46" cy="47" r="6" fill="{K}"/>`,
    key: `<path d="M29 27h29v9h-6v9h-7v-9h-4v6h-7v-6h-5z" fill="{Y}"/><circle cx="18" cy="31" r="13" fill="{Y}"/><circle cx="16" cy="31" r="4" fill="{W}" stroke-width="2.5"/>`,
    hat: `<path d="M3 40c9 9 49 9 58 0-6 4-12 3-15 3l-2-22c-1-7-7-9-12-5-5-4-11-2-12 5l-2 22c-3 0-9 1-15-3z" fill="#C79A55"/><path d="M18 36c9 3 19 3 28 0" stroke="{K}" stroke-width="5"/><path d="M18 36c9 3 19 3 28 0" stroke="{M}" stroke-width="2"/>`,
    disco: `<path d="M32 2v10" stroke-width="3"/><circle cx="32" cy="37" r="24" fill="{P}"/><path d="M8 37h48M12 25h40M12 49h40" stroke-width="2"/><path d="M32 13c-11 7-11 41 0 48M32 13c11 7 11 41 0 48" stroke-width="2"/><path d="M21 19h8v6h-8zM35 28h7v8h-7z" fill="{W}" stroke="none"/><path d="M12 49h40" stroke-width="2"/><circle cx="32" cy="37" r="24"/>`,
    headphones: `<path d="M12 40v-8a20 20 0 0 1 40 0v8" stroke-width="9"/><path d="M12 40v-8a20 20 0 0 1 40 0v8" stroke="{S}" stroke-width="3"/><rect x="5" y="34" width="15" height="24" rx="6" fill="{M}"/><rect x="44" y="34" width="15" height="24" rx="6" fill="{M}"/><path d="M14 34q6 1 6 6v12q0 6-6 6zM53 34q6 1 6 6v12q0 6-6 6z" fill="{K}" opacity=".17" stroke="none"/>`,
    steps: `<path d="M5 45V27c0-3 3-5 6-3l9 5c4 2 8 1 10-3l3-5c3 5 9 9 17 11 6 2 10 6 10 11v2z" fill="{U}"/><rect x="4" y="44" width="56" height="9" rx="4" fill="{W}"/><path d="M24 31l4-5M30 34l4-5M36 37l4-5" stroke="{W}" stroke-width="2.5"/>`,
    palm: `<path d="M9 60c4-10 42-10 46 0z" fill="{L}"/><path d="M27 55c3-12 3-22 0-32h7c4 11 4 21 2 32z" fill="{B}" stroke-width="3"/><path d="M29 34h7M29 43h7" stroke-width="2"/><path d="M31 23C24 12 11 11 4 22c9-3 15 0 18 7 1-3 4-5 9-6z" fill="{G}" stroke-width="3"/><path d="M31 23c5-12 20-14 28-3-9-2-15 2-17 8-2-3-6-5-11-5z" fill="{G}" stroke-width="3"/><path d="M31 23C27 12 32 4 42 3c-3 5-1 9 2 12-5 0-10 3-13 8z" fill="{E}" stroke-width="3"/><path d="M31 23C31 13 24 6 14 6c4 4 4 7 3 10 5 0 10 2 14 7z" fill="{E}" stroke-width="3"/><circle cx="29" cy="26" r="3.5" fill="{B}" stroke-width="2.5"/><circle cx="36" cy="26" r="3.5" fill="{B}" stroke-width="2.5"/>`,
    sax: `<path d="M10 9c7-3 13-1 13 7v22c0 7 3 12 9 12s8-4 8-10c0-5-2-9-5-14l25-6c0 6-6 9-7 15-2 12-6 25-21 25-13 0-20-9-20-22V17c0-2-1-3-3-2z" fill="{Y}"/><path d="M60 20c0 6-6 9-7 15-2 12-6 25-21 25-8 0-14-4-17-10 22 12 32-8 33-27z" fill="{K}" opacity=".17" stroke="none"/><ellipse cx="47.5" cy="23" rx="13" ry="4" transform="rotate(-13 47.5 23)" fill="{L}" stroke-width="3"/><path d="M4 12l6-3 1 6" stroke-width="5"/><path d="M27 20v18" stroke-width="2.5"/><circle cx="17.5" cy="23" r="2.5" fill="{W}" stroke-width="2"/><circle cx="17.5" cy="32" r="2.5" fill="{W}" stroke-width="2"/><circle cx="18.5" cy="41" r="2.5" fill="{W}" stroke-width="2"/>`,

    /* ---- Guitar Road ---- */
    brain: `<path d="M32 12c-4-6-14-6-16 2-8 0-12 8-8 14-6 4-4 14 4 16 0 8 10 10 14 6 2 2 4 2 6 0z" fill="{N}"/><path d="M32 12c4-6 14-6 16 2 8 0 12 8 8 14 6 4 4 14-4 16 0 8-10 10-14 6-2 2-4 2-6 0z" fill="{N}"/><path d="M32 12v38M19 25c4 0 7 3 7 7M45 25c-4 0-7 3-7 7M17 39c4-2 9 0 9 4M47 39c-4-2-9 0-9 4" stroke-width="2.5"/>`,
    drum: `<path d="M10 26v19c0 6 10 10 22 10s22-4 22-10V26" fill="{R}"/><path d="M10 33l11 20M21 34l7 20M54 33 43 53M43 34l-7 20" stroke="{W}" stroke-width="2"/><path d="M10 26v19c0 6 10 10 22 10s22-4 22-10V26"/><ellipse cx="32" cy="26" rx="22" ry="8" fill="{W}"/><path d="M8 6l22 18M56 6 34 24" stroke-width="4.5"/><circle cx="8" cy="6" r="2.5" fill="{K}"/><circle cx="56" cy="6" r="2.5" fill="{K}"/>`,
    cards: `<rect x="7" y="13" width="28" height="40" rx="4" transform="rotate(-12 21 33)" fill="{S}"/><g transform="rotate(10 42 31)"><rect x="28" y="11" width="28" height="40" rx="4" fill="{W}"/><path d="M37 26a5.5 5.5 0 1 1 8 5c-2 1-3 2-3 5" stroke-width="3.5"/><circle cx="42" cy="42" r="1" fill="{K}" stroke-width="3"/></g>`,
    hand: `<path d="M18 36V20a4 4 0 0 1 8 0v10V12a4 4 0 0 1 8 0v18V15a4 4 0 0 1 8 0v17-5a4 4 0 0 1 8 0v15c0 13-8 20-17 20h-2c-7 0-11-3-15-9L8 41a4 4 0 0 1 6-5z" fill="{L}"/>`,
    chord: `<rect x="13" y="8" width="38" height="50" rx="2" fill="{W}"/><path d="M13 20h38M13 32h38M13 44h38M20.6 8v50M28.2 8v50M35.8 8v50M43.4 8v50" stroke-width="2"/><rect x="13" y="8" width="38" height="50" rx="2"/><path d="M13 8h38" stroke-width="6"/><circle cx="28.2" cy="26" r="4" fill="{M}" stroke-width="2.5"/><circle cx="35.8" cy="38" r="4" fill="{M}" stroke-width="2.5"/><circle cx="43.4" cy="38" r="4" fill="{M}" stroke-width="2.5"/>`,
    controller: `<path d="M18 17h28c8 0 12 6 14 16s0 21-8 21c-6 0-8-8-12-8H24c-4 0-6 8-12 8-8 0-10-11-8-21s6-16 14-16z" fill="{S}"/><path d="M18 27v12M12 33h12" stroke-width="4"/><circle cx="43" cy="29" r="3.5" fill="{M}" stroke-width="2.5"/><circle cx="50" cy="36" r="3.5" fill="{Y}" stroke-width="2.5"/>`,
    apple: `<path d="M32 20c-6-6-23-4-23 14 0 14 10 25 16 25 3 0 5-2 7-2s4 2 7 2c6 0 16-11 16-25 0-18-17-20-23-14z" fill="{R}"/><path d="M46 17c6 2 9 7 9 17 0 14-10 25-16 25-3 0-5-2-7-2q16-8 16-24 0-10-2-16z" fill="{K}" opacity=".17" stroke="none"/><path d="M32 20c0-6 2-10 6-13" stroke-width="3.5"/><path d="M35 14c4-8 12-9 17-6-4 7-11 9-17 6z" fill="{G}" stroke-width="2.5"/><path d="M17 31c1-4 4-6 7-6" stroke="{W}" stroke-width="3"/>`,
    chest: `<path d="M7 29c0-11 9-17 25-17s25 6 25 17z" fill="{B}"/><rect x="7" y="29" width="50" height="26" rx="2" fill="{B}"/><path d="M17 13v42M47 13v42" stroke="{Y}" stroke-width="5"/><path d="M7 29h50" stroke-width="3"/><path d="M7 29c0-11 9-17 25-17s25 6 25 17v26H7z"/><rect x="27" y="25" width="10" height="13" rx="2" fill="{Y}" stroke-width="3"/>`,
    tent: `<path d="M32 9 5 55h54z" fill="{Y}"/><path d="M32 9 59 55H46z" fill="{K}" opacity=".17" stroke="none"/><path d="M32 25 21 55h22z" fill="{T}"/><path d="M32 9v-5M2 55h60" stroke-width="3.5"/><path d="M32 4l9 3.5-9 3.500z" fill="{M}" stroke-width="2.5"/>`,
    gradcap: `<path d="M16 30v13c0 4 8 8 16 8s16-4 16-8V30l-16 7z" fill="{T}"/><path d="M3 24 32 12l29 12-29 12z" fill="{T}"/><path d="M53 27v16" stroke-width="2.5"/><circle cx="53" cy="45" r="3.5" fill="{Y}" stroke-width="2.5"/>`,
    sun: `<path d="M32 4v8M32 52v8M4 32h8M52 32h8M12 12l6 6M46 46l6 6M12 52l6-6M46 18l6-6" stroke-width="4"/><circle cx="32" cy="32" r="13" fill="{Y}"/>`,
    rain: `<path d="M18 40a10 10 0 0 1-1-20 14 14 0 0 1 27-3 11 11 0 0 1 3 23z" fill="{A}"/><path d="M20 47l-3 8M32 47l-3 8M44 47l-3 8" stroke="{D}" stroke-width="4"/>`,
    loud: `<path d="M32 3l6 14 14-6-5 14 14 7-14 6 5 14-14-6-6 14-6-14-14 6 5-14-14-6 14-7-5-14 14 6z" fill="{Y}"/><path d="M32 18l3 8 8-3-3 8 7 3-7 3 3 8-8-3-3 8-3-8-8 3 3-8-7-3 7-3-3-8 8 3z" fill="{O}" stroke-width="2"/>`,
    feather: `<path d="M53 5C32 7 15 22 12 47l5 5c25-3 40-19 42-40z" fill="{P}"/><path d="M6 59 44 20M24 38l-4-11M31 31l-3-12M38 24l-1-10M30 42l-10 1M37 35l-11 1M44 28l-10 1" stroke-width="2.5"/>`,

    /* ---- Note Quiz topics ---- */
    dice: `<rect x="9" y="9" width="46" height="46" rx="10" fill="{W}"/><circle cx="21" cy="21" r="3.5" fill="{K}" stroke="none"/><circle cx="43" cy="21" r="3.5" fill="{K}" stroke="none"/><circle cx="32" cy="32" r="3.5" fill="{M}" stroke="none"/><circle cx="21" cy="43" r="3.5" fill="{K}" stroke="none"/><circle cx="43" cy="43" r="3.5" fill="{K}" stroke="none"/>`,
    notes: `<path d="M22 46V15l30-7v32" stroke-width="5"/><path d="M22 15l30-7v8l-30 7z" fill="{K}" stroke-width="2"/><ellipse cx="15" cy="46" rx="8.5" ry="6.5" transform="rotate(-15 15 46)" fill="{M}"/><ellipse cx="45" cy="40" rx="8.5" ry="6.5" transform="rotate(-15 45 40)" fill="{M}"/>`,
    roo: `<path d="M41 6c-1 4-1 7 1 9-5 3-7 7-7 11-9-2-17 3-19 13L3 55c7 0 13-3 17-7 2 6 9 8 15 8h11l-5-5h-4c2-6 2-12 0-16 4-4 6-9 6-15 5 0 9-2 10-5-2-2-6-4-10-4 0-4-1-6-2-6z" fill="#C8834A"/><path d="M41 6l-4 7" stroke-width="2.5"/><circle cx="49" cy="15" r="1.8" fill="{K}" stroke="none"/><path d="M38 33l6 6" stroke-width="3"/>`,
    paw: `<path d="M32 33c-9 0-17 9-17 17 0 6 5 9 10 8 3 0 5-2 7-2s4 2 7 2c5 1 10-2 10-8 0-8-8-17-17-17z" fill="{B}"/><ellipse cx="12" cy="31" rx="6" ry="8" transform="rotate(-20 12 31)" fill="{B}"/><ellipse cx="24" cy="15" rx="6" ry="8.5" transform="rotate(-8 24 15)" fill="{B}"/><ellipse cx="40" cy="15" rx="6" ry="8.5" transform="rotate(8 40 15)" fill="{B}"/><ellipse cx="52" cy="31" rx="6" ry="8" transform="rotate(20 52 31)" fill="{B}"/>`,
    flask: `<path d="M26 6v18L10 51c-2 5 0 8 5 8h34c5 0 7-3 5-8L38 24V6" fill="{W}"/><path d="M15.4 42h33.2l5.6 9.3c2 4 0 7.7-5 7.7H15c-5 0-7-3.7-5-7.7z" fill="{G}"/><path d="M26 6v18L10 51c-2 5 0 8 5 8h34c5 0 7-3 5-8L38 24V6"/><path d="M22 6h20" stroke-width="4"/><circle cx="27" cy="50" r="3" fill="{W}" stroke-width="2"/><circle cx="37" cy="33" r="2.5" fill="{P}" stroke-width="2"/>`,
    rocket: `<path d="M21 31 10 43v9l11-7zM43 31l11 12v9l-11-7z" fill="{M}"/><path d="M26 46c0 6 6 14 6 14s6-8 6-14z" fill="{Y}"/><path d="M32 4c10 8 14 21 12 35l-3 7H23l-3-7C18 25 22 12 32 4z" fill="{W}"/><path d="M32 4c10 8 14 21 12 35l-3 7h-7q8-20-2-42z" fill="{K}" opacity=".17" stroke="none"/><circle cx="32" cy="23" r="5.5" fill="{S}"/>`,
    globe: `<circle cx="32" cy="32" r="27" fill="{S}"/><path d="M17 12c6 2 5 8 11 10s2 10-4 10-8 6-6 12c-7-4-11-12-11-20 2-6 5-10 10-12zM41 9c4 4 13 6 15 15-7 0-9 4-13 2s-6-9-2-17zM41 38c7-2 13 0 13 4s-6 11-11 13c-2-6-6-10-2-17z" fill="{G}" stroke-width="2.5"/><circle cx="32" cy="32" r="27"/>`,
    divide: `<rect x="7" y="7" width="50" height="50" rx="11" fill="{Y}"/><path d="M18 32h28" stroke-width="5"/><circle cx="32" cy="20" r="3.5" fill="{K}"/><circle cx="32" cy="44" r="3.5" fill="{K}"/>`,
    books: `<rect x="7" y="14" width="13" height="42" rx="2" fill="{M}"/><rect x="20" y="8" width="13" height="48" rx="2" fill="{S}"/><g transform="rotate(16 48 56)"><rect x="35" y="16" width="13" height="40" rx="2" fill="{Y}"/><path d="M35 24h13M35 48h13" stroke-width="2.5"/></g><path d="M7 22h13M7 48h13M20 16h13M20 48h13" stroke-width="2.5"/><path d="M3 57h58" stroke-width="3.5"/>`,

    /* ---- Adventure ---- */
    map: `<path d="M5 14l17-6 20 6 17-6v42l-17 6-20-6-17 6z" fill="{L}"/><path d="M22 8v42M42 14v42" stroke-width="2.5"/><path d="M12 42c6-2 6-10 14-12s10 4 18-2" stroke="{M}" stroke-width="3" stroke-dasharray="1 6"/><path d="M45 21l7 7M52 21l-7 7" stroke="{R}" stroke-width="4"/>`,
    fork: `<path d="M24 5v22c0 7 3 11 8 11s8-4 8-11V5" stroke-width="10"/><path d="M24 5v22c0 7 3 11 8 11s8-4 8-11V5" stroke="{A}" stroke-width="4.5"/><path d="M32 38v20" stroke-width="10"/><path d="M32 38v20" stroke="{A}" stroke-width="4.5"/><path d="M12 10c-3 4-3 10 0 14M52 10c3 4 3 10 0 14" stroke="{D}" stroke-width="3"/>`,
    boss: `<path d="M10 4l15 17-11 5zM54 4 39 21l11 5z" fill="{W}"/><circle cx="32" cy="36" r="23" fill="{M}"/><path d="M19 28l9 5M45 28l-9 5" stroke-width="4"/><circle cx="25" cy="37" r="3.5" fill="{K}" stroke="none"/><circle cx="39" cy="37" r="3.5" fill="{K}" stroke="none"/><path d="M21 47h22l-3.7 6-3.6-6-3.7 6-3.7-6-3.6 6z" fill="{W}" stroke-width="2.5"/>`,
    amp: `<rect x="7" y="9" width="50" height="47" rx="5" fill="{T}"/><rect x="11" y="13" width="42" height="9" rx="2" fill="{Y}" stroke-width="2.5"/><circle cx="18" cy="17.5" r="2" fill="{K}" stroke="none"/><circle cx="26" cy="17.5" r="2" fill="{K}" stroke="none"/><circle cx="34" cy="17.5" r="2" fill="{K}" stroke="none"/><circle cx="32" cy="39" r="12" fill="{K}"/><circle cx="32" cy="39" r="4" fill="{T}" stroke-width="2"/>`,
    stardoor: `<rect x="14" y="5" width="36" height="54" rx="3" fill="{M}"/><path d="M32 13l4 8.2 9 1.3-6.5 6.4 1.5 9L32 33.7l-8 4.2 1.5-9-6.5-6.4 9-1.3z" fill="{Y}" stroke-width="2.5"/><circle cx="43" cy="44" r="2.5" fill="{Y}" stroke-width="2"/><path d="M8 59h48" stroke-width="3.5"/>`,
    factory: `<path d="M5 57V31l14-8v8l14-8v8l14-8V9h10v48z" fill="#B07A5A"/><path d="M11 39h6v6h-6zM25 39h6v6h-6zM39 39h6v6h-6z" fill="{L}" stroke-width="2.5"/><path d="M50 4c2-2 6-2 8 0" stroke="{A}" stroke-width="3"/>`,
    skateboard: `<g transform="rotate(-14 32 34)"><path d="M3 30h58c0 6-4 8-9 8H12c-5 0-9-2-9-8z" fill="{M}"/><path d="M16 38v4M48 38v4" stroke-width="3"/><circle cx="16" cy="45" r="5.5" fill="{Y}"/><circle cx="48" cy="45" r="5.5" fill="{Y}"/></g>`,
    turtle: `<path d="M46 40c4-1 5-6 5-11 0-6 10-8 11 1 1 8-5 17-14 18z" fill="{G}"/><path d="M11 45l-4 11h11l2-10zM36 45l2 11h11l-3-11z" fill="{G}"/><path d="M4 46a23 25 0 0 1 46 0z" fill="{E}"/><path d="M36 24a23 25 0 0 1 14 22H20q20-2 16-22z" fill="{K}" opacity=".17" stroke="none"/><path d="M20 28h14l5 9-5 9H20l-5-9z" fill="{G}" stroke-width="2.5"/><path d="M4 46h46" /><circle cx="56.5" cy="29" r="2" fill="{K}" stroke="none"/>`,
    stopwatch: `<path d="M26 4h12M32 4v8M50 15l4-4" stroke-width="4"/><circle cx="32" cy="36" r="23" fill="{W}"/><path d="M32 36V21M32 36l9 6" stroke-width="4"/><circle cx="32" cy="36" r="2.5" fill="{K}"/>`,

    /* ---- buttons and other bits ---- */
    keys: `<rect x="3" y="14" width="58" height="36" rx="4" fill="{W}"/><path d="M14.6 14v36M26.2 14v36M37.8 14v36M49.4 14v36" stroke-width="2.5"/><rect x="11" y="14" width="7.2" height="20" rx="1" fill="{K}" stroke="none"/><rect x="22.6" y="14" width="7.2" height="20" rx="1" fill="{K}" stroke="none"/><rect x="45.8" y="14" width="7.2" height="20" rx="1" fill="{K}" stroke="none"/><rect x="3" y="14" width="58" height="36" rx="4"/>`,
    speaker: `<path d="M6 24h11l15-13v42L17 40H6z" fill="{W}"/><path d="M40 23c4 4 4 14 0 18M47 16c8 8 8 24 0 32" stroke-width="4"/>`,
    trophy: `<path d="M18 14H8c0 10 4 15 12 15M46 14h10c0 10-4 15-12 15" stroke-width="4"/><path d="M17 6h30v16c0 10-7 17-15 17s-15-7-15-17z" fill="{Y}"/><path d="M28 39h8v8h-8z" fill="{Y}"/><path d="M39 6h8v16c0 10-6 16-13 17 6-6 7-18 5-33zM28 39h8v4h-8z" fill="{K}" opacity=".17" stroke="none"/><path d="M15 47h34v11H15z" fill="{B}"/><path d="M27 52.500h10" stroke="{Y}" stroke-width="3"/><path d="M23 12v9" stroke="{W}" stroke-width="3.5"/>`,
    chart: `<rect x="6" y="6" width="52" height="52" rx="7" fill="{W}"/><rect x="14" y="34" width="8" height="16" fill="{S}" stroke-width="2.5"/><rect x="28" y="24" width="8" height="26" fill="{Y}" stroke-width="2.5"/><rect x="42" y="14" width="8" height="36" fill="{M}" stroke-width="2.5"/>`,
    phone: `<rect x="5" y="23" width="44" height="27" rx="5" fill="{W}"/><rect x="10" y="27" width="31" height="19" rx="1.5" fill="{S}" stroke-width="2"/><circle cx="45" cy="36.5" r="1.8" fill="{K}" stroke="none"/><path d="M36 7c11 0 19 6 19 15" stroke-width="4"/><path d="M49 17l6 6 5-8" stroke-width="4"/>`,
    robot: `<path d="M32 5v9" stroke-width="3"/><circle cx="32" cy="5" r="3" fill="{M}" stroke-width="2.5"/><rect x="9" y="14" width="46" height="38" rx="9" fill="{S}"/><circle cx="23" cy="30" r="5.5" fill="{W}"/><circle cx="41" cy="30" r="5.5" fill="{W}"/><circle cx="23" cy="30" r="2" fill="{K}" stroke="none"/><circle cx="41" cy="30" r="2" fill="{K}" stroke="none"/><rect x="21" y="40" width="22" height="6" rx="2" fill="{W}" stroke-width="2.5"/><path d="M28 40v6M36 40v6" stroke-width="2"/><path d="M9 33H4M55 33h5" stroke-width="4"/>`,
    mic: `<rect x="22" y="4" width="20" height="32" rx="10" fill="{A}"/><path d="M22 16h20M22 24h20" stroke-width="2"/><path d="M14 30c0 10 8 17 18 17s18-7 18-17M32 47v12M22 59h20" stroke-width="4"/>`,
    star: `<path d="M32 4l8.5 17.3 19 2.8-13.8 13.4 3.3 19L32 47.5 15 56.500l3.3-19L4.5 24.100l19-2.800z" fill="{Y}"/><path d="M59.5 24.1 45.7 37.500l3.3 19L32 47.5 15 56.500l1-5.5 14-8q9-4 8-12z" fill="{K}" opacity=".17" stroke="none"/><path d="M13 26.500l12-2 4.5-9" stroke="{W}" stroke-width="3"/>`,
    sparkle: `<path d="M26 6c2 12 6 16 18 18-12 2-16 6-18 18-2-12-6-16-18-18 12-2 16-6 18-18z" fill="{Y}"/><path d="M48 38c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9z" fill="{S}" stroke-width="2.5"/>`,
    cloud: `<path d="M16 46a11 11 0 0 1-1-22 15 15 0 0 1 29-3 12 12 0 0 1 4 25z" fill="{W}"/>`,
    chair: `<path d="M17 5h26v28H17z" fill="{B}"/><path d="M36 5h7v28h-7z" fill="{K}" opacity=".17" stroke="none"/><path d="M22 11h16v13H22z" fill="{M}" stroke-width="2.5"/><path d="M16 40v19M46 40v19M22 40v12M40 40v12" stroke-width="5"/><path d="M11 32h40v9H11z" fill="{M}"/>`,
  };
  function C_(s) { return s.replace(/\{(\w)\}/g, (m, k) => C[k] || m); }
  function FMAIcon(name, size) {
    const b = I[name]; if (!b) return "";
    const sz = size ? ` width="${size}" height="${size}"` : "";
    return `<svg xmlns="http://www.w3.org/2000/svg" class="fmaic" viewBox="0 0 64 64"${sz} fill="none" stroke="${C.K}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${C_(b)}</svg>`;
  }
  FMAIcon.uri = name => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(FMAIcon(name, 64));
  // inside another SVG (a map): the icon centred on x, y
  FMAIcon.at = (name, x, y, size) => FMAIcon(name, size).replace("<svg ", `<svg x="${x - size / 2}" y="${y - size / 2}" `);
  FMAIcon.names = Object.keys(I);
  if (typeof document !== "undefined" && !document.getElementById("fmaic-css")) {
    const st = document.createElement("style"); st.id = "fmaic-css";
    st.textContent = ".fmaic{width:1.15em;height:1.15em;vertical-align:-.22em;flex:none;overflow:visible}";
    (document.head || document.documentElement).appendChild(st);
  }
  // static pages: <i data-ic="speaker"></i> becomes the drawn icon
  FMAIcon.fill = root => (root || document).querySelectorAll("i[data-ic]").forEach(e => { e.outerHTML = FMAIcon(e.dataset.ic); });
  if (typeof document !== "undefined") document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => FMAIcon.fill()) : FMAIcon.fill();
  window.FMAIcon = FMAIcon;

  /* ---------- The end of a round (31 Dec 2026): the student's own character on a small stage, the same one in every game ----------
     FMAStage.html(n)      a place for it in a result screen. n = how it went: 0 a calm round, 1 to 3 stars, 4 the diamond
     FMAStage.go(root)     draws every one found in root, and the character takes its bow as the stars land
     FMAStage.on(el, n)    just the stage, put under a character a game already has in a square box el
     FMAStage.bow(c, n, ms)   the bow on its own, for that character. ms = how long it holds the last pose (0 = until told)
     A calm round gets the same stage and a friendly peace sign, never a sad one. FMAStage.LAND = when each star lands, in seconds */
  const o = w => `stroke="${C.K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`, HALL = ["#8FB9C9", "#4FA59F", "#6B8FCB", "#6B4E8E", "#3A2A5C"], LAND = i => .35 + i * .3;
  let bows = [];
  const set = (n, bare) => {
    const top = n > 3 ? "#FFC42B" : "#C98A4E", side = n > 3 ? "#E08E12" : "#8A5A34", beam = (x, a) => `<path d="M${x - 9} ${bare ? -6 : -60}H${x + 9}L${x + 62 + a} 176H${x - 62 + a}Z" fill="#fff" opacity=".17"/>`;
    return (n > 3 ? `<g class="fs-rays">${Array.from({ length: 12 }, (_, i) => `<path d="M160 96L${bare ? "148-12H172" : "126-240H194"}Z" transform="rotate(${i * 30} 160 96)" fill="#FFC42B" opacity=".3"/>`).join("")}</g>` : n === 3 ? beam(70, 60) + beam(250, -60) + beam(160, 0) : n === 2 ? beam(90, 50) + beam(230, -50) : n ? beam(160, 0) : "")
      + (n > 2 ? `<path d="M44 178V190Q44 207 160 207T276 190V178Z" fill="${n > 3 ? "#B86A0C" : "#8A2F6B"}" ${o(4)}/><ellipse cx="160" cy="178" rx="116" ry="15" fill="${n > 3 ? side : "#CD499D"}" ${o(4)}/>` : "")
      + `<path d="M74 168V181Q74 197 160 197T246 181V168Z" fill="${side}" ${o(4)}/><path d="M200 183Q243 179 244 170V181Q243 189 200 194Z" fill="${C.K}" opacity=".2"/><ellipse cx="160" cy="168" rx="86" ry="13" fill="${top}" ${o(4)}/><path d="M92 165Q112 158 146 157" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/>`;
  };
  const paper = () => Array.from({ length: 16 }, (_, i) => `<i style="left:${(i * 37 + 6) % 97}%;background:${["#FFC42B", "#CD499D", "#8ECAE6", "#7CC36B"][i % 4]};--r:${(i * 97) % 360}deg;--s:${(i * 53) % 60 - 30}px;animation-delay:${(LAND(2) + (i * 7 % 16) * .05).toFixed(2)}s"></i>`).join("");
  const FMAStage = window.FMAStage = {
    set: n => `<svg class="fs-set" viewBox="0 0 320 200" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${set(n)}</svg>`, LAND, paper,
    html: n => `<div class="fs" data-n="${n}" style="--hall:${HALL[n]}">${FMAStage.set(n)}${n > 2 ? paper() : ""}<div class="fs-who"></div></div>`,
    go(root){ let c = null; (root || document).querySelectorAll(".fs").forEach(e => { if(window.PlayerArt && window.Player){ c = PlayerArt(e.querySelector(".fs-who"), Player.get()); FMAStage.bow(c, +e.dataset.n); } }); return c; },
    on(el, n){ el.querySelectorAll(".fs-on").forEach(e => e.remove()); if(n == null) return; if(getComputedStyle(el).position === "static") el.style.position = "relative";
      el.insertAdjacentHTML("afterbegin", `<svg class="fs-on" viewBox="40 0 240 200" aria-hidden="true">${set(n, 1)}</svg>`); },
    // a hop as each star lands, then the big pose with the last one
    bow(c, n, ms = 0){ bows.forEach(clearTimeout); bows = []; const at = (f, s) => bows.push(setTimeout(() => { if(c.svg.isConnected) f(); }, s * 1000 + 130)), last = LAND(Math.max(0, Math.min(n, 3) - 1));
      if(!n) return at(() => c.moment("done", ms), .3);
      if(n < 4) for(let i = 0; i < n - 1; i++) at(() => c.react(), LAND(i));
      at(() => { c.pose(n > 1 ? PlayerArt.celebrate() : "thumbs", ms); if(n > 1){ c.cheer(); c.mood("win", 2600); } else c.mood("hit", 1600); }, n > 3 ? .5 : last); }
  };
  if(typeof document !== "undefined" && !document.getElementById("fmastage-css")){
    const st = document.createElement("style"); st.id = "fmastage-css";
    st.textContent = `.fs{position:relative;overflow:hidden;height:clamp(150px,31dvh,350px);max-width:600px;margin:0 auto;border:4px solid ${C.K};border-radius:24px;background:linear-gradient(transparent 76%,rgba(38,33,31,.34) 0),var(--hall)}
.fs-set{position:absolute;left:0;bottom:0;width:100%;height:100%;overflow:visible}.fs-who{position:absolute;left:50%;bottom:12%;height:95%;aspect-ratio:1;transform:translateX(-50%)}.fs-who svg{display:block;width:100%;height:100%;overflow:visible}
svg.fs-on.fs-on{position:absolute;left:-13.2%;bottom:-12.6%;width:126.4%;height:105.3%;max-width:none;overflow:visible;pointer-events:none}.fs-on~*{position:relative}
.fs-rays{transform-origin:160px 96px;animation:fs-turn 60s linear infinite}@keyframes fs-turn{to{transform:rotate(360deg)}}
.fs>i{position:absolute;top:-14px;width:8px;height:13px;border-radius:2px;opacity:0;animation:fs-fall 2.2s cubic-bezier(.3,.2,.7,1) both}@keyframes fs-fall{0%{opacity:0;transform:none}8%{opacity:1}80%{opacity:1}100%{opacity:0;transform:translate(var(--s),300px) rotate(var(--r))}}
/* a star comes down big, hits, squashes and settles. The diamond comes down slower and heavier */
@keyframes fs-land{0%{opacity:0;transform:translateY(-70px) scale(2.1) rotate(-28deg)}30%{opacity:1}58%{transform:scale(1.16,.8)}78%{transform:translateY(-7px) scale(.96,1.06)}100%{transform:none}}
@keyframes fs-gem{0%{opacity:0;transform:translateY(-120px) scale(1.7) rotate(-14deg)}25%{opacity:1}55%{transform:scale(1.18,.84)}74%{transform:translateY(-12px) scale(.95,1.08)}88%{transform:scale(1.03,.98)}100%{transform:none}}
@media (prefers-reduced-motion:reduce){.fs *{animation:none!important}.fs>i{display:none}}`;
    (document.head || document.documentElement).appendChild(st);
  }
})();
