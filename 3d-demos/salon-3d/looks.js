/* ==========================================================================
   Lumière Atelier — procedural before / after lookbook portraits (inline SVG)
   ========================================================================== */

const star = (x, y, s, fill, o = 1) =>
  `<path d="M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s} Z" fill="${fill}" opacity="${o}"/>`;

function face(uid, after, accent) {
  const brow = after ? '#3a2220' : '#6b5450';
  const lip = after ? accent : '#b08f88';
  const iris = after ? '#6a4128' : '#5f5049';
  const lash = after ? '#221416' : 'transparent';
  const shadow = after ? accent : 'transparent';

  return `
  <!-- ears -->
  <ellipse cx="157" cy="262" rx="12" ry="20" fill="url(#skin-${uid})"/>
  <ellipse cx="323" cy="262" rx="12" ry="20" fill="url(#skin-${uid})"/>
  <!-- neck -->
  <path d="M210 330 L208 396 Q240 416 272 396 L270 330 Z" fill="url(#skin-${uid})"/>
  <path d="M210 340 Q240 372 270 340 L270 360 Q240 388 210 360 Z" fill="#7a4a44" opacity="${after ? 0.22 : 0.14}"/>
  <!-- head -->
  <ellipse cx="240" cy="250" rx="84" ry="106" fill="url(#skin-${uid})"/>
  ${after ? `<ellipse cx="240" cy="192" rx="52" ry="30" fill="#fff3e6" opacity=".28"/>` : ''}
  <!-- cheeks -->
  <ellipse cx="196" cy="292" rx="18" ry="9" fill="${after ? '#e58e88' : '#c9a49a'}" opacity="${after ? 0.42 : 0.2}"/>
  <ellipse cx="284" cy="292" rx="18" ry="9" fill="${after ? '#e58e88' : '#c9a49a'}" opacity="${after ? 0.42 : 0.2}"/>
  ${after ? `<path d="M206 282 Q214 276 224 280" fill="none" stroke="#fff6ec" stroke-width="3" stroke-linecap="round" opacity=".55"/>
             <path d="M256 280 Q266 276 274 282" fill="none" stroke="#fff6ec" stroke-width="3" stroke-linecap="round" opacity=".55"/>
             <path d="M240 262 L240 288" stroke="#fff6ec" stroke-width="2.4" stroke-linecap="round" opacity=".4"/>` : ''}
  <!-- brows -->
  <path d="M191 232 Q207 221 224 229" fill="none" stroke="${brow}" stroke-width="${after ? 3.6 : 2.6}" stroke-linecap="round"/>
  <path d="M289 232 Q273 221 256 229" fill="none" stroke="${brow}" stroke-width="${after ? 3.6 : 2.6}" stroke-linecap="round"/>
  <!-- eyeshadow -->
  ${after ? `<path d="M190 250 Q207 230 226 248 Q208 240 190 250 Z" fill="${shadow}" opacity=".8"/>
             <path d="M290 250 Q273 230 254 248 Q272 240 290 250 Z" fill="${shadow}" opacity=".8"/>` : ''}
  <!-- left eye -->
  <path d="M193 253 Q208 242 223 253 Q208 262 193 253 Z" fill="#fbf4ee"/>
  <circle cx="208" cy="253" r="5.6" fill="${iris}"/><circle cx="208" cy="253" r="2.6" fill="#1a1012"/><circle cx="210" cy="251" r="1.5" fill="#fff"/>
  <path d="M191 253 Q208 241 225 253" fill="none" stroke="${lash}" stroke-width="2.8" stroke-linecap="round"/>
  <path d="M193 255 Q208 263 223 255" fill="none" stroke="${after ? '#7a4a44' : '#8a6c62'}" stroke-width="1.2" opacity=".55"/>
  <!-- right eye -->
  <path d="M257 253 Q272 242 287 253 Q272 262 257 253 Z" fill="#fbf4ee"/>
  <circle cx="272" cy="253" r="5.6" fill="${iris}"/><circle cx="272" cy="253" r="2.6" fill="#1a1012"/><circle cx="274" cy="251" r="1.5" fill="#fff"/>
  <path d="M255 253 Q272 241 289 253" fill="none" stroke="${lash}" stroke-width="2.8" stroke-linecap="round"/>
  <path d="M257 255 Q272 263 287 255" fill="none" stroke="${after ? '#7a4a44' : '#8a6c62'}" stroke-width="1.2" opacity=".55"/>
  ${after ? `<path d="M191 252 l-5 -2 M193 248 l-4 -4 M289 252 l5 -2 M287 248 l4 -4" stroke="#221416" stroke-width="1.8" stroke-linecap="round"/>` : ''}
  <!-- nose -->
  <path d="M238 268 Q232 290 240 297 Q247 300 251 295" fill="none" stroke="#a86c60" stroke-width="2" stroke-linecap="round" opacity="${after ? 0.55 : 0.4}"/>
  <ellipse cx="240" cy="298" rx="9" ry="3" fill="#9a5f55" opacity=".25"/>
  <!-- lips -->
  <path d="M217 317 Q229 308 240 313 Q251 308 263 317 Q251 331 240 332 Q229 331 217 317 Z" fill="${lip}"/>
  <path d="M217 317 Q240 322 263 317" fill="none" stroke="#5a2a30" stroke-width="1.4" opacity=".5"/>
  ${after ? `<ellipse cx="240" cy="324" rx="9" ry="3" fill="#fff" opacity=".38"/>` : ''}
  <!-- chin light -->
  ${after ? `<ellipse cx="240" cy="346" rx="12" ry="5" fill="#fff3e6" opacity=".3"/>` : ''}
  `;
}

function body(uid, after, colorA, colorB, trim) {
  return `
  <path d="M84 560 C98 470 158 428 240 424 C322 428 382 470 396 560 Z" fill="url(#dress-${uid})"/>
  <path d="M196 428 Q240 462 284 428" fill="none" stroke="${trim}" stroke-width="3" opacity="${after ? 0.85 : 0.3}"/>
  <path d="M204 426 Q240 448 276 426" fill="none" stroke="${colorB}" stroke-width="1.6" opacity=".6"/>
  ${after ? `<path d="M120 520 Q138 470 178 448 M360 520 Q342 470 302 448" fill="none" stroke="${trim}" stroke-width="2" opacity=".45" stroke-dasharray="2 7" stroke-linecap="round"/>` : ''}
  `;
}

/* ------------------------------- BRIDAL ---------------------------------- */
function bridal(uid, after) {
  const hairBack = after ? '#2c1b19' : '#463a36';
  const hairFront = after ? `url(#hair-${uid})` : '#463a36';
  const accent = '#b65a5e';
  return `
  <defs>
    <linearGradient id="hair-${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3a2521"/><stop offset="60%" stop-color="#261614"/><stop offset="100%" stop-color="#1c100f"/>
    </linearGradient>
    <linearGradient id="dress-${uid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${after ? '#8f2f3f' : '#4b3d42'}"/><stop offset="100%" stop-color="${after ? '#4d1622' : '#2c2428'}"/>
    </linearGradient>
    <linearGradient id="veil-${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f7e6d6" stop-opacity=".78"/><stop offset="100%" stop-color="#e3b1a0" stop-opacity=".08"/>
    </linearGradient>
  </defs>
  ${after ? `
    <!-- veil drapes -->
    <path d="M168 132 C104 190 70 320 82 540 L150 560 C130 400 148 240 208 160 Z" fill="url(#veil-${uid})"/>
    <path d="M312 132 C376 190 410 320 398 540 L330 560 C350 400 332 240 272 160 Z" fill="url(#veil-${uid})"/>
    <path d="M166 136 C110 196 82 316 90 520" fill="none" stroke="#f3d3b6" stroke-width="2" stroke-dasharray="1 8" stroke-linecap="round" opacity=".8"/>
    <path d="M314 136 C370 196 398 316 390 520" fill="none" stroke="#f3d3b6" stroke-width="2" stroke-dasharray="1 8" stroke-linecap="round" opacity=".8"/>
  ` : ''}
  <!-- hair back / bun -->
  <path d="M148 244 C140 150 190 108 240 108 C290 108 340 150 332 244 C336 300 318 348 298 368 L182 368 C162 348 144 300 148 244 Z" fill="${hairBack}"/>
  ${after ? `<circle cx="240" cy="118" r="34" fill="#2a1917"/><path d="M214 118 Q240 96 266 118" fill="none" stroke="#5a3a34" stroke-width="3" opacity=".7"/>` : ''}
  ${body(uid, after, '#8f2f3f', '#4d1622', after ? '#e9c78f' : '#8a7a76')}
  ${face(uid, after, accent)}
  <!-- front hair -->
  <path d="M154 244 C148 158 196 122 240 122 C284 122 332 158 326 244 C314 194 290 170 246 166 C238 166 234 182 232 200 L226 200 C224 184 222 170 212 170 C188 174 166 198 154 244 Z" fill="${after ? hairFront : hairBack}"/>
  ${after ? `
    <path d="M182 184 Q206 150 236 142 M150 236 Q164 196 200 168 M298 184 Q274 150 244 142 M330 236 Q316 196 280 168" fill="none" stroke="#6b453c" stroke-width="3" stroke-linecap="round" opacity=".65"/>
    <!-- maang tikka -->
    <path d="M240 132 L240 178" stroke="#e9c78f" stroke-width="2" stroke-linecap="round"/>
    <circle cx="240" cy="186" r="8" fill="#e9c78f"/><circle cx="240" cy="186" r="3.4" fill="#b65a5e"/>
    <path d="M240 194 l-4 8 4 8 4 -8 Z" fill="#e9c78f"/>
    <!-- earrings -->
    <circle cx="159" cy="298" r="5" fill="#e9c78f"/><path d="M159 304 l-8 10 8 14 8 -14 Z" fill="#e9c78f"/><circle cx="159" cy="318" r="3" fill="#b65a5e"/>
    <circle cx="321" cy="298" r="5" fill="#e9c78f"/><path d="M321 304 l-8 10 8 14 8 -14 Z" fill="#e9c78f"/><circle cx="321" cy="318" r="3" fill="#b65a5e"/>
    <!-- nose ring -->
    <circle cx="251" cy="292" r="4" fill="none" stroke="#e9c78f" stroke-width="1.8"/>
  ` : `
    <path d="M160 196 Q150 240 166 286 M320 196 Q330 240 314 286 M186 136 Q170 160 164 190" fill="none" stroke="#463a36" stroke-width="3" stroke-linecap="round" opacity=".8"/>
  `}
  `;
}

/* ------------------------------- BALAYAGE -------------------------------- */
function balayage(uid, after) {
  const accent = '#c46a5c';
  return `
  <defs>
    <linearGradient id="hair-${uid}" x1="0" y1="0" x2="0" y2="1">
      ${after
        ? '<stop offset="0%" stop-color="#3c2519"/><stop offset="42%" stop-color="#6b4226"/><stop offset="78%" stop-color="#b97b45"/><stop offset="100%" stop-color="#dba469"/>'
        : '<stop offset="0%" stop-color="#433a37"/><stop offset="100%" stop-color="#332b29"/>'}
    </linearGradient>
    <linearGradient id="dress-${uid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${after ? '#2d2630' : '#403a3d'}"/><stop offset="100%" stop-color="${after ? '#1a151c' : '#2a2528'}"/>
    </linearGradient>
  </defs>
  <!-- back hair -->
  <path d="M146 248 C134 142 190 104 240 104 C292 104 346 142 334 248 C358 336 380 436 360 560 L120 560 C100 436 122 336 146 248 Z" fill="url(#hair-${uid})"/>
  ${after ? `
    <path d="M132 330 C112 410 112 490 130 560 M348 330 C368 410 368 490 350 560" fill="none" stroke="#e6b57c" stroke-width="8" stroke-linecap="round" opacity=".6"/>
    <path d="M160 420 C150 470 152 520 164 560 M320 420 C330 470 328 520 316 560" fill="none" stroke="#f0c792" stroke-width="5" stroke-linecap="round" opacity=".55"/>
  ` : `
    <path d="M124 470 l12 14 M134 510 l-10 12 M352 474 l-12 12 M346 516 l10 12 M108 540 l10 8 M372 540 l-10 8" stroke="#4a403d" stroke-width="3" stroke-linecap="round" opacity=".7"/>
  `}
  ${body(uid, after, '#2d2630', '#1a151c', after ? '#d9a46b' : '#7c6d72')}
  ${face(uid, after, accent)}
  <!-- front hair: curtain fringe + face-framing waves -->
  <path d="M154 246 C148 158 196 122 240 124 C284 122 332 158 326 246 C314 196 290 168 240 170 C192 168 168 196 154 246 Z" fill="url(#hair-${uid})"/>
  <path d="M158 222 C142 300 150 384 176 446 C160 372 166 300 180 250 Z" fill="url(#hair-${uid})"/>
  <path d="M322 222 C338 300 330 384 304 446 C320 372 314 300 300 250 Z" fill="url(#hair-${uid})"/>
  ${after ? `
    <path d="M166 250 C160 300 168 360 180 420 M314 250 C320 300 312 360 300 420" fill="none" stroke="#ecc08a" stroke-width="5" stroke-linecap="round" opacity=".8"/>
    <path d="M240 126 L240 170" stroke="#4a2e1e" stroke-width="2" opacity=".6"/>
    <path d="M196 160 Q216 138 240 128 M284 160 Q264 138 240 128" fill="none" stroke="#8a5a34" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>
  ` : `
    <path d="M156 230 Q140 290 150 350 M324 230 Q340 290 330 350 M180 140 Q158 166 152 200" fill="none" stroke="#4a403d" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>
  `}
  `;
}

/* --------------------------------- GLASS --------------------------------- */
function glass(uid, after) {
  const accent = '#b8525f';
  return `
  <defs>
    <linearGradient id="hair-${uid}" x1="0" y1="0" x2="0" y2="1">
      ${after
        ? '<stop offset="0%" stop-color="#241a1c"/><stop offset="45%" stop-color="#171113"/><stop offset="100%" stop-color="#2a2024"/>'
        : '<stop offset="0%" stop-color="#4b413f"/><stop offset="100%" stop-color="#39312f"/>'}
    </linearGradient>
    <linearGradient id="dress-${uid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${after ? '#e6cfb4' : '#4a4346'}"/><stop offset="100%" stop-color="${after ? '#b9906f' : '#2c272a'}"/>
    </linearGradient>
  </defs>
  <!-- back hair -->
  <path d="M140 240 C136 144 190 106 240 106 C290 106 344 144 340 240 L342 372 C342 388 332 396 318 396 L162 396 C148 396 138 388 138 372 Z" fill="url(#hair-${uid})"/>
  ${body(uid, after, '#e6cfb4', '#b9906f', after ? '#fff3e2' : '#8c7f80')}
  ${face(uid, after, accent)}
  <!-- sleek front hair with side part -->
  <path d="M140 244 C138 148 190 110 244 110 C296 110 342 150 340 232 C326 190 300 166 254 158 C214 152 172 178 140 244 Z" fill="url(#hair-${uid})"/>
  <path d="M140 244 C144 300 150 350 160 396 L184 396 C170 350 162 300 160 252 Z" fill="url(#hair-${uid})"/>
  <path d="M340 232 C342 290 338 350 326 396 L302 396 C316 350 322 290 320 252 Z" fill="url(#hair-${uid})"/>
  ${after ? `
    <path d="M168 208 C196 160 250 136 306 152" fill="none" stroke="#c9b3ae" stroke-width="6" stroke-linecap="round" opacity=".55"/>
    <path d="M158 250 C180 190 232 164 300 172" fill="none" stroke="#f3e1da" stroke-width="3.4" stroke-linecap="round" opacity=".7"/>
    <path d="M164 300 C160 336 164 368 170 390 M318 300 C322 336 318 368 312 390" fill="none" stroke="#8f7a76" stroke-width="3" stroke-linecap="round" opacity=".6"/>
    <path d="M150 386 L330 386" stroke="#f3e1da" stroke-width="2" opacity=".35"/>
  ` : `
    <path d="M142 260 Q134 320 150 380 M150 384 Q160 398 176 390 M338 250 Q348 320 332 386 M332 388 Q322 400 306 392 M196 122 Q160 150 144 204" fill="none" stroke="#4b413f" stroke-width="2.6" stroke-linecap="round" opacity=".85"/>
    <path d="M170 390 l10 8 M200 392 l-8 8 M286 392 l8 8 M314 388 l-10 10" stroke="#4b413f" stroke-width="2.4" stroke-linecap="round"/>
  `}
  <!-- statement earring -->
  ${after ? `<path d="M160 312 l-9 12 9 22 9 -22 Z" fill="#f0d7ba"/><circle cx="160" cy="308" r="4" fill="#f0d7ba"/>
             <path d="M320 312 l-9 12 9 22 9 -22 Z" fill="#f0d7ba"/><circle cx="320" cy="308" r="4" fill="#f0d7ba"/>` : ''}
  `;
}

/* ------------------------------ COMPOSITION ------------------------------ */
export function lookSVG(lookId, layer) {
  const after = layer === 'after';
  const uid = `${lookId}-${layer}`;
  const draw = lookId === 'bridal' ? bridal : lookId === 'balayage' ? balayage : glass;
  const sparkles = after
    ? star(118, 150, 10, '#f6dcc0', 0.9) + star(372, 118, 7, '#f6dcc0', 0.8) + star(392, 356, 12, '#f6dcc0', 0.65) +
      star(74, 336, 8, '#f6dcc0', 0.7) + star(342, 70, 5, '#f6dcc0', 0.7) + star(96, 84, 6, '#e3b1a0', 0.8) +
      '<circle cx="410" cy="210" r="3" fill="#f6dcc0" opacity=".6"/><circle cx="58" cy="238" r="3.4" fill="#f6dcc0" opacity=".5"/><circle cx="356" cy="446" r="2.6" fill="#f6dcc0" opacity=".5"/>'
    : '<circle cx="104" cy="150" r="3" fill="#b9aaa5" opacity=".35"/><circle cx="388" cy="230" r="2.4" fill="#b9aaa5" opacity=".3"/>';

  return `
<svg viewBox="0 0 480 560" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${after ? 'After' : 'Before'} — ${lookId} look">
  <defs>
    <radialGradient id="bg-${uid}" cx="50%" cy="36%" r="78%">
      <stop offset="0%" stop-color="${after ? '#754850' : '#413a3c'}"/>
      <stop offset="55%" stop-color="${after ? '#3a2329' : '#2b2628'}"/>
      <stop offset="100%" stop-color="#151012"/>
    </radialGradient>
    <linearGradient id="skin-${uid}" x1="0" y1="0" x2="1" y2="1">
      ${after
        ? '<stop offset="0%" stop-color="#ffe2cf"/><stop offset="55%" stop-color="#f3c3a6"/><stop offset="100%" stop-color="#e0a98c"/>'
        : '<stop offset="0%" stop-color="#d6b6a6"/><stop offset="100%" stop-color="#b3907f"/>'}
    </linearGradient>
    <filter id="soft-${uid}" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="22"/>
    </filter>
    <linearGradient id="shade-${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#120d10" stop-opacity="0"/><stop offset="100%" stop-color="#120d10" stop-opacity=".72"/>
    </linearGradient>
  </defs>
  <rect width="480" height="560" fill="url(#bg-${uid})"/>
  <circle cx="240" cy="226" r="160" fill="${after ? '#e3b1a0' : '#8a7c78'}" opacity="${after ? 0.3 : 0.14}" filter="url(#soft-${uid})"/>
  <!-- arch motif -->
  <path d="M86 470 L86 236 A154 154 0 0 1 394 236 L394 470" fill="none" stroke="${after ? '#f0d5b8' : '#a99a95'}" stroke-width="1.6" opacity="${after ? 0.5 : 0.22}"/>
  <path d="M62 470 L62 236 A178 178 0 0 1 418 236 L418 470" fill="none" stroke="${after ? '#f0d5b8' : '#a99a95'}" stroke-width="1" opacity="${after ? 0.28 : 0.14}" stroke-dasharray="2 8"/>
  ${draw(uid, after)}
  <rect y="400" width="480" height="160" fill="url(#shade-${uid})"/>
  ${sparkles}
</svg>`;
}
