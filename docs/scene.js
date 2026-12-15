// The living-room scene: Trail Dad asks, Nova and Leo react. Nine film-style frames of the
// RoboDad Shorts cast (made with FLUX.1 Kontext [dev] from one master image, see art/), crossfaded
// as the moment changes, plus a jaw that moves with Dad's voice.
//   RobodadScene.set({ dad, kids })   dad: idle | ask | think | proud | cheesy
//                                     kids: listen | wait | amazed | groan | cringe | laugh
//   RobodadScene.talk(who, level)     level 0..1 opens Dad's mouth; null closes it
(function (root) {
  const W = 960, H = 640; // frame size; mouth positions below are in these pixels

  // Which frame shows each moment, and where Dad's mouth is in it (centre, half-width, chin line).
  const FRAMES = {
    master:        { mouth: { x: 263, y: 147, hw: 17, chin: 176 } },
    ask_listen:    { mouth: { x: 264, y: 153, hw: 17, chin: 182 } },
    think_wait:    {},
    proud_wait:    { mouth: { x: 261, y: 150, hw: 17, chin: 179 } },
    cheesy_wait:   { mouth: { x: 261, y: 150, hw: 17, chin: 179 } },
    proud_amazed:  {},
    cheesy_groan:  {},
    cheesy_cringe: {},
    cheesy_laugh:  {},
  };

  function frameFor(dad, kids) {
    if (dad === "ask") return "ask_listen";
    if (dad === "think") return "think_wait";
    if (kids === "wait") return dad === "cheesy" ? "cheesy_wait" : "proud_wait";
    if (kids === "amazed") return "proud_amazed";
    if (["groan", "cringe", "laugh"].includes(kids)) return `cheesy_${kids}`;
    return "master";
  }

  let box = null, canvas = null, ctx = null, current = "master";
  const imgs = {};
  const patch = document.createElement("canvas");
  const pctx = patch.getContext("2d");

  function mount(el) {
    box = el;
    el.classList.add("film");
    el.innerHTML = Object.keys(FRAMES).map((n) =>
      `<img src="art/${n}.webp" alt="" data-frame="${n}" decoding="async"${n === "master" ? ' class="on"' : ""}>`).join("") +
      `<canvas width="${W}" height="${H}" aria-hidden="true"></canvas>`;
    el.setAttribute("role", "img");
    el.setAttribute("aria-label", "Dad in a bucket hat and plaid shirt holds his World's Okayest Dad mug in the living room; Nova and Leo sit on the couch.");
    el.querySelectorAll("img").forEach((im) => { imgs[im.dataset.frame] = im; });
    canvas = el.querySelector("canvas");
    ctx = canvas.getContext("2d");
    if (!document.getElementById("film-style")) {
      const st = document.createElement("style");
      st.id = "film-style";
      st.textContent = `
        .film { position: relative; aspect-ratio: 3 / 2; background: #1a1410; }
        .film img, .film canvas { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
        .film img { opacity: 0; transition: opacity .28s ease; }
        .film img.on { opacity: 1; }
        .film canvas { pointer-events: none; }
        @media (prefers-reduced-motion: reduce) { .film img { transition: none; } }`;
      document.head.appendChild(st);
    }
  }

  function set({ dad = "idle", kids = "listen" } = {}) {
    const next = frameFor(dad, kids);
    if (next === current || !imgs[next]) return;
    imgs[next].classList.add("on");
    imgs[current].classList.remove("on");
    current = next;
    ctx && ctx.clearRect(0, 0, W, H);
  }

  // Jaw drop: a dark gap opens on the lip line and the lower lip and chin slide down with it,
  // feathered at the edges so it blends into the painted face.
  function talk(who, level) {
    if (!ctx) return;
    ctx.clearRect(0, 0, W, H);
    const m = FRAMES[current].mouth;
    const im = imgs[current];
    if (who !== "dad" || level == null || !m || !im.complete || !im.naturalWidth) return;
    const open = Math.max(0, Math.min(1, level)) * 7.5;
    if (open < 0.6) return;
    const sx = im.naturalWidth / W, sy = im.naturalHeight / H;

    // 1. the mouth gap: a soft dark oval, darker in the middle like a real open mouth
    ctx.save();
    const cy = m.y + open * 0.45, rx = m.hw * 0.72, ry = open * 0.6 + 0.6;
    const g = ctx.createRadialGradient(m.x, cy, 0, m.x, cy, rx);
    g.addColorStop(0, "rgba(40,14,12,.95)"); g.addColorStop(0.7, "rgba(62,24,20,.9)"); g.addColorStop(1, "rgba(90,40,32,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(m.x, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 2. the lower lip and chin, moved down by the opening, with soft edges
    const pw = Math.round(m.hw * 3.4), ph = Math.round(m.chin - m.y + 10);
    const px = m.x - pw / 2, py = m.y + 1;
    patch.width = pw; patch.height = ph;
    pctx.clearRect(0, 0, pw, ph);
    pctx.drawImage(im, px * sx, py * sy, pw * sx, ph * sy, 0, 0, pw, ph);
    pctx.globalCompositeOperation = "destination-in";
    const gx = pctx.createLinearGradient(0, 0, pw, 0);
    gx.addColorStop(0, "rgba(0,0,0,0)"); gx.addColorStop(0.28, "#000"); gx.addColorStop(0.72, "#000"); gx.addColorStop(1, "rgba(0,0,0,0)");
    pctx.fillStyle = gx; pctx.fillRect(0, 0, pw, ph);
    const gy = pctx.createLinearGradient(0, 0, 0, ph);
    gy.addColorStop(0, "#000"); gy.addColorStop(0.7, "#000"); gy.addColorStop(1, "rgba(0,0,0,0)");
    pctx.fillStyle = gy; pctx.fillRect(0, 0, pw, ph);
    pctx.globalCompositeOperation = "source-over";
    ctx.drawImage(patch, px, py + open);
  }

  root.RobodadScene = { mount, set, talk };
})(this);
