// The living-room scene: Dad (bucket hat, plaid shirt, green vest) asks, Nova and Leo react.
// Drawn in SVG with big cartoon heads so faces read on a phone.
//   RobodadScene.set({ dad, kids })   moods
//     dad:  "idle" | "ask" | "think" | "proud" | "cheesy"
//     kids: "listen" | "wait" | "amazed" | "groan" | "cringe" | "laugh"
//   RobodadScene.talk(who, level)     who: "dad" | "nova" | "leo"; level 0..1 opens the mouth,
//                                     null closes it (call every animation frame while speaking)
(function (root) {
  const C = {
    wall: "#d6e4dd", wallShade: "#c5d7cf", floor: "#b98656", floorDark: "#a37447", rug: "#e7c56b",
    sky: "#9fd3f0", frame: "#ffffff", couch: "#4f7395", couchDark: "#3f5f7d",
    line: "#2a2420", mouth: "#5b1f1f", tongue: "#e8777a", cheek: "#f08a7a",
    dadSkin: "#e6b48f", dadSkinShade: "#d39e78", stubble: "#6b4f3f",
    hat: "#b9a27a", hatBand: "#8c7553", plaid: "#c0392f", plaidLine: "#8e231c", vest: "#3d6b4a",
    khaki: "#c9b48a", shoe: "#5a3d2b", mug: "#f5f1e8",
    novaSkin: "#8a5a3b", novaHair: "#2b1a12", jacket: "#f2b632", jacketShade: "#d99a1c",
    leoSkin: "#e8bf9b", leoHair: "#1d1b1c", hoodie: "#8f949a", hoodieShade: "#787d83", jeans: "#4a6590",
  };

  // ---------- face parts ----------
  const eye = (x, y, r, px = 0, py = 0) =>
    `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.2}" fill="#fff"/>` +
    `<circle cx="${x + px}" cy="${y + py}" r="${r * 0.62}" fill="${C.line}"/>` +
    `<circle cx="${x + px + r * 0.25}" cy="${y + py - r * 0.3}" r="${r * 0.2}" fill="#fff"/>`;
  const happyEye = (x, y, w) => `<path d="M${x - w} ${y + 1.5} Q${x} ${y - w} ${x + w} ${y + 1.5}" stroke="${C.line}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  const shutEye = (x, y, w) => `<path d="M${x - w} ${y} Q${x} ${y + w * 0.6} ${x + w} ${y}" stroke="${C.line}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  const squint = (x, y, dir, w) => `<path d="M${x - w * dir} ${y - w * 0.7} L${x + w * dir} ${y} L${x - w * dir} ${y + w * 0.7}" stroke="${C.line}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const brow = (x, y, tilt, w) => `<path d="M${x - w} ${y + tilt} Q${x} ${y - 2 - Math.abs(tilt) * 0.3} ${x + w} ${y - tilt}" stroke="${C.line}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;

  // A talking mouth: opens with the voice level, keeps a smile at the corners when happy.
  function talkMouth(x, y, w, level, smile = 0.5) {
    const open = 1.2 + level * 8.5;
    const wide = w * (0.75 + level * 0.35);
    const lift = smile * 2.5;
    let s = `<path d="M${x - wide} ${y - lift} Q${x} ${y - 1.5} ${x + wide} ${y - lift} Q${x + wide * 0.8} ${y + open} ${x} ${y + open + 1} Q${x - wide * 0.8} ${y + open} ${x - wide} ${y - lift}Z" fill="${C.mouth}" stroke="${C.line}" stroke-width="1.6" stroke-linejoin="round"/>`;
    if (open > 4) s += `<ellipse cx="${x}" cy="${y + open * 0.75}" rx="${wide * 0.5}" ry="${open * 0.25}" fill="${C.tongue}"/>`;
    if (open > 3) s += `<path d="M${x - wide * 0.7} ${y - lift * 0.6 + 0.6} Q${x} ${y + 1} ${x + wide * 0.7} ${y - lift * 0.6 + 0.6}" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    return s;
  }

  // ---------- Dad ----------
  const DAD = { x: 108, y: 92, L: 98, R: 118 };

  function dadEyes(m) {
    const { L, R, y } = DAD;
    switch (m) {
      case "ask": return eye(L, y, 4.2, 1.6, 0) + eye(R, y, 4.2, 1.6, 0);
      case "think": return eye(L, y, 4.2, 1.6, -2.2) + eye(R, y, 4.2, 1.6, -2.2);
      case "proud": return happyEye(L, y, 5) + happyEye(R, y, 5);
      case "cheesy": return eye(L, y, 4.4, 1.4, 0) + shutEye(R, y + 1, 5);
      default: return eye(L, y, 4.2, 1.4, 0) + eye(R, y, 4.2, 1.4, 0);
    }
  }
  function dadBrows(m) {
    const { L, R, y } = DAD;
    switch (m) {
      case "ask": return brow(L, y - 10, 0, 6) + brow(R, y - 12, -2, 6);
      case "think": return brow(L, y - 9, 2.5, 6) + brow(R, y - 12, -3, 6);
      case "proud": return brow(L, y - 12, -1.5, 6) + brow(R, y - 12, 1.5, 6);
      case "cheesy": return brow(L, y - 13, -2, 6) + brow(R, y - 9, 2, 6);
      default: return brow(L, y - 10, 0.5, 6) + brow(R, y - 10, -0.5, 6);
    }
  }
  function dadMouth(m) {
    const x = DAD.x, y = 108;
    switch (m) {
      case "think": return `<path d="M${x - 5} ${y + 1} Q${x} ${y - 2} ${x + 6} ${y + 2}" stroke="${C.line}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
      case "proud": return `<path d="M${x - 10} ${y - 2} Q${x} ${y + 9} ${x + 10} ${y - 2}" stroke="${C.line}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
      case "cheesy": return `<path d="M${x - 11} ${y - 3} Q${x} ${y + 13} ${x + 11} ${y - 3}Z" fill="#fff" stroke="${C.line}" stroke-width="2.2" stroke-linejoin="round"/><path d="M${x - 10} ${y + 1} H${x + 10}" stroke="${C.line}" stroke-width="1.2"/>`;
      case "ask": return `<path d="M${x - 7} ${y - 1} Q${x} ${y + 6} ${x + 7} ${y - 1}" stroke="${C.line}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
      default: return `<path d="M${x - 6} ${y} Q${x} ${y + 4} ${x + 6} ${y}" stroke="${C.line}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
    }
  }

  function dadArm(m) {
    const sleeve = (d) => `<path d="${d}" stroke="${C.plaid}" stroke-width="14" fill="none" stroke-linecap="round"/>`;
    const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="7.5" fill="${C.dadSkin}" stroke="${C.dadSkinShade}" stroke-width="1"/>`;
    if (m === "think") return sleeve("M136 132 Q152 156 128 160 Q116 152 114 132") + hand(113, 128) +
      `<rect x="104" y="124" width="12" height="4.5" rx="2.2" fill="${C.dadSkin}" transform="rotate(-25 110 126)"/>`;
    if (m === "ask" || m === "proud") return sleeve("M136 132 Q158 124 160 98") + hand(160, 92) +
      `<rect x="157.5" y="70" width="5" height="17" rx="2.5" fill="${C.dadSkin}"/>`;
    if (m === "cheesy") return sleeve("M136 132 Q162 140 172 126") + hand(174, 122) +
      `<rect x="176" y="117" width="14" height="5" rx="2.5" fill="${C.dadSkin}"/><rect x="172" y="108" width="5" height="11" rx="2.5" fill="${C.dadSkin}"/>`;
    return sleeve("M136 132 Q146 160 142 184") + hand(142, 188);
  }

  function dadExtra(m) {
    if (m === "think") return `<g class="pop"><circle cx="150" cy="48" r="13" fill="#fff" stroke="${C.line}" stroke-width="1.5"/><text x="150" y="54" font-size="17" font-weight="800" text-anchor="middle" font-family="sans-serif" fill="${C.line}">?</text><circle cx="138" cy="64" r="3" fill="#fff" stroke="${C.line}" stroke-width="1.2"/></g>`;
    if (m === "proud") return `<g class="pop twinkle">${star(170, 70, 7, "#f3c234")}${star(150, 60, 4, "#f3c234")}</g>`;
    if (m === "cheesy") return `<g class="pop"><text x="168" y="92" font-size="9" font-weight="800" font-family="sans-serif" fill="${C.line}" transform="rotate(-10 168 92)">ba-dum-tss</text></g>`;
    return "";
  }

  function dad(m) {
    const plaid = [126, 136, 146, 156, 166, 176, 186, 196].map((y) => `<line x1="80" y1="${y}" x2="140" y2="${y}" stroke="${C.plaidLine}" stroke-width="1.4" opacity=".55"/>`).join("") +
      [88, 98, 108, 118, 128].map((x) => `<line x1="${x}" y1="122" x2="${x}" y2="204" stroke="${C.plaidLine}" stroke-width="1.4" opacity=".55"/>`).join("");
    return `
      <ellipse cx="110" cy="292" rx="44" ry="6" fill="#000" opacity=".12"/>
      <rect x="93" y="198" width="15" height="86" rx="6" fill="${C.khaki}"/>
      <rect x="111" y="198" width="15" height="86" rx="6" fill="${C.khaki}"/>
      <path d="M88 284 h21 v7 h-24 Q84 286 88 284Z M110 284 h21 Q135 286 134 291 h-24Z" fill="${C.shoe}"/>
      <g class="breathe dad-body">
        <rect x="90" y="196" width="38" height="8" rx="2" fill="${C.hatBand}"/>
        <rect x="82" y="120" width="56" height="82" rx="14" fill="${C.plaid}"/>
        <clipPath id="torsoClip"><rect x="82" y="120" width="56" height="82" rx="14"/></clipPath>
        <g clip-path="url(#torsoClip)">${plaid}</g>
        <path d="M82 134 Q82 120 96 120 L100 120 L102 202 L86 202 Q82 202 82 196Z" fill="${C.vest}"/>
        <path d="M138 134 Q138 120 124 120 L120 120 L118 202 L134 202 Q138 202 138 196Z" fill="${C.vest}"/>
        <path d="M84 132 Q70 158 80 182" stroke="${C.plaid}" stroke-width="14" fill="none" stroke-linecap="round"/>
        <g><rect x="70" y="172" width="20" height="22" rx="3" fill="${C.mug}" stroke="${C.line}" stroke-width="1.2"/>
          <path d="M70 178 q-7 4 0 10" stroke="${C.line}" stroke-width="2" fill="none"/>
          <text x="80" y="186" font-size="5.2" text-anchor="middle" font-family="sans-serif" font-weight="700" fill="${C.line}">DAD</text>
          <circle cx="82" cy="178" r="7" fill="${C.dadSkin}"/></g>
      </g>
      <g class="dad-arm">${dadArm(m)}</g>
      <g class="bob" data-who="dad"><g class="head dad-head">
        <rect x="101" y="108" width="14" height="16" fill="${C.dadSkinShade}"/>
        <ellipse cx="82" cy="96" rx="5.5" ry="8" fill="${C.dadSkinShade}"/>
        <ellipse cx="134" cy="96" rx="5.5" ry="8" fill="${C.dadSkinShade}"/>
        <ellipse cx="108" cy="94" rx="26" ry="29" fill="${C.dadSkin}"/>
        <path d="M83 100 Q85 126 108 126 Q131 126 133 100 Q128 117 108 118 Q88 117 83 100Z" fill="${C.stubble}" opacity=".42"/>
        <ellipse cx="108" cy="100" rx="3.8" ry="5" fill="${C.dadSkinShade}"/>
        <ellipse cx="92" cy="104" rx="4" ry="2.4" fill="${C.cheek}" opacity="${m === "proud" || m === "cheesy" ? 0.55 : 0.25}"/>
        <ellipse cx="124" cy="104" rx="4" ry="2.4" fill="${C.cheek}" opacity="${m === "proud" || m === "cheesy" ? 0.55 : 0.25}"/>
        <g class="blink" style="animation-delay:-1.3s">${dadEyes(m)}</g>
        <g class="brows">${dadBrows(m)}</g>
        <g class="mouth" data-mouth="dad">${dadMouth(m)}</g>
        <path d="M80 74 Q82 52 108 50 Q134 52 136 74Z" fill="${C.hat}"/>
        <rect x="81" y="68" width="54" height="7" fill="${C.hatBand}"/>
        <path d="M68 77 Q108 66 148 77 Q148 84 108 79 Q68 84 68 77Z" fill="${C.hat}" stroke="${C.hatBand}" stroke-width="1.5"/>
      </g></g>
      ${dadExtra(m)}`;
  }

  // ---------- Kids ----------
  function kidEyes(cx, cy, m) {
    const L = cx - 8, R = cx + 8, Y = cy - 1;
    switch (m) {
      case "wait": return eye(L, Y, 4.6, -1.8, 0) + eye(R, Y, 4.6, -1.8, 0);
      case "amazed": return eye(L, Y, 5.6, 0, 0) + eye(R, Y, 5.6, 0, 0);
      case "groan": return eye(L, Y, 4.4, 0, -2.6) + eye(R, Y, 4.4, 0, -2.6) +
        `<path d="M${L - 5} ${Y - 1.6} h10 M${R - 5} ${Y - 1.6} h10" stroke="${C.line}" stroke-width="1.8"/>`;
      case "cringe": return squint(L, Y, -1, 4.2) + squint(R, Y, 1, 4.2);
      case "laugh": return happyEye(L, Y, 5) + happyEye(R, Y, 5);
      default: return eye(L, Y, 4.4, -1.2, 0) + eye(R, Y, 4.4, -1.2, 0);
    }
  }
  function kidBrows(cx, cy, m) {
    const L = cx - 8, R = cx + 8, Y = cy - 1;
    switch (m) {
      case "wait": return brow(L, Y - 11, 1, 5) + brow(R, Y - 11, -1, 5);
      case "amazed": return brow(L, Y - 14, 2, 5) + brow(R, Y - 14, -2, 5);
      case "groan": return brow(L, Y - 9, -2.5, 5) + brow(R, Y - 9, 2.5, 5);
      case "cringe": return brow(L, Y - 10, 3, 5) + brow(R, Y - 10, -3, 5);
      case "laugh": return brow(L, Y - 12, -1, 5) + brow(R, Y - 12, 1, 5);
      default: return brow(L, Y - 10, 0.5, 5) + brow(R, Y - 10, -0.5, 5);
    }
  }
  function kidMouth(cx, cy, m) {
    const y = cy + 11;
    switch (m) {
      case "wait": return `<ellipse cx="${cx}" cy="${y}" rx="3" ry="3.6" fill="${C.mouth}" stroke="${C.line}" stroke-width="1.4"/>`;
      case "amazed": return `<ellipse cx="${cx}" cy="${y + 1}" rx="5.5" ry="7" fill="${C.mouth}" stroke="${C.line}" stroke-width="1.6"/><ellipse cx="${cx}" cy="${y + 4.5}" rx="3.4" ry="2.4" fill="${C.tongue}"/>`;
      case "groan": return `<path d="M${cx - 8} ${y + 3} Q${cx} ${y - 4} ${cx + 8} ${y + 3}" stroke="${C.line}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
      case "cringe": return `<path d="M${cx - 9} ${y} h18 v4 h-18Z" fill="#fff" stroke="${C.line}" stroke-width="1.8" stroke-linejoin="round"/><path d="M${cx - 3} ${y} v4 M${cx + 3} ${y} v4" stroke="${C.line}" stroke-width="1"/>`;
      case "laugh": return `<path d="M${cx - 9} ${y - 3} Q${cx} ${y + 13} ${cx + 9} ${y - 3}Z" fill="${C.mouth}" stroke="${C.line}" stroke-width="1.8" stroke-linejoin="round"/><path d="M${cx - 5} ${y + 4} Q${cx} ${y + 8} ${cx + 5} ${y + 4}" fill="${C.tongue}"/>`;
      default: return `<path d="M${cx - 5} ${y - 1} Q${cx} ${y + 3} ${cx + 5} ${y - 1}" stroke="${C.line}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    }
  }

  // Arms change with the mood. Returns [behind the head, in front of the head].
  function kidArms(cx, cy, m, color, skin) {
    const sleeve = (d) => `<path d="${d}" stroke="${color}" stroke-width="12" fill="none" stroke-linecap="round"/>`;
    const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="${skin}" stroke="${C.line}" stroke-width=".7"/>`;
    const sy = 180; // shoulders
    const lapL = sleeve(`M${cx - 22} ${sy} Q${cx - 32} 202 ${cx - 14} 214`) + hand(cx - 13, 214);
    const lapR = sleeve(`M${cx + 22} ${sy} Q${cx + 32} 202 ${cx + 14} 214`) + hand(cx + 13, 214);
    switch (m) {
      case "amazed": // hands flat on both cheeks
        return ["", sleeve(`M${cx - 22} ${sy} Q${cx - 40} ${cy + 30} ${cx - 28} ${cy + 8}`) + hand(cx - 27, cy + 6) +
                    sleeve(`M${cx + 22} ${sy} Q${cx + 40} ${cy + 30} ${cx + 28} ${cy + 8}`) + hand(cx + 27, cy + 6)];
      case "groan": // face-palm over the forehead
        return [lapL, sleeve(`M${cx + 22} ${sy} Q${cx + 36} ${cy + 10} ${cx + 10} ${cy - 10}`) +
                    `<ellipse cx="${cx + 4}" cy="${cy - 13}" rx="14" ry="8" fill="${skin}" stroke="${C.line}" stroke-width=".8" transform="rotate(-14 ${cx + 4} ${cy - 13})"/>`];
      case "cringe": // hugging themselves
        return [sleeve(`M${cx - 22} ${sy} Q${cx - 26} 204 ${cx + 10} 198`) + hand(cx + 12, 197) +
                sleeve(`M${cx + 22} ${sy} Q${cx + 26} 206 ${cx - 10} 202`) + hand(cx - 12, 201), ""];
      case "laugh": // holding the belly
        return [sleeve(`M${cx - 22} ${sy} Q${cx - 30} 206 ${cx - 6} 208`) + hand(cx - 4, 207) +
                sleeve(`M${cx + 22} ${sy} Q${cx + 30} 206 ${cx + 6} 208`) + hand(cx + 4, 207), ""];
      default:
        return [lapL + lapR, ""];
    }
  }

  function star(x, y, r, fill) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = (Math.PI / 5) * i - Math.PI / 2, rr = i % 2 ? r * 0.45 : r;
      pts.push(`${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`);
    }
    return `<polygon points="${pts.join(" ")}" fill="${fill}" stroke="${C.line}" stroke-width=".8"/>`;
  }

  function kidExtra(cx, cy, m) {
    const top = cy - 62;
    switch (m) {
      case "amazed": return `<g class="pop twinkle">${star(cx - 30, top + 6, 7, "#f3c234")}${star(cx + 30, top, 8, "#f3c234")}${star(cx + 4, top - 12, 5, "#fff")}</g>`;
      case "groan": return `<g class="pop"><path d="M${cx - 16} ${top} q4 -6 8 0 q4 6 8 0 q4 -6 8 0 q4 6 8 0" stroke="${C.line}" stroke-width="2" fill="none"/></g>`;
      case "cringe": return `<g class="pop"><path d="M${cx + 22} ${cy - 20} q5 8 0 12 q-5 -4 0 -12Z" fill="#8fd0f5" stroke="${C.line}" stroke-width=".8"/><path d="M${cx - 30} ${cy - 4} l-6 -3 M${cx - 30} ${cy + 2} l-7 0 M${cx + 30} ${cy - 4} l6 -3 M${cx + 30} ${cy + 2} l7 0" stroke="${C.line}" stroke-width="1.6" stroke-linecap="round"/></g>`;
      case "laugh": return `<g class="pop"><text x="${cx + 26}" y="${top + 10}" font-size="11" font-weight="800" font-family="sans-serif" fill="${C.line}" transform="rotate(12 ${cx + 26} ${top + 10})">HA</text><path d="M${cx - 13} ${cy + 2} q-3 6 0 8 q3 -2 0 -8Z" fill="#8fd0f5"/><path d="M${cx + 13} ${cy + 2} q-3 6 0 8 q3 -2 0 -8Z" fill="#8fd0f5"/></g>`;
      default: return "";
    }
  }

  function kidBody(cx, m, top) {
    return `
      <rect x="${cx - 21}" y="214" width="42" height="14" rx="7" fill="${C.jeans}"/>
      <rect x="${cx - 19}" y="222" width="14" height="46" rx="6" fill="${C.jeans}"/>
      <rect x="${cx + 5}" y="222" width="14" height="46" rx="6" fill="${C.jeans}"/>
      <path d="M${cx - 22} 268 h18 v6 h-20Z M${cx + 4} 268 h18 l2 6 h-20Z" fill="#ffffff" stroke="${C.line}" stroke-width=".8"/>
      ${top}`;
  }

  function nova(m) {
    const cx = 252, cy = 150;
    const body = kidBody(cx, m, `
      <g class="breathe"><rect x="${cx - 24}" y="168" width="48" height="54" rx="14" fill="${C.jacket}"/>
      <path d="M${cx} 170 V220" stroke="${C.jacketShade}" stroke-width="2"/></g>`);
    const [armsBack, armsFront] = kidArms(cx, cy, m, C.jacket, C.novaSkin);
    return `<g class="kid-body">${body}<g class="arms">${armsBack}</g></g>
      <g class="bob" data-who="nova"><g class="head nova-head">
        <rect x="${cx - 5}" y="${cy + 14}" width="10" height="10" fill="${C.novaSkin}"/>
        <circle cx="${cx - 21}" cy="${cy - 24}" r="12.5" fill="${C.novaHair}"/>
        <circle cx="${cx + 21}" cy="${cy - 24}" r="12.5" fill="${C.novaHair}"/>
        <ellipse cx="${cx}" cy="${cy}" rx="21" ry="23" fill="${C.novaSkin}"/>
        <path d="M${cx - 21} ${cy - 4} Q${cx - 19} ${cy - 27} ${cx} ${cy - 25} Q${cx + 19} ${cy - 27} ${cx + 21} ${cy - 4} Q${cx + 10} ${cy - 17} ${cx} ${cy - 16} Q${cx - 10} ${cy - 17} ${cx - 21} ${cy - 4}Z" fill="${C.novaHair}"/>
        <ellipse cx="${cx - 12}" cy="${cy + 8}" rx="3.6" ry="2.2" fill="${C.cheek}" opacity=".45"/>
        <ellipse cx="${cx + 12}" cy="${cy + 8}" rx="3.6" ry="2.2" fill="${C.cheek}" opacity=".45"/>
        <g class="blink" style="animation-delay:-2.6s">${kidEyes(cx, cy, m)}</g>
        <g class="brows">${kidBrows(cx, cy, m)}</g>
        <g class="mouth" data-mouth="nova">${kidMouth(cx, cy, m)}</g>
      </g></g>
      <g class="arms">${armsFront}</g>
      ${kidExtra(cx, cy, m)}`;
  }

  function leo(m) {
    const cx = 330, cy = 148;
    const body = kidBody(cx, m, `
      <g class="breathe"><rect x="${cx - 25}" y="166" width="50" height="56" rx="15" fill="${C.hoodie}"/>
      <path d="M${cx - 14} 200 h28 v12 h-28Z" fill="${C.hoodieShade}" opacity=".6"/>
      <path d="M${cx - 5} 172 v14 M${cx + 5} 172 v14" stroke="#e9eaec" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M${cx - 18} 170 Q${cx} 162 ${cx + 18} 170 Q${cx} 178 ${cx - 18} 170Z" fill="${C.hoodieShade}"/></g>`);
    const [armsBack, armsFront] = kidArms(cx, cy, m, C.hoodie, C.leoSkin);
    return `<g class="kid-body">${body}<g class="arms">${armsBack}</g></g>
      <g class="bob" data-who="leo"><g class="head leo-head">
        <rect x="${cx - 5}" y="${cy + 14}" width="10" height="10" fill="${C.leoSkin}"/>
        <ellipse cx="${cx}" cy="${cy}" rx="21" ry="23" fill="${C.leoSkin}"/>
        <path d="M${cx - 22} ${cy - 2} Q${cx - 25} ${cy - 23} ${cx - 10} ${cy - 27} L${cx - 8} ${cy - 33} L${cx - 1} ${cy - 27} L${cx + 4} ${cy - 34} L${cx + 8} ${cy - 26} L${cx + 15} ${cy - 30} L${cx + 15} ${cy - 23} Q${cx + 24} ${cy - 17} ${cx + 22} ${cy - 2} Q${cx + 16} ${cy - 15} ${cx + 4} ${cy - 14} L${cx - 2} ${cy - 19} L${cx - 6} ${cy - 13} Q${cx - 16} ${cy - 13} ${cx - 22} ${cy - 2}Z" fill="${C.leoHair}"/>
        <ellipse cx="${cx - 12}" cy="${cy + 8}" rx="3.6" ry="2.2" fill="${C.cheek}" opacity=".4"/>
        <ellipse cx="${cx + 12}" cy="${cy + 8}" rx="3.6" ry="2.2" fill="${C.cheek}" opacity=".4"/>
        <g class="blink" style="animation-delay:-0.7s">${kidEyes(cx, cy, m)}</g>
        <g class="brows">${kidBrows(cx, cy, m)}</g>
        <g class="mouth" data-mouth="leo">${kidMouth(cx, cy, m)}</g>
      </g></g>
      <g class="arms">${armsFront}</g>
      ${kidExtra(cx, cy, m)}`;
  }

  function room() {
    return `
      <rect width="400" height="300" fill="${C.wall}"/>
      <rect y="0" width="400" height="16" fill="${C.wallShade}"/>
      <rect x="20" y="34" width="58" height="74" rx="3" fill="${C.frame}"/>
      <rect x="25" y="39" width="48" height="64" fill="${C.sky}"/>
      <circle cx="58" cy="54" r="7" fill="#fff3b0"/>
      <path d="M49 39 V103 M25 71 H73" stroke="${C.frame}" stroke-width="3"/>
      <rect x="190" y="34" width="34" height="26" rx="2" fill="#fff" stroke="${C.hatBand}" stroke-width="3"/>
      <path d="M194 54 l8 -10 l6 6 l5 -4 l7 8Z" fill="${C.vest}"/>
      <rect y="250" width="400" height="50" fill="${C.floor}"/>
      <path d="M0 262 H400 M0 280 H400" stroke="${C.floorDark}" stroke-width="1.2" opacity=".6"/>
      <ellipse cx="200" cy="284" rx="170" ry="13" fill="${C.rug}" opacity=".85"/>
      <rect x="212" y="152" width="164" height="68" rx="16" fill="${C.couchDark}"/>
      <rect x="204" y="198" width="180" height="54" rx="12" fill="${C.couch}"/>
      <rect x="198" y="180" width="20" height="70" rx="9" fill="${C.couchDark}"/>
      <rect x="370" y="180" width="20" height="70" rx="9" fill="${C.couchDark}"/>
      <rect x="210" y="250" width="8" height="10" fill="${C.line}"/><rect x="372" y="250" width="8" height="10" fill="${C.line}"/>`;
  }

  const CSS = `
    .head { transform-box: view-box; transition: transform .45s cubic-bezier(.3,1.5,.5,1); }
    .dad-head { transform-origin: 108px 124px; transform: scale(1.28); }
    .nova-head { transform-origin: 252px 172px; transform: scale(1.32); }
    .leo-head { transform-origin: 330px 170px; transform: scale(1.32); }
    svg[data-dad=ask] .dad-head { transform: scale(1.28) rotate(-5deg); }
    svg[data-dad=think] .dad-head { transform: scale(1.28) rotate(8deg) translateY(-2px); }
    svg[data-dad=proud] .dad-head { transform: scale(1.32) rotate(-7deg) translateY(-3px); }
    svg[data-dad=cheesy] .dad-head { transform: scale(1.3) rotate(9deg); }
    svg[data-kids=wait] .nova-head { transform: scale(1.32) rotate(-9deg) translateX(-4px); }
    svg[data-kids=wait] .leo-head { transform: scale(1.32) rotate(-7deg) translateX(-5px); }
    svg[data-kids=amazed] .nova-head, svg[data-kids=amazed] .leo-head { transform: scale(1.42) translateY(-3px); }
    svg[data-kids=groan] .nova-head { transform: scale(1.3) rotate(10deg) translateY(4px); }
    svg[data-kids=groan] .leo-head { transform: scale(1.3) rotate(-12deg) translateY(4px); }
    svg[data-kids=cringe] .nova-head { transform: scale(1.26) rotate(8deg) translateX(5px); }
    svg[data-kids=cringe] .leo-head { transform: scale(1.26) rotate(9deg) translateX(6px); }
    svg[data-kids=laugh] .nova-head { transform: scale(1.34) rotate(-10deg); }
    svg[data-kids=laugh] .leo-head { transform: scale(1.34) rotate(10deg); }
    .bob, .g-nova, .g-leo { transform-box: view-box; }
    .bob.talking { animation: talkbob .32s ease-in-out infinite alternate; }
    @keyframes talkbob { from { transform: translateY(0) } to { transform: translateY(-2.2px) } }
    .blink { transform-box: fill-box; transform-origin: center; animation: blink 4.3s infinite; }
    @keyframes blink { 0%, 94%, 100% { transform: scaleY(1) } 96.5% { transform: scaleY(.1) } }
    .breathe { transform-box: fill-box; transform-origin: center bottom; animation: breathe 3.4s ease-in-out infinite; }
    @keyframes breathe { 50% { transform: scaleY(1.025) } }
    .pop { transform-box: fill-box; transform-origin: center; animation: pop .45s cubic-bezier(.3,1.8,.5,1) both; }
    @keyframes pop { from { transform: scale(0); opacity: 0 } to { transform: scale(1); opacity: 1 } }
    .twinkle polygon { transform-box: fill-box; transform-origin: center; animation: twinkle 1s ease-in-out infinite alternate; }
    @keyframes twinkle { to { transform: rotate(20deg) scale(1.15) } }
    svg[data-kids=amazed] .g-nova, svg[data-kids=amazed] .g-leo { animation: jump .5s cubic-bezier(.3,1.6,.5,1); }
    @keyframes jump { 40% { transform: translateY(-14px) } 100% { transform: translateY(0) } }
    svg[data-kids=laugh] .g-nova, svg[data-kids=laugh] .g-leo { animation: shake .18s linear infinite; }
    @keyframes shake { 25% { transform: translate(-1.2px, -1px) rotate(-1deg) } 75% { transform: translate(1.2px, 0) rotate(1deg) } }
    svg[data-kids=groan] .g-nova, svg[data-kids=groan] .g-leo { transform: translateY(5px); transition: transform .4s; }
    svg[data-kids=cringe] .g-nova { transform: translateX(4px) scale(.97); transform-origin: 252px 268px; transition: transform .3s; }
    svg[data-kids=cringe] .g-leo { transform: translateX(6px) scale(.97); transform-origin: 330px 268px; transition: transform .3s; }
    @media (prefers-reduced-motion: reduce) {
      .head, .bob.talking, .blink, .breathe, .pop, .twinkle polygon, .g-nova, .g-leo { animation: none !important; transition: none !important; }
    }`;

  let svg = null;
  const state = { dad: "idle", kids: "listen" };
  const mouthMood = { dad: () => dadMouth(state.dad), nova: () => kidMouth(252, 150, state.kids), leo: () => kidMouth(330, 148, state.kids) };
  const talkAt = { dad: [108, 106, 9, 0.6], nova: [252, 160, 7, 0.5], leo: [330, 158, 7, 0.4] };

  function draw() {
    svg.setAttribute("data-dad", state.dad);
    svg.setAttribute("data-kids", state.kids);
    svg.querySelector(".g-dad").innerHTML = dad(state.dad);
    svg.querySelector(".g-nova").innerHTML = nova(state.kids);
    svg.querySelector(".g-leo").innerHTML = leo(state.kids);
  }

  function mount(el) {
    el.innerHTML = `<svg viewBox="0 0 400 300" role="img" aria-label="Dad in a bucket hat stands in the living room; Nova and Leo sit on the couch" xmlns="http://www.w3.org/2000/svg">
      <style>${CSS}</style>${room()}<g class="g-dad"></g><g class="g-nova"></g><g class="g-leo"></g></svg>`;
    svg = el.querySelector("svg");
    draw();
  }

  function set(next) {
    Object.assign(state, next);
    draw();
  }

  // Lip sync: level 0..1 from the voice; null puts the mood's mouth back.
  function talk(who, level) {
    if (!svg) return;
    const m = svg.querySelector(`[data-mouth="${who}"]`);
    const b = svg.querySelector(`.bob[data-who="${who}"]`);
    if (!m) return;
    if (level == null) {
      m.innerHTML = mouthMood[who]();
      b && b.classList.remove("talking");
      return;
    }
    const [x, y, w, smile] = talkAt[who];
    m.innerHTML = talkMouth(x, y, w, Math.max(0, Math.min(1, level)), smile);
    b && b.classList.add("talking");
  }

  root.RobodadScene = { mount, set, talk };
})(this);
