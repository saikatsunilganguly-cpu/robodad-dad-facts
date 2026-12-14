// The living-room scene: Dad (bucket hat, plaid shirt, green vest) asks, Nova and Leo react.
// Drawn in SVG so the faces can change: RobodadScene.set({ dad, kids }) swaps expressions.
//   dad:  "idle" | "ask" | "think" | "proud" | "cheesy"
//   kids: "listen" | "wait" | "amazed" | "groan" | "cringe" | "laugh"
(function (root) {
  const C = {
    wall: "#d6e4dd", wallShade: "#c5d7cf", floor: "#b98656", floorDark: "#a37447", rug: "#e7c56b",
    sky: "#9fd3f0", frame: "#ffffff", couch: "#4f7395", couchDark: "#3f5f7d",
    line: "#2a2420",
    dadSkin: "#e6b48f", dadSkinShade: "#d39e78", stubble: "#6b4f3f",
    hat: "#b9a27a", hatBand: "#8c7553", plaid: "#c0392f", plaidLine: "#8e231c", vest: "#3d6b4a",
    khaki: "#c9b48a", shoe: "#5a3d2b", mug: "#f5f1e8",
    novaSkin: "#8a5a3b", novaHair: "#2b1a12", jacket: "#f2b632", jacketShade: "#d99a1c",
    leoSkin: "#e8bf9b", leoHair: "#1d1b1c", hoodie: "#8f949a", hoodieShade: "#787d83", jeans: "#4a6590",
  };

  const eye = (x, y, r = 3.2, px = 0, py = 0) =>
    `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.15}" fill="#fff"/><circle cx="${x + px}" cy="${y + py}" r="${r * 0.6}" fill="${C.line}"/>`;
  const happyEye = (x, y, w = 4) => `<path d="M${x - w} ${y + 1} Q${x} ${y - 4} ${x + w} ${y + 1}" stroke="${C.line}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  const squint = (x, y, dir) => `<path d="M${x - 3.5} ${y - 2.5} L${x + 3.5 * dir} ${y} L${x - 3.5} ${y + 2.5}" stroke="${C.line}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const brow = (x, y, tilt, w = 5) => `<path d="M${x - w} ${y + tilt} L${x + w} ${y - tilt}" stroke="${C.line}" stroke-width="2.2" stroke-linecap="round"/>`;

  // ---------- Dad ----------
  function dadFace(m) {
    const L = 100, R = 116, Y = 92;
    let eyes, brows, mouth;
    switch (m) {
      case "ask":
        eyes = eye(L, Y, 3.2, 0.6, 0) + eye(R, Y, 3.2, 0.6, 0);
        brows = brow(L, Y - 8, 1.5) + brow(R, Y - 9, -1);
        mouth = `<path d="M101 107 Q108 114 115 107 Z" fill="${C.line}"/>`;
        break;
      case "think":
        eyes = eye(L, Y, 3.2, 1, -1.4) + eye(R, Y, 3.2, 1, -1.4);
        brows = brow(L, Y - 9, 0) + brow(R, Y - 8, -2);
        mouth = `<path d="M103 108 Q109 106 114 109" stroke="${C.line}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
        break;
      case "proud":
        eyes = happyEye(L, Y) + happyEye(R, Y);
        brows = brow(L, Y - 9, 1) + brow(R, Y - 9, -1);
        mouth = `<path d="M99 105 Q108 116 118 105" stroke="${C.line}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
        break;
      case "cheesy":
        eyes = eye(L, Y, 3.2, 0.5, 0) + `<path d="M${R - 4} ${Y} L${R + 4} ${Y}" stroke="${C.line}" stroke-width="2.2" stroke-linecap="round"/>`;
        brows = brow(L, Y - 10, 2) + brow(R, Y - 7, -1.5);
        mouth = `<path d="M98 104 Q108 118 119 104 Z" fill="#fff" stroke="${C.line}" stroke-width="2" stroke-linejoin="round"/><path d="M99 107 L118 107" stroke="${C.line}" stroke-width="1"/>`;
        break;
      default:
        eyes = eye(L, Y) + eye(R, Y);
        brows = brow(L, Y - 8, 0.5) + brow(R, Y - 8, -0.5);
        mouth = `<path d="M102 106 Q108 110 114 106" stroke="${C.line}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    }
    return eyes + brows + mouth;
  }

  function dadArm(m) {
    // His left arm (our right) changes with the mood; the mug arm stays put.
    if (m === "think")
      return `<path d="M136 132 Q150 150 132 158 Q122 150 118 118" stroke="${C.plaid}" stroke-width="13" fill="none" stroke-linecap="round"/>
              <circle cx="117" cy="114" r="6.5" fill="${C.dadSkin}"/>`;
    if (m === "ask" || m === "proud")
      return `<path d="M136 132 Q156 124 158 98" stroke="${C.plaid}" stroke-width="13" fill="none" stroke-linecap="round"/>
              <circle cx="158" cy="92" r="7" fill="${C.dadSkin}"/>
              <rect x="156" y="74" width="4.5" height="14" rx="2.2" fill="${C.dadSkin}"/>`;
    if (m === "cheesy")
      return `<path d="M136 132 Q160 140 168 124" stroke="${C.plaid}" stroke-width="13" fill="none" stroke-linecap="round"/>
              <circle cx="170" cy="119" r="7" fill="${C.dadSkin}"/>
              <rect x="167.5" y="104" width="5" height="12" rx="2.5" fill="${C.dadSkin}"/>`;
    return `<path d="M136 132 Q146 160 142 184" stroke="${C.plaid}" stroke-width="13" fill="none" stroke-linecap="round"/>
            <circle cx="142" cy="188" r="6.5" fill="${C.dadSkin}"/>`;
  }

  function dad(m) {
    const plaid = [126, 136, 146, 156, 166, 176, 186, 196].map((y) => `<line x1="80" y1="${y}" x2="140" y2="${y}" stroke="${C.plaidLine}" stroke-width="1.4" opacity=".55"/>`).join("") +
      [88, 98, 108, 118, 128].map((x) => `<line x1="${x}" y1="122" x2="${x}" y2="204" stroke="${C.plaidLine}" stroke-width="1.4" opacity=".55"/>`).join("");
    return `
      <ellipse cx="110" cy="292" rx="44" ry="6" fill="#000" opacity=".12"/>
      <rect x="93" y="198" width="15" height="86" rx="6" fill="${C.khaki}"/>
      <rect x="111" y="198" width="15" height="86" rx="6" fill="${C.khaki}"/>
      <path d="M88 284 h21 v7 h-24 Q84 286 88 284Z M110 284 h21 Q135 286 134 291 h-24Z" fill="${C.shoe}"/>
      <rect x="90" y="196" width="38" height="8" rx="2" fill="${C.hatBand}"/>
      <g class="dad-torso">
        <rect x="82" y="120" width="56" height="82" rx="14" fill="${C.plaid}"/>
        <clipPath id="torsoClip"><rect x="82" y="120" width="56" height="82" rx="14"/></clipPath>
        <g clip-path="url(#torsoClip)">${plaid}</g>
        <path d="M82 134 Q82 120 96 120 L100 120 L102 202 L86 202 Q82 202 82 196Z" fill="${C.vest}"/>
        <path d="M138 134 Q138 120 124 120 L120 120 L118 202 L134 202 Q138 202 138 196Z" fill="${C.vest}"/>
        <path d="M100 120 L110 134 L120 120" fill="${C.dadSkinShade}"/>
      </g>
      <path d="M84 132 Q70 158 80 182" stroke="${C.plaid}" stroke-width="13" fill="none" stroke-linecap="round"/>
      <g class="dad-mug"><rect x="70" y="172" width="20" height="22" rx="3" fill="${C.mug}" stroke="${C.line}" stroke-width="1.2"/>
        <path d="M70 178 q-7 4 0 10" stroke="${C.line}" stroke-width="2" fill="none"/>
        <text x="80" y="186" font-size="5.2" text-anchor="middle" font-family="sans-serif" font-weight="700" fill="${C.line}">DAD</text>
        <circle cx="82" cy="178" r="6.5" fill="${C.dadSkin}"/></g>
      <g class="dad-arm">${dadArm(m)}</g>
      <rect x="102" y="110" width="13" height="14" fill="${C.dadSkinShade}"/>
      <g class="dad-head">
        <ellipse cx="83" cy="96" rx="5" ry="7" fill="${C.dadSkinShade}"/>
        <ellipse cx="133" cy="96" rx="5" ry="7" fill="${C.dadSkinShade}"/>
        <ellipse cx="108" cy="94" rx="25" ry="28" fill="${C.dadSkin}"/>
        <path d="M84 100 Q86 124 108 124 Q130 124 132 100 Q128 116 108 117 Q88 116 84 100Z" fill="${C.stubble}" opacity=".45"/>
        <ellipse cx="108" cy="99" rx="3.6" ry="4.6" fill="${C.dadSkinShade}"/>
        <g class="dad-face">${dadFace(m)}</g>
        <path d="M80 74 Q82 52 108 50 Q134 52 136 74Z" fill="${C.hat}"/>
        <rect x="81" y="68" width="54" height="7" fill="${C.hatBand}"/>
        <path d="M70 77 Q108 66 146 77 Q146 83 108 79 Q70 83 70 77Z" fill="${C.hat}" stroke="${C.hatBand}" stroke-width="1.5"/>
      </g>`;
  }

  // ---------- Kids ----------
  function kidFace(cx, cy, m, side) {
    const L = cx - 7, R = cx + 7, Y = cy - 1, look = side; // pupils lean toward Dad
    let eyes, brows, mouth, extra = "";
    switch (m) {
      case "wait":
        eyes = eye(L, Y, 3.4, -1.2 * look, 0) + eye(R, Y, 3.4, -1.2 * look, 0);
        brows = brow(L, Y - 8, 0) + brow(R, Y - 8, 0);
        mouth = `<ellipse cx="${cx}" cy="${cy + 9}" rx="2.4" ry="3" fill="${C.line}"/>`;
        break;
      case "amazed":
        eyes = eye(L, Y, 4.2, 0, 0) + eye(R, Y, 4.2, 0, 0);
        brows = brow(L, Y - 10, -1.5, 4.5) + brow(R, Y - 10, 1.5, 4.5);
        mouth = `<ellipse cx="${cx}" cy="${cy + 10}" rx="4.6" ry="5.4" fill="${C.line}"/><ellipse cx="${cx}" cy="${cy + 12.5}" rx="2.8" ry="2" fill="#e57373"/>`;
        extra = `<path d="M${cx + 20} ${cy - 22} l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2Z" fill="#f3c234"/>`;
        break;
      case "groan":
        eyes = eye(L, Y, 3.3, 0, -2) + eye(R, Y, 3.3, 0, -2) +
          `<path d="M${L - 4} ${Y - 1.5} h8 M${R - 4} ${Y - 1.5} h8" stroke="${C.line}" stroke-width="1.6"/>`;
        brows = brow(L, Y - 7, -1.5) + brow(R, Y - 7, 1.5);
        mouth = `<path d="M${cx - 6} ${cy + 11} Q${cx} ${cy + 6} ${cx + 6} ${cy + 11}" stroke="${C.line}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
        break;
      case "cringe":
        eyes = squint(L, Y, 1) + squint(R, Y, -1);
        brows = brow(L, Y - 8, -2) + brow(R, Y - 8, 2);
        mouth = `<path d="M${cx - 7} ${cy + 10} l3.5 -2 l3.5 2 l3.5 -2 l3.5 2" stroke="${C.line}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
        break;
      case "laugh":
        eyes = happyEye(L, Y, 4) + happyEye(R, Y, 4);
        brows = brow(L, Y - 9, 1) + brow(R, Y - 9, -1);
        mouth = `<path d="M${cx - 7} ${cy + 6} Q${cx} ${cy + 18} ${cx + 7} ${cy + 6}Z" fill="${C.line}"/><path d="M${cx - 4} ${cy + 12} Q${cx} ${cy + 15} ${cx + 4} ${cy + 12}" fill="#e57373"/>`;
        break;
      default:
        eyes = eye(L, Y, 3.2, -0.8 * look, 0) + eye(R, Y, 3.2, -0.8 * look, 0);
        brows = brow(L, Y - 8, 0.5) + brow(R, Y - 8, -0.5);
        mouth = `<path d="M${cx - 4} ${cy + 9} Q${cx} ${cy + 12} ${cx + 4} ${cy + 9}" stroke="${C.line}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    }
    return eyes + brows + mouth + extra;
  }

  function nova(m) {
    const cx = 252, cy = 150;
    return `
      <rect x="${cx - 21}" y="214" width="42" height="14" rx="7" fill="${C.jeans}"/>
      <rect x="${cx - 19}" y="222" width="14" height="46" rx="6" fill="${C.jeans}"/>
      <rect x="${cx + 5}" y="222" width="14" height="46" rx="6" fill="${C.jeans}"/>
      <path d="M${cx - 22} 268 h18 v6 h-20Z M${cx + 4} 268 h18 l2 6 h-20Z" fill="#ffffff" stroke="${C.line}" stroke-width=".8"/>
      <rect x="${cx - 24}" y="168" width="48" height="54" rx="14" fill="${C.jacket}"/>
      <path d="M${cx} 170 V220" stroke="${C.jacketShade}" stroke-width="2"/>
      <path d="M${cx - 22} 180 Q${cx - 32} 202 ${cx - 14} 214" stroke="${C.jacket}" stroke-width="11" fill="none" stroke-linecap="round"/>
      <path d="M${cx + 22} 180 Q${cx + 32} 202 ${cx + 14} 214" stroke="${C.jacket}" stroke-width="11" fill="none" stroke-linecap="round"/>
      <rect x="${cx - 5}" y="${cy + 14}" width="10" height="10" fill="${C.novaSkin}"/>
      <circle cx="${cx - 20}" cy="${cy - 24}" r="12" fill="${C.novaHair}"/>
      <circle cx="${cx + 20}" cy="${cy - 24}" r="12" fill="${C.novaHair}"/>
      <ellipse cx="${cx}" cy="${cy}" rx="20" ry="22" fill="${C.novaSkin}"/>
      <path d="M${cx - 20} ${cy - 4} Q${cx - 18} ${cy - 26} ${cx} ${cy - 24} Q${cx + 18} ${cy - 26} ${cx + 20} ${cy - 4} Q${cx + 10} ${cy - 16} ${cx} ${cy - 15} Q${cx - 10} ${cy - 16} ${cx - 20} ${cy - 4}Z" fill="${C.novaHair}"/>
      ${kidFace(cx, cy, m, 1)}`;
  }

  function leo(m) {
    const cx = 330, cy = 148;
    return `
      <rect x="${cx - 21}" y="214" width="42" height="14" rx="7" fill="${C.jeans}"/>
      <rect x="${cx - 19}" y="222" width="14" height="46" rx="6" fill="${C.jeans}"/>
      <rect x="${cx + 5}" y="222" width="14" height="46" rx="6" fill="${C.jeans}"/>
      <path d="M${cx - 22} 268 h18 v6 h-20Z M${cx + 4} 268 h18 l2 6 h-20Z" fill="#ffffff" stroke="${C.line}" stroke-width=".8"/>
      <rect x="${cx - 25}" y="166" width="50" height="56" rx="15" fill="${C.hoodie}"/>
      <path d="M${cx - 14} 200 h28 v12 h-28Z" fill="${C.hoodieShade}" opacity=".6" rx="3"/>
      <path d="M${cx - 5} 172 v14 M${cx + 5} 172 v14" stroke="#e9eaec" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M${cx - 23} 178 Q${cx - 34} 200 ${cx - 15} 212" stroke="${C.hoodie}" stroke-width="12" fill="none" stroke-linecap="round"/>
      <path d="M${cx + 23} 178 Q${cx + 34} 200 ${cx + 15} 212" stroke="${C.hoodie}" stroke-width="12" fill="none" stroke-linecap="round"/>
      <path d="M${cx - 18} 170 Q${cx} 162 ${cx + 18} 170 Q${cx} 178 ${cx - 18} 170Z" fill="${C.hoodieShade}"/>
      <rect x="${cx - 5}" y="${cy + 14}" width="10" height="10" fill="${C.leoSkin}"/>
      <ellipse cx="${cx}" cy="${cy}" rx="20" ry="22" fill="${C.leoSkin}"/>
      <path d="M${cx - 21} ${cy - 2} Q${cx - 24} ${cy - 22} ${cx - 10} ${cy - 26} L${cx - 8} ${cy - 32} L${cx - 1} ${cy - 26} L${cx + 4} ${cy - 33} L${cx + 8} ${cy - 25} L${cx + 15} ${cy - 29} L${cx + 15} ${cy - 22} Q${cx + 23} ${cy - 16} ${cx + 21} ${cy - 2} Q${cx + 16} ${cy - 14} ${cx + 4} ${cy - 13} L${cx - 2} ${cy - 18} L${cx - 6} ${cy - 12} Q${cx - 16} ${cy - 12} ${cx - 21} ${cy - 2}Z" fill="${C.leoHair}"/>
      ${kidFace(cx, cy, m, 1)}`;
  }

  function room() {
    return `
      <rect width="400" height="300" fill="${C.wall}"/>
      <rect y="0" width="400" height="16" fill="${C.wallShade}"/>
      <rect x="20" y="34" width="58" height="74" rx="3" fill="${C.frame}"/>
      <rect x="25" y="39" width="48" height="64" fill="${C.sky}"/>
      <circle cx="58" cy="54" r="7" fill="#fff3b0"/>
      <path d="M49 39 V103 M25 71 H73" stroke="${C.frame}" stroke-width="3"/>
      <rect x="178" y="44" width="34" height="26" rx="2" fill="#fff" stroke="${C.hatBand}" stroke-width="3"/>
      <path d="M182 64 l8 -10 l6 6 l5 -4 l7 8Z" fill="${C.vest}"/>
      <rect y="250" width="400" height="50" fill="${C.floor}"/>
      <path d="M0 262 H400 M0 280 H400" stroke="${C.floorDark}" stroke-width="1.2" opacity=".6"/>
      <ellipse cx="200" cy="284" rx="170" ry="13" fill="${C.rug}" opacity=".85"/>
      <rect x="212" y="152" width="164" height="68" rx="16" fill="${C.couchDark}"/>
      <rect x="204" y="198" width="180" height="54" rx="12" fill="${C.couch}"/>
      <rect x="198" y="180" width="20" height="70" rx="9" fill="${C.couchDark}"/>
      <rect x="370" y="180" width="20" height="70" rx="9" fill="${C.couchDark}"/>
      <rect x="210" y="250" width="8" height="10" fill="${C.line}"/><rect x="372" y="250" width="8" height="10" fill="${C.line}"/>`;
  }

  let svg = null;
  const state = { dad: "idle", kids: "listen" };

  // Small body moves: lean in for the suspense, bounce when amazed or laughing, slump on a groan.
  const POSE = {
    listen: ["none", "none"],
    wait: ["rotate(-6deg)", "translateX(-4px) rotate(-5deg)"],
    amazed: ["translateY(-7px)", "translateY(-7px)"],
    laugh: ["rotate(4deg)", "rotate(-4deg)"],
    groan: ["translateY(4px) rotate(5deg)", "translateY(4px) rotate(6deg)"],
    cringe: ["rotate(7deg)", "rotate(7deg)"],
  };

  function draw() {
    svg.querySelector(".g-dad").innerHTML = dad(state.dad);
    svg.querySelector(".g-nova").innerHTML = nova(state.kids);
    svg.querySelector(".g-leo").innerHTML = leo(state.kids);
    const [n, l] = POSE[state.kids] || POSE.listen;
    svg.querySelector(".g-nova").style.transform = n;
    svg.querySelector(".g-leo").style.transform = l;
    svg.setAttribute("data-dad", state.dad);
    svg.setAttribute("data-kids", state.kids);
  }

  function mount(el) {
    el.innerHTML = `<svg viewBox="0 0 400 300" role="img" aria-label="Dad in a bucket hat stands in the living room; Nova and Leo sit on the couch" xmlns="http://www.w3.org/2000/svg">
      ${room()}<g class="g-dad"></g><g class="g-kids"><g class="g-nova"></g><g class="g-leo"></g></g>
      <style>.g-nova,.g-leo{transform-box:view-box;transition:transform .35s cubic-bezier(.3,1.6,.5,1)}
        .g-nova{transform-origin:252px 268px}.g-leo{transform-origin:330px 268px}
        @media (prefers-reduced-motion: reduce){.g-nova,.g-leo{transition:none}}</style></svg>`;
    svg = el.querySelector("svg");
    draw();
  }

  function set(next) {
    Object.assign(state, next);
    draw();
  }

  root.RobodadScene = { mount, set };
})(this);
