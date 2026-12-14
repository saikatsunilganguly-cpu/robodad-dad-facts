// The living-room scene: Trail Dad asks, Nova and Leo react. A waist-up shot like the Shorts,
// drawn in SVG with shaded faces so expressions come from eyes, brows and mouths.
//   RobodadScene.set({ dad, kids })   moods
//     dad:  "idle" | "ask" | "think" | "proud" | "cheesy"
//     kids: "listen" | "wait" | "amazed" | "groan" | "cringe" | "laugh"
//   RobodadScene.talk(who, level)     who: "dad" | "nova" | "leo"; level 0..1 opens the mouth,
//                                     null puts the mood's mouth back (call every frame while speaking)
(function (root) {
  const INK = "#2b211c";

  const CAST = {
    dad: { cx: 118, cy: 84, rx: 28, ry: 33, eyeDX: 11.6, eyeY: 0, eyeW: 7.4, eyeH: 5.4, mouthY: 21, mouthW: 9.5,
           skin: "#e8b590", shade: "#c98e6a", light: "#f6cfb0", iris: "#5b3a22", brow: "#5a3a26", lip: "#b5655a" },
    nova: { cx: 258, cy: 132, rx: 23, ry: 25, eyeDX: 9.8, eyeY: 1, eyeW: 7.4, eyeH: 6.6, mouthY: 14, mouthW: 6.5, lid: 2.3,
            skin: "#8d5a3a", shade: "#6c4129", light: "#a8714d", iris: "#3a2214", brow: "#24150d", lip: "#6e3428" },
    leo: { cx: 340, cy: 122, rx: 23.5, ry: 27, eyeDX: 10, eyeY: 1, eyeW: 7.2, eyeH: 6, mouthY: 15.5, mouthW: 7,
           skin: "#ebc3a0", shade: "#cf9c78", light: "#f8dcc2", iris: "#4a3424", brow: "#1d1a1b", lip: "#b8746a" },
  };

  // Expressions as numbers. lid: 0 open, 1 closed. brow: raise (px up) and tilt (inner end up = worried).
  // mouth: smile -1..1, open 0..1, teeth (clenched grin).
  const DAD_FACES = {
    idle:   { lidT: .12, lidB: .1, gx: .6, gy: 0, raise: 0, tilt: 0, smile: .35, open: 0 },
    ask:    { lidT: .02, lidB: .05, gx: 1.4, gy: 0, raise: 2.5, tilt: -.5, smile: .45, open: .18, browR: 3.5 },
    think:  { lidT: .3, lidB: .1, gx: 1.6, gy: -2.4, raise: 1, tilt: .8, smile: -.1, open: 0, browR: 3 },
    proud:  { lidT: .38, lidB: .38, gx: .6, gy: 0, raise: 1.5, tilt: 0, smile: .9, open: .15 },
    cheesy: { lidT: .2, lidB: .25, gx: 1.6, gy: 0, raise: 2, tilt: 0, smile: 1, open: .35, teeth: true, winkR: true },
  };
  const KID_FACES = {
    listen: { lidT: .08, lidB: .08, gx: -1.4, gy: 0, raise: 0, tilt: 0, smile: .25, open: 0 },
    wait:   { lidT: 0, lidB: 0, gx: -1.8, gy: 0, raise: 2.5, tilt: .3, smile: 0, open: .2 },
    amazed: { lidT: 0, lidB: 0, gx: -.6, gy: -.2, raise: 4.5, tilt: .2, smile: .25, open: .75 },
    groan:  { lidT: .55, lidB: .05, gx: 0, gy: -2.4, raise: -1, tilt: -.9, smile: -.6, open: 0 },
    cringe: { lidT: .7, lidB: .45, gx: .5, gy: 0, raise: -1, tilt: .9, smile: -.25, open: .25, teeth: true },
    laugh:  { lidT: 1, lidB: 1, happy: true, gx: 0, gy: 0, raise: 2, tilt: 0, smile: 1, open: .7 },
  };

  // ---------- face ----------
  function eye(id, x, y, w, h, f, c, side) {
    if (f.happy || (f.winkR && side > 0)) {
      return `<path d="M${x - w} ${y + 1} Q${x} ${y - h * 2.2} ${x + w} ${y + 1}" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    }
    const top = y - h * 2.25 * (1 - f.lidT) - .6;   // Bezier control points: the curve peaks halfway
    const bot = y + h * 1.85 * (1 - f.lidB) + .4;
    const shape = `M${x - w} ${y} Q${x} ${top} ${x + w} ${y} Q${x} ${bot} ${x - w} ${y}Z`;
    const ir = h * 0.92;
    return `<clipPath id="${id}"><path d="${shape}"/></clipPath>
      <path d="${shape}" fill="#fbf8f4"/>
      <g clip-path="url(#${id})">
        <circle cx="${x + f.gx}" cy="${y + f.gy}" r="${ir}" fill="${c.iris}"/>
        <circle cx="${x + f.gx}" cy="${y + f.gy}" r="${ir * .82}" fill="url(#irisShine)"/>
        <circle cx="${x + f.gx}" cy="${y + f.gy}" r="${ir * .45}" fill="#120c09"/>
        <circle cx="${x + f.gx + ir * .35}" cy="${y + f.gy - ir * .38}" r="${ir * .28}" fill="#fff" opacity=".95"/>
        <path d="M${x - w} ${y} Q${x} ${top} ${x + w} ${y}" stroke="${c.shade}" stroke-width="${h * 1.1}" fill="none" opacity=".35"/>
      </g>
      <path d="M${x - w - .6} ${y + .3} Q${x} ${top - .4} ${x + w + .4} ${y - .2}" stroke="${INK}" stroke-width="${c.lid || 1.7}" fill="none" stroke-linecap="round"/>
      <path d="M${x - w * .7} ${bot - (bot - y) * .25} Q${x} ${bot + .6} ${x + w * .7} ${bot - (bot - y) * .25}" stroke="${c.shade}" stroke-width=".8" fill="none" opacity=".35"/>
      <path d="M${x - w * .8} ${top - 2.2 + h * .2} Q${x} ${top - 3.4} ${x + w * .8} ${top - 2.2 + h * .2}" stroke="${c.shade}" stroke-width=".9" fill="none" opacity=".55"/>
      `;
  }

  function brows(c, f) {
    const y = c.cy + c.eyeY - c.eyeH * 2.15 - f.raise;
    const out = [];
    [-1, 1].forEach((s) => {
      const x = c.cx + s * c.eyeDX;
      const extra = s > 0 && f.browR ? f.browR : 0;
      const inner = x - s * c.eyeW * .9, outer = x + s * c.eyeW * 1.2;
      const iy = y - f.tilt * 3 - extra, oy = y + f.tilt * 1.2 - extra + 1;
      out.push(`<path d="M${inner} ${iy} Q${x} ${Math.min(iy, oy) - 2.2} ${outer} ${oy}" stroke="${c.brow}" stroke-width="${c.eyeH * .5}" fill="none" stroke-linecap="round"/>`);
    });
    return out.join("");
  }

  function mouth(c, f) {
    const x = c.cx, y = c.cy + c.mouthY, w = c.mouthW * (1 + Math.max(0, f.smile) * .25 + f.open * .15);
    const lift = f.smile * 3.2;
    const open = f.open * 11;
    if (open < .8) {
      return `<path d="M${x - w * .6} ${y + 1.2 + Math.max(0, f.smile) * 2} Q${x} ${y + 4.4 + Math.max(0, f.smile) * 2} ${x + w * .6} ${y + 1.2 + Math.max(0, f.smile) * 2} Q${x} ${y + 2} ${x - w * .6} ${y + 1.2 + Math.max(0, f.smile) * 2}Z" fill="${c.lip}" opacity=".55"/>
        <path d="M${x - w} ${y - lift} Q${x} ${y + f.smile * 3.5} ${x + w} ${y - lift}" stroke="${c.lip}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <path d="M${x - w * .45} ${y + 3.6 + Math.max(0, f.smile)} Q${x} ${y + 5} ${x + w * .45} ${y + 3.6 + Math.max(0, f.smile)}" stroke="${c.shade}" stroke-width="1" fill="none" opacity=".6"/>`;
    }
    const upper = y - lift * .4 - 1, lower = y + open + Math.max(0, f.smile) * 2;
    const shape = `M${x - w} ${y - lift} Q${x - w * .3} ${upper - 1} ${x} ${upper} Q${x + w * .3} ${upper - 1} ${x + w} ${y - lift} Q${x + w * .55} ${lower} ${x} ${lower} Q${x - w * .55} ${lower} ${x - w} ${y - lift}Z`;
    const id = `m-${c.key}`;
    let inner = `<rect x="${x - w}" y="${upper - 1}" width="${w * 2}" height="${f.teeth ? open + 4 : Math.min(3.4, open * .35)}" fill="#f7f3ec"/>`;
    if (f.teeth) inner += `<path d="M${x - w} ${(upper + lower) / 2} H${x + w}" stroke="#cfc6b8" stroke-width=".8"/>`;
    else inner += `<ellipse cx="${x}" cy="${lower}" rx="${w * .55}" ry="${open * .32}" fill="#d0646a"/>`;
    return `<clipPath id="${id}"><path d="${shape}"/></clipPath>
      <path d="${shape}" fill="#4a1d1f"/>
      <g clip-path="url(#${id})">${inner}</g>
      <path d="${shape}" fill="none" stroke="${c.lip}" stroke-width="1.5" stroke-linejoin="round"/>`;
  }

  function face(key, f) {
    const c = { ...CAST[key], key };
    const ey = c.cy + c.eyeY;
    return `
      <g class="blink">${eye(`e-${key}-l`, c.cx - c.eyeDX, ey, c.eyeW, c.eyeH, f, c, -1)}${eye(`e-${key}-r`, c.cx + c.eyeDX, ey, c.eyeW, c.eyeH, f, c, 1)}</g>
      ${brows(c, f)}
      <g data-mouth="${key}">${mouth(c, f)}</g>`;
  }

  function head(key, back, front) {
    const c = CAST[key];
    const ny = c.cy + c.ry;
    return `<g transform="translate(${c.cx} ${ny}) scale(1.1) translate(${-c.cx} ${-ny})">
      <ellipse cx="${c.cx - c.rx + 1}" cy="${c.cy + 3}" rx="${c.rx * .2}" ry="${c.ry * .24}" fill="${c.shade}"/>
      <ellipse cx="${c.cx + c.rx - 1}" cy="${c.cy + 3}" rx="${c.rx * .2}" ry="${c.ry * .24}" fill="${c.shade}"/>
      ${back}
      <path d="M${c.cx - c.rx} ${c.cy - c.ry * .2} Q${c.cx - c.rx} ${c.cy - c.ry} ${c.cx} ${c.cy - c.ry} Q${c.cx + c.rx} ${c.cy - c.ry} ${c.cx + c.rx} ${c.cy - c.ry * .2} Q${c.cx + c.rx * .98} ${c.cy + c.ry * .6} ${c.cx} ${c.cy + c.ry} Q${c.cx - c.rx * .98} ${c.cy + c.ry * .6} ${c.cx - c.rx} ${c.cy - c.ry * .2}Z" fill="url(#skin-${key})"/>
      <ellipse cx="${c.cx - c.eyeDX - 2}" cy="${c.cy + c.eyeY + c.eyeH * 3}" rx="${c.rx * .2}" ry="${c.ry * .1}" fill="#e2735f" opacity=".2"/>
      <ellipse cx="${c.cx + c.eyeDX + 2}" cy="${c.cy + c.eyeY + c.eyeH * 3}" rx="${c.rx * .2}" ry="${c.ry * .1}" fill="#e2735f" opacity=".2"/>
      <path d="M${c.cx - 2.4} ${c.cy + c.eyeY + 4} Q${c.cx - 3.2} ${c.cy + c.mouthY - 10} ${c.cx - 4.6} ${c.cy + c.mouthY - 8}" stroke="${c.shade}" stroke-width="1.3" fill="none" opacity=".55" stroke-linecap="round"/>
      <ellipse cx="${c.cx}" cy="${c.cy + c.mouthY - 7.4}" rx="${c.rx * .15}" ry="${c.rx * .11}" fill="${c.shade}" opacity=".55"/>
      <ellipse cx="${c.cx + .6}" cy="${c.cy + c.mouthY - 8.4}" rx="${c.rx * .1}" ry="${c.rx * .07}" fill="${c.light}" opacity=".8"/>
      <path d="M${c.cx - c.rx * .13} ${c.cy + c.mouthY - 5.6} q1.4 .9 2.6 0 M${c.cx + c.rx * .13} ${c.cy + c.mouthY - 5.6} q-1.4 .9 -2.6 0" stroke="${c.shade}" stroke-width="1.1" fill="none" stroke-linecap="round"/>
      ${front}</g>`;
  }

  // ---------- Dad: Trail Dad ----------
  function dadArm(m) {
    const sleeve = (d) => `<path d="${d}" stroke="url(#plaidSleeve)" stroke-width="19" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    const skin = CAST.dad.skin;
    if (m === "think") return sleeve("M168 140 Q192 196 168 214 Q140 198 132 128") +
      `<path d="M120 122 q4 -10 14 -6 q8 4 4 12 q-3 6 -10 5 z" fill="${skin}" stroke="${CAST.dad.shade}" stroke-width="1"/>
       <path d="M122 120 q3 -2 6 0" stroke="${CAST.dad.shade}" stroke-width="1" fill="none"/>`;
    if (m === "ask" || m === "proud") return sleeve("M168 140 Q196 206 192 170 L194 150") +
      `<path d="M184 150 Q186 134 200 132 Q212 131 216 138 Q218 142 212 142 L203 142 Q211 145 209 150 Q206 156 196 156 Q186 156 184 150Z" fill="${skin}" stroke="${CAST.dad.shade}" stroke-width="1.1" stroke-linejoin="round"/>
       <path d="M200 132 Q198 124 204 122 Q208 124 206 132" fill="${skin}" stroke="${CAST.dad.shade}" stroke-width="1.1"/>
       <path d="M200 138 Q206 137 212 138" stroke="${CAST.dad.shade}" stroke-width=".8" fill="none"/>`;
    if (m === "cheesy") return sleeve("M168 140 Q192 206 200 186 L206 176") +
      `<rect x="200" y="168" width="17" height="15" rx="6" fill="${skin}" stroke="${CAST.dad.shade}" stroke-width="1"/>
       <rect x="211" y="169" width="14" height="5.2" rx="2.6" fill="${skin}" stroke="${CAST.dad.shade}" stroke-width="1"/>
       <rect x="204" y="160" width="5.2" height="11" rx="2.6" fill="${skin}" stroke="${CAST.dad.shade}" stroke-width="1"/>`;
    return sleeve("M168 140 Q182 210 178 262");
  }

  function dad(m) {
    const f = DAD_FACES[m] || DAD_FACES.idle;
    const plaidH = [150, 166, 182, 198, 214, 230, 246].map((y) => `<path d="M58 ${y} H180" stroke="#7d1c17" stroke-width="2.4" opacity=".55"/><path d="M58 ${y + 4} H180" stroke="#e8b04a" stroke-width=".8" opacity=".5"/>`).join("");
    const plaidV = [72, 88, 104, 120, 136, 152, 168].map((x) => `<path d="M${x} 118 V262" stroke="#7d1c17" stroke-width="2.4" opacity=".45"/>`).join("");
    return `
      <g class="breathe">
        <path d="M60 262 Q58 160 70 140 Q86 122 104 120 L132 120 Q150 122 166 140 Q178 160 176 262Z" fill="url(#plaid)"/>
        <clipPath id="dadTorso"><path d="M60 262 Q58 160 70 140 Q86 122 104 120 L132 120 Q150 122 166 140 Q178 160 176 262Z"/></clipPath>
        <g clip-path="url(#dadTorso)">${plaidH}${plaidV}</g>
        <path d="M104 120 L118 146 L132 120" fill="${CAST.dad.shade}"/>
        <path d="M100 120 L112 146 L104 150 L92 128Z M136 120 L124 146 L132 150 L144 128Z" fill="#a8312a" stroke="#7d1c17" stroke-width="1"/>
        <path d="M60 262 Q58 160 70 140 Q80 130 92 126 L98 262Z" fill="url(#vest)"/>
        <path d="M176 262 Q178 160 166 140 Q156 130 144 126 L138 262Z" fill="url(#vest)"/>
        <path d="M98 262 L92 126 M138 262 L144 126" stroke="#24412d" stroke-width="2"/>
        <rect x="70" y="190" width="18" height="12" rx="2" fill="#35603f" stroke="#24412d" stroke-width="1"/>
        <path d="M70 160 Q56 214 82 226" stroke="url(#plaidSleeve)" stroke-width="19" fill="none" stroke-linecap="round"/>
        <g>
          <path d="M80 200 h30 v30 q0 6 -6 6 h-18 q-6 0 -6 -6z" fill="#f4efe6" stroke="#b9ab96" stroke-width="1.2"/>
          <path d="M110 208 q11 2 0 16" stroke="#e5ddd0" stroke-width="4" fill="none"/>
          <text x="95" y="214" font-size="4.6" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" fill="#3b2f27">WORLD'S</text>
          <text x="95" y="220" font-size="4.6" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" fill="#3b2f27">OKAYEST</text>
          <text x="95" y="227" font-size="6" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" fill="#b23a2e">DAD</text>
          <path d="M76 214 q-4 10 6 14 q8 -2 6 -12 q-4 -6 -12 -2z" fill="${CAST.dad.skin}" stroke="${CAST.dad.shade}" stroke-width="1"/>
        </g>
      </g>
      <g class="dad-arm">${dadArm(m)}</g>
      <path d="M106 106 L106 124 Q118 130 130 124 L130 106Z" fill="${CAST.dad.shade}"/>
      <g class="bob" data-who="dad"><g class="head dad-head">
        ${head("dad",
          `<path d="M90 70 Q88 92 94 100 L96 76Z M146 70 Q148 92 142 100 L140 76Z" fill="#5b3b25"/>`,
          `<path d="M91 86 Q92 116 118 118 Q144 116 145 86 Q142 98 134 104 Q128 100 118 100 Q108 100 102 104 Q94 98 91 86Z" fill="url(#stubble)" opacity=".5"/>
           <path d="M91 86 Q92 116 118 118 Q144 116 145 86 Q142 98 134 104 Q128 100 118 100 Q108 100 102 104 Q94 98 91 86Z" fill="#6b4a36" opacity=".12"/>
           ${face("dad", f)}
           <path d="M89 62 Q90 34 118 32 Q146 34 147 62Z" fill="url(#hatCrown)"/>
           <path d="M90 56 Q118 50 146 56 L147 63 Q118 58 89 63Z" fill="#7d6646"/>
           <path d="M74 66 Q118 52 162 66 Q166 72 118 68 Q70 72 74 66Z" fill="url(#hatBrim)" stroke="#8e7655" stroke-width="1"/>
           <path d="M92 69 Q118 63 144 69 Q118 66 92 69Z" fill="#000" opacity=".12"/>
           <path d="M104 40 Q118 36 132 40" stroke="#e0cfa8" stroke-width="2" fill="none" opacity=".6"/>`)}
      </g></g>`;
  }

  // ---------- Kids ----------
  function kidArms(key, m) {
    const c = CAST[key];
    const nova = key === "nova";
    const col = nova ? "url(#jacket)" : "url(#hoodie)";
    const sx = nova ? [236, 280] : [316, 364]; // shoulders
    const sy = nova ? 166 : 156;
    const sleeve = (d) => `<path d="${d}" stroke="${col}" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    const hand = (x, y, r = 7) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.1}" fill="${c.skin}" stroke="${c.shade}" stroke-width="1"/>`;
    const lap = sleeve(`M${sx[0]} ${sy} Q${sx[0] - 8} ${sy + 50} ${c.cx - 10} ${sy + 66}`) + hand(c.cx - 9, sy + 66) +
                sleeve(`M${sx[1]} ${sy} Q${sx[1] + 8} ${sy + 50} ${c.cx + 10} ${sy + 66}`) + hand(c.cx + 9, sy + 66);
    switch (m) {
      case "amazed":
        return ["", sleeve(`M${sx[0]} ${sy} Q${sx[0] - 14} ${sy + 34} ${c.cx - c.rx - 1} ${c.cy + 12}`) + hand(c.cx - c.rx + 1, c.cy + 9, 7.5) +
                    sleeve(`M${sx[1]} ${sy} Q${sx[1] + 14} ${sy + 34} ${c.cx + c.rx + 1} ${c.cy + 12}`) + hand(c.cx + c.rx - 1, c.cy + 9, 7.5)];
      case "groan":
        return [sleeve(`M${sx[0]} ${sy} Q${sx[0] - 8} ${sy + 50} ${c.cx - 10} ${sy + 66}`) + hand(c.cx - 9, sy + 66),
                sleeve(`M${sx[1]} ${sy} Q${sx[1] + 20} ${sy + 18} ${c.cx + 16} ${c.cy - 6}`) +
                `<ellipse cx="${c.cx + 4}" cy="${c.cy - 12}" rx="14" ry="8.5" fill="${c.skin}" stroke="${c.shade}" stroke-width="1.1" transform="rotate(-8 ${c.cx + 4} ${c.cy - 12})"/>
                 <path d="M${c.cx - 6} ${c.cy - 9} q4 2 8 1 M${c.cx - 2} ${c.cy - 5} q4 1 8 0" stroke="${c.shade}" stroke-width=".9" fill="none"/>`];
      case "cringe":
        return [sleeve(`M${sx[0]} ${sy} Q${sx[0] - 4} ${sy + 34} ${c.cx + 8} ${sy + 28}`) + hand(c.cx + 9, sy + 27) +
                sleeve(`M${sx[1]} ${sy} Q${sx[1] + 4} ${sy + 38} ${c.cx - 8} ${sy + 34}`) + hand(c.cx - 9, sy + 33), ""];
      case "laugh":
        return [sleeve(`M${sx[0]} ${sy} Q${sx[0] - 8} ${sy + 46} ${c.cx - 4} ${sy + 50}`) + hand(c.cx - 3, sy + 50) +
                sleeve(`M${sx[1]} ${sy} Q${sx[1] + 8} ${sy + 46} ${c.cx + 4} ${sy + 46}`) + hand(c.cx + 3, sy + 46), ""];
      default:
        return [lap, ""];
    }
  }

  function nova(m) {
    const f = KID_FACES[m] || KID_FACES.listen;
    const c = CAST.nova;
    const [back, front] = kidArms("nova", m);
    const curls = (x, y, r) => Array.from({ length: 9 }, (_, i) => {
      const a = (i / 9) * Math.PI * 2;
      return `<circle cx="${(x + Math.cos(a) * r * .7).toFixed(1)}" cy="${(y + Math.sin(a) * r * .7).toFixed(1)}" r="${(r * .42).toFixed(1)}" fill="#2a1a10"/>`;
    }).join("") + `<circle cx="${x}" cy="${y}" r="${r * .75}" fill="#2a1a10"/><circle cx="${x - r * .3}" cy="${y - r * .35}" r="${r * .3}" fill="#4a3020" opacity=".6"/>`;
    return `
      <g class="kid">
        <path d="M222 262 Q222 214 232 180 Q240 160 258 158 Q276 160 284 180 Q294 214 294 262Z" fill="url(#jacket)"/>
        <path d="M258 160 V262" stroke="#c98a12" stroke-width="2"/>
        <path d="M248 160 Q258 172 268 160" fill="#f5d27a" stroke="#c98a12" stroke-width="1"/>
        <rect x="236" y="214" width="14" height="10" rx="2" fill="#e0a51c" opacity=".7"/>
        <path d="M232 250 Q258 240 284 250 L290 262 L226 262Z" fill="#46638e"/>
        ${back}
        <path d="M252 148 L252 162 Q258 166 264 162 L264 148Z" fill="${c.shade}"/>
      </g>
      <g class="bob" data-who="nova"><g class="head nova-head">
        ${head("nova", `${curls(233, 104, 17)}${curls(283, 104, 17)}`,
          `<path d="M236 122 Q236 102 258 101 Q280 102 280 122 Q272 111 258 110 Q244 111 236 122Z" fill="#2a1a10"/>
           <path d="M244 106 Q252 103 260 104" stroke="#4a3020" stroke-width="1.4" fill="none" opacity=".7"/>
           ${face("nova", f)}`)}
      </g></g>
      ${front}`;
  }

  function leo(m) {
    const f = KID_FACES[m] || KID_FACES.listen;
    const c = CAST.leo;
    const [back, front] = kidArms("leo", m);
    return `
      <g class="kid">
        <path d="M302 262 Q300 200 310 170 Q320 148 340 146 Q360 148 370 170 Q380 200 378 262Z" fill="url(#hoodie)"/>
        <path d="M318 154 Q340 170 362 154 Q356 146 340 146 Q324 146 318 154Z" fill="#7b8087"/>
        <path d="M335 160 v22 M345 160 v22" stroke="#eef0f2" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M318 222 Q340 214 362 222 L360 244 Q340 238 320 244Z" fill="#7b8087" opacity=".7"/>
        <path d="M306 254 Q340 246 374 254 L378 262 L302 262Z" fill="#46638e"/>
        ${back}
        <path d="M333 140 L333 152 Q340 156 347 152 L347 140Z" fill="${c.shade}"/>
      </g>
      <g class="bob" data-who="leo"><g class="head leo-head">
        ${head("leo", "",
          `${face("leo", f)}
           <path d="M315 116 Q312 92 330 88 Q326 82 336 84 Q340 78 348 84 Q358 80 360 90 Q370 96 366 116 Q364 104 356 100 Q352 106 344 102 Q340 108 334 101 Q326 106 322 100 Q316 106 315 116Z" fill="url(#leoHair)"/>
           <path d="M326 92 Q334 88 342 90 M346 88 Q354 88 358 94" stroke="#4a4a52" stroke-width="1.3" fill="none" opacity=".7"/>`)}
      </g></g>
      ${front}`;
  }

  function room() {
    const books = [["#7a4b3a", 10], ["#3f6b6b", 8], ["#b58b3c", 11], ["#5b4a7a", 9], ["#8a3a32", 10], ["#3d5a3f", 8], ["#c2a46a", 9]];
    let bx = 214;
    const shelf = books.map(([col, w], i) => { const s = `<rect x="${bx}" y="${30 + (i % 3) * 2}" width="${w}" height="${30 - (i % 3) * 2}" rx="1" fill="${col}"/>`; bx += w + 2; return s; }).join("");
    return `
      <rect width="400" height="262" fill="url(#wall)"/>
      <rect x="18" y="20" width="62" height="88" rx="3" fill="#f3ede2"/>
      <rect x="23" y="25" width="52" height="78" fill="url(#sky)"/>
      <path d="M49 25 V103 M23 64 H75" stroke="#f3ede2" stroke-width="3"/>
      <path d="M10 14 Q18 60 12 116 L26 116 Q22 60 30 14Z M88 14 Q80 60 86 116 L72 116 Q76 60 68 14Z" fill="#9c6b4a" opacity=".85"/>
      <rect x="208" y="60" width="96" height="5" rx="1" fill="#8a6446"/>
      ${shelf}
      <circle cx="380" cy="40" r="70" fill="url(#lampGlow)"/>
      <path d="M372 20 h20 l6 22 h-32z" fill="#e9d2a2" stroke="#b9925c" stroke-width="1"/>
      <path d="M200 112 Q200 98 214 98 H386 Q400 98 400 112 V200 H200Z" fill="url(#couchBack)"/>
      <path d="M194 196 Q194 184 206 184 H400 V262 H194Z" fill="url(#couchSeat)"/>
      <path d="M226 132 q30 -6 60 0 M310 130 q36 -6 72 0" stroke="#4d3a30" stroke-width="1.4" opacity=".35" fill="none"/>
      <rect y="236" width="400" height="26" fill="#8a5f3c" opacity=".25"/>`;
  }

  const DEFS = `
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9cdb8"/><stop offset="1" stop-color="#c2b296"/></linearGradient>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fbfe0"/><stop offset="1" stop-color="#d7e9f2"/></linearGradient>
      <radialGradient id="lampGlow"><stop offset="0" stop-color="#ffe9b0" stop-opacity=".75"/><stop offset="1" stop-color="#ffe9b0" stop-opacity="0"/></radialGradient>
      <linearGradient id="couchBack" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6e5a4f"/><stop offset="1" stop-color="#54443b"/></linearGradient>
      <linearGradient id="couchSeat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a6457"/><stop offset="1" stop-color="#5c4a40"/></linearGradient>
      <radialGradient id="skin-dad" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="${CAST.dad.light}"/><stop offset=".6" stop-color="${CAST.dad.skin}"/><stop offset="1" stop-color="${CAST.dad.shade}"/></radialGradient>
      <radialGradient id="skin-nova" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="${CAST.nova.light}"/><stop offset=".6" stop-color="${CAST.nova.skin}"/><stop offset="1" stop-color="${CAST.nova.shade}"/></radialGradient>
      <radialGradient id="skin-leo" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="${CAST.leo.light}"/><stop offset=".6" stop-color="${CAST.leo.skin}"/><stop offset="1" stop-color="${CAST.leo.shade}"/></radialGradient>
      <pattern id="stubble" width="1.8" height="1.8" patternUnits="userSpaceOnUse"><circle cx=".9" cy=".9" r=".38" fill="#4a3324" opacity=".5"/></pattern>
      <radialGradient id="irisShine" cx=".5" cy=".7" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <linearGradient id="plaid" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cf3f33"/><stop offset="1" stop-color="#9e2a22"/></linearGradient>
      <linearGradient id="plaidSleeve" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b5342b"/><stop offset=".5" stop-color="#d0443a"/><stop offset="1" stop-color="#a32d25"/></linearGradient>
      <linearGradient id="vest" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2f5a3b"/><stop offset=".5" stop-color="#3e7049"/><stop offset="1" stop-color="#2f5a3b"/></linearGradient>
      <linearGradient id="hatCrown" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdb88e"/><stop offset="1" stop-color="#a99067"/></linearGradient>
      <linearGradient id="hatBrim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c4ae84"/><stop offset="1" stop-color="#9d855d"/></linearGradient>
      <linearGradient id="jacket" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7c544"/><stop offset="1" stop-color="#d99a1c"/></linearGradient>
      <linearGradient id="hoodie" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a3a8ae"/><stop offset="1" stop-color="#7c8188"/></linearGradient>
      <linearGradient id="leoHair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e2d33"/><stop offset="1" stop-color="#151416"/></linearGradient>
    </defs>`;

  const CSS = `
    .head, .bob, .kid, .g-nova, .g-leo, .dad-arm { transform-box: view-box; }
    .head { transition: transform .5s cubic-bezier(.35,1.25,.5,1); }
    .dad-head { transform-origin: 118px 122px; }
    .nova-head { transform-origin: 258px 160px; }
    .leo-head { transform-origin: 340px 150px; }
    svg[data-dad=ask] .dad-head { transform: rotate(-3deg); }
    svg[data-dad=think] .dad-head { transform: rotate(5deg) translateY(-1px); }
    svg[data-dad=proud] .dad-head { transform: rotate(-4deg) translateY(-2px); }
    svg[data-dad=cheesy] .dad-head { transform: rotate(6deg); }
    svg[data-kids=listen] .nova-head, svg[data-kids=listen] .leo-head { transform: rotate(-2deg); }
    svg[data-kids=wait] .nova-head { transform: rotate(-6deg) translate(-3px, 2px); }
    svg[data-kids=wait] .leo-head { transform: rotate(-5deg) translate(-4px, 2px); }
    svg[data-kids=amazed] .nova-head, svg[data-kids=amazed] .leo-head { transform: translateY(-3px); }
    svg[data-kids=groan] .nova-head { transform: rotate(-8deg) translateY(2px); }
    svg[data-kids=groan] .leo-head { transform: rotate(-10deg) translateY(2px); }
    svg[data-kids=cringe] .nova-head { transform: rotate(7deg) translate(4px, 3px); }
    svg[data-kids=cringe] .leo-head { transform: rotate(8deg) translate(5px, 3px); }
    svg[data-kids=laugh] .nova-head { transform: rotate(-7deg) translateY(-2px); }
    svg[data-kids=laugh] .leo-head { transform: rotate(8deg) translateY(-2px); }
    .bob.talking { animation: talkbob .36s ease-in-out infinite alternate; }
    @keyframes talkbob { from { transform: translateY(0) rotate(0) } to { transform: translateY(-1.2px) rotate(.6deg) } }
    .blink { transform-box: fill-box; transform-origin: center; animation: blink 4.6s infinite; }
    .nova-head .blink { animation-delay: -1.8s; } .leo-head .blink { animation-delay: -3.1s; }
    @keyframes blink { 0%, 95%, 100% { transform: scaleY(1) } 97% { transform: scaleY(.08) } }
    .breathe, .kid { transform-box: fill-box; transform-origin: center bottom; animation: breathe 3.8s ease-in-out infinite; }
    .kid { animation-duration: 3.3s; }
    @keyframes breathe { 50% { transform: scaleY(1.012) } }
    svg[data-kids=amazed] .g-nova, svg[data-kids=amazed] .g-leo { animation: lift .55s cubic-bezier(.3,1.5,.5,1); }
    @keyframes lift { 40% { transform: translateY(-6px) } 100% { transform: translateY(0) } }
    svg[data-kids=laugh] .g-nova, svg[data-kids=laugh] .g-leo { animation: chuckle .34s ease-in-out infinite alternate; }
    @keyframes chuckle { to { transform: translateY(-1.6px) } }
    svg[data-kids=groan] .g-nova, svg[data-kids=groan] .g-leo { transform: translateY(3px); transition: transform .5s; }
    svg[data-kids=cringe] .g-nova, svg[data-kids=cringe] .g-leo { transform: translateX(4px); transition: transform .35s; }
    @media (prefers-reduced-motion: reduce) {
      .head, .bob.talking, .blink, .breathe, .kid, .g-nova, .g-leo { animation: none !important; transition: none !important; }
    }`;

  let svg = null;
  const state = { dad: "idle", kids: "listen" };
  const moodFace = (who) => who === "dad" ? (DAD_FACES[state.dad] || DAD_FACES.idle) : (KID_FACES[state.kids] || KID_FACES.listen);

  function draw() {
    svg.setAttribute("data-dad", state.dad);
    svg.setAttribute("data-kids", state.kids);
    svg.querySelector(".g-dad").innerHTML = dad(state.dad);
    svg.querySelector(".g-nova").innerHTML = nova(state.kids);
    svg.querySelector(".g-leo").innerHTML = leo(state.kids);
  }

  function mount(el) {
    el.innerHTML = `<svg viewBox="0 0 400 262" role="img" aria-label="Dad in a bucket hat and plaid shirt stands in the living room holding his mug; Nova and Leo sit on the couch" xmlns="http://www.w3.org/2000/svg">
      ${DEFS}<style>${CSS}</style>${room()}<g class="g-nova"></g><g class="g-leo"></g><g class="g-dad"></g></svg>`;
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
    const base = moodFace(who);
    if (level == null) {
      m.innerHTML = mouth({ ...CAST[who], key: who }, base);
      b && b.classList.remove("talking");
      return;
    }
    const l = Math.max(0, Math.min(1, level));
    const f = { ...base, open: Math.max(0.06, l * 0.85), teeth: false, smile: Math.min(base.smile, 0.5) * 0.6 };
    m.innerHTML = mouth({ ...CAST[who], key: who }, f);
    b && b.classList.add("talking");
  }

  root.RobodadScene = { mount, set, talk };
})(this);
