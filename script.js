const $ = id => document.getElementById(id);
const NS = "http://www.w3.org/2000/svg";
const stage = $("stage"), tree = $("tree");
const PINE = "M200 70L268 170H235L305 270H262L345 430H55L138 270H95L165 170H132Z";
const STYLES = {
  Golden: ["M200 70L340 430H60Z", "#8a5310", "#d99a2b", ["#a8560c","#e09a1f","#ffd96a"]],
  Classic: [PINE, "#0f4f32", "#157347", ["#0d5c38","#1f8a52","#7fcf8a"]],
  Snowy: [PINE, "#2c5c50", "#f4fbff", ["#2f7f6b","#9fc9bd","#ffffff"]],
  Slim: ["M200 70L255 190H230L275 310H245L290 430H110L155 310H125L170 190H145Z", "#0f5f55", "#7be0c3", ["#0f6b5e","#2aa58c","#b5f5df"]],
  Frosty: ["M200 70C260 110 250 170 235 180C310 210 300 280 275 290C360 320 350 430 310 430H90C50 430 40 320 125 290C100 280 90 210 165 180C150 170 140 110 200 70Z", "#3c78a8", "#cfefff", ["#4a8fc4","#94cdee","#ffffff"]]
};
const SHAPES = {
  Ornament: '<circle r="12" fill="currentColor"/><path d="M-4-16h8v6h-8z" fill="#ffd34d"/><circle cx="-4" cy="-4" r="3" fill="#fff" opacity=".7"/>',
  Star: '<path d="M0-15L4-5H15L6 2L10 13L0 6L-10 13L-6 2L-15-5H-4Z" fill="currentColor"/>',
  Bell: '<path d="M-13 9Q-8 5-8-3Q-8-13 0-13T8-3Q8 5 13 9Z" fill="currentColor"/><circle cy="12" r="4" fill="#ffd34d"/>',
  Ribbon: '<path d="M0 0L-16-9V9ZM0 0L16-9V9ZM-2 2L-9 18L0 13L9 18L2 2Z" fill="currentColor"/><circle r="4" fill="#fff"/>',
  Light: '<ellipse cy="3" rx="6" ry="9" fill="currentColor"/><path d="M-3-10h6v5h-6z" fill="#444"/>',
  Candy: '<path d="M5 16V-6Q5-15-2-15T-9-7" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M5 16V-6Q5-15-2-15T-9-7" fill="none" stroke="currentColor" stroke-width="7" stroke-dasharray="6 6"/>'
};
const ICONS = {Ornament:"🔴", Star:"⭐", Bell:"🔔", Ribbon:"🎀", Light:"💡", Candy:"🍬", Eraser:"🧽"};
const COLORS = ["#e8333f","#ffd34d","#2f9bff","#ff6ec7","#a66bff","#35d07f","#ffffff"];
let state = {style: "Golden", items: []}, tool = "Ornament", color = COLORS[0], drag = null, history = [];

try { const s = JSON.parse(localStorage.getItem("twinkle-gold")); if (s && STYLES[s.style]) state = s; } catch {}
const pick = list => list[Math.floor(Math.random() * list.length)];
const save = () => { try { localStorage.setItem("twinkle-gold", JSON.stringify(state)); } catch {} };
const remember = () => history.push(JSON.stringify(state));

const rand = (a, b) => a + Math.random() * (b - a);
const needle = (x, y) => `M${x | 0} ${y | 0}l${rand(-9, 9) | 0} ${rand(1, 8) | 0}`;
const strokes = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const sparkle = (x, y, r, c) => `<path class="spark" style="animation-delay:-${rand(0, 2).toFixed(2)}s" d="M${x - r} ${y - r}l${2 * r} ${2 * r}M${x + r} ${y - r}l${-2 * r} ${2 * r}" stroke="${c}" stroke-width="1.3" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/>`;
let leafStyle = "";

// Fills the chosen tree shape with needles and sparkles (only when the style changes)
function foliage() {
  if (leafStyle === state.style) return;
  leafStyle = state.style;
  const layers = ["", "", ""];
  let sparks = "";
  for (let n = 0, count = 0; n < 9000 && count < 1700; n++) {
    const p = {x: rand(40, 360), y: rand(70, 432)};
    if (!onTree(p)) continue;
    layers[count % 3] += needle(p.x, p.y);
    if (++count % 16 === 0) sparks += sparkle(p.x | 0, p.y | 0, rand(3, 8) | 0, "#fff3c4");
  }
  $("foliage").innerHTML = layers.map((d, i) => strokes(d, STYLES[state.style][3][i], 4 - i)).join("") + sparks;
}

// Frosted pines and bushes around the main tree
[[20,190,62],[375,230,58],[78,300,42],[330,310,40],[125,370,24],[285,375,22]].forEach(([cx, top, half]) => {
  const layers = ["", ""];
  for (let i = 0; i < 420; i++) {
    const k = Math.sqrt(Math.random()), y = top + k * (470 - top);
    layers[i % 2] += needle(cx + rand(-1, 1) * half * k, y);
  }
  $("forest").innerHTML += strokes(layers[0], "#6f6a45", 5) + strokes(layers[1], "#f6e8c8", 2.5) + sparkle(cx, top, 6, "#fff1c4");
});
[[30,478],[62,490],[345,482],[376,472]].forEach(([x, y]) => {
  let d = "";
  for (let i = 0; i < 90; i++) d += needle(x + rand(-24, 24), y + rand(-12, 12));
  $("forest").innerHTML += strokes(d, "#cdbb8c", 4);
});
$("topper").innerHTML = `<circle cx="200" cy="68" r="46" fill="url(#glow)"/><path d="M200 16v104M148 68h104M172 40l56 56M228 40l-56 56" stroke="#fff3c4" stroke-width="1.5"/><path fill="#fff8dc" transform="translate(200 68)" d="M0-20L5-5L20 0L5 5L0 20L-5 5L-20 0L-5-5Z"/>`;

function draw(newest) {
  const [d, fill, edge] = STYLES[state.style];
  tree.setAttribute("d", d);
  tree.setAttribute("fill", fill);
  tree.setAttribute("stroke", edge);
  foliage();
  $("decos").innerHTML = state.items.map((it, i) =>
    `<g class="deco" data-i="${i}" transform="translate(${it.x} ${it.y})" style="color:${it.c}"><g class="${it.t === "Light" ? "bulb" : i === newest ? "pop" : ""}"><circle r="17" fill="transparent"/>${SHAPES[it.t]}</g></g>`).join("");
  save();
}

function point(e) {
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(stage.getScreenCTM().inverse());
  return {x: Math.round(p.x), y: Math.round(p.y)};
}
const onTree = p => tree.isPointInFill(new DOMPoint(p.x, p.y));

stage.addEventListener("pointerdown", e => {
  const hit = e.target.closest(".deco");
  const p = point(e);
  if (hit) {
    remember();
    const i = Number(hit.dataset.i);
    if (tool === "Eraser") { state.items.splice(i, 1); draw(); return; }
    drag = {i, start: p, moved: false};
    stage.setPointerCapture(e.pointerId);
  } else if (tool !== "Eraser" && onTree(p) && !e.target.closest(".gift")) {
    remember();
    state.items.push({...p, t: tool, c: color});
    draw(state.items.length - 1);
    chime(880);
  }
});
stage.addEventListener("pointermove", e => {
  if (!drag) return;
  const p = point(e);
  if (Math.hypot(p.x - drag.start.x, p.y - drag.start.y) > 5) drag.moved = true;
  if (drag.moved && onTree(p)) { Object.assign(state.items[drag.i], p); draw(); }
});
stage.addEventListener("pointerup", () => {
  if (drag && !drag.moved) { state.items[drag.i].c = color; draw(drag.i); chime(1175); }
  drag = null;
});
stage.addEventListener("pointercancel", () => drag = null);

function group(id, names, label, selected, choose) {
  names.forEach(name => {
    const b = document.createElement("button");
    b.textContent = label(name);
    b.setAttribute("aria-label", name);
    if (id === "colors") { b.className = "swatch"; b.style.background = name; }
    b.classList.toggle("on", name === selected);
    b.onclick = () => {
      [...$(id).children].forEach(x => x.classList.toggle("on", x === b));
      choose(name);
    };
    $(id).appendChild(b);
  });
}
group("styles", Object.keys(STYLES), n => n, state.style, n => { remember(); state.style = n; draw(); });
group("tools", Object.keys(ICONS), n => `${ICONS[n]} ${n}`, tool, n => tool = n);
group("colors", COLORS, () => "", color, n => color = n);

$("auto").onclick = () => {
  remember();
  let added = 0;
  for (let n = 0; n < 500 && added < 24; n++) {
    const p = {x: 70 + Math.floor(Math.random() * 260), y: 110 + Math.floor(Math.random() * 300)};
    if (!onTree(p) || state.items.some(it => Math.hypot(it.x - p.x, it.y - p.y) < 28)) continue;
    state.items.push({...p, t: added % 2 ? "Light" : pick(Object.keys(SHAPES)), c: pick(COLORS)});
    added++;
  }
  draw();
  chime(1319);
};
$("undo").onclick = () => {
  if (!history.length) return;
  state = JSON.parse(history.pop());
  [...$("styles").children].forEach(b => b.classList.toggle("on", b.textContent === state.style));
  draw();
};
$("clear").onclick = () => { remember(); state.items = []; draw(); };
function toggle(id, cls, icon, label) {
  $(id).onclick = () => {
    const off = stage.classList.toggle(cls);
    $(id).textContent = `${icon} ${label} ${off ? "off" : "on"}`;
  };
}
toggle("lights", "dark", "💡", "Lights");
toggle("twinkle-gold", "still", "🌟", "Twinkle");
toggle("snowBtn", "nosnow", "❄", "Snow");
$("shake").onclick = () => {
  $("all").classList.remove("shake");
  stage.getBoundingClientRect();
  $("all").classList.add("shake");
  chime(1568); setTimeout(() => chime(1319), 120);
};

// Sound: effects and a looping "Jingle Bells" (public domain)
let audio, timer = null, note = 0, playing = false;
const E = 659, F = 698, G = 784, C = 523, D = 587;
const START = [[E,1],[E,1],[E,2],[E,1],[E,1],[E,2],[E,1],[G,1],[C,1.5],[D,.5],[E,4],[F,1],[F,1],[F,1.5],[F,.5],[F,1],[E,1],[E,1],[E,.5],[E,.5]];
const TUNE = [...START,[E,1],[D,1],[D,1],[E,1],[D,2],[G,2],...START,[G,1],[G,1],[F,1],[D,1],[C,4]];
function chime(freq, length = .3, volume = .08) {
  audio = audio || new (window.AudioContext || window.webkitAudioContext)();
  audio.resume();
  const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
  o.type = "triangle";
  o.frequency.value = freq;
  g.gain.setValueAtTime(volume, t);
  g.gain.exponentialRampToValueAtTime(.001, t + length);
  o.connect(g).connect(audio.destination);
  o.start(t); o.stop(t + length);
}
function play() {
  clearTimeout(timer);
  if (!playing || document.hidden) return;
  const [f, beats] = TUNE[note++ % TUNE.length];
  chime(f, beats * .3);
  timer = setTimeout(play, beats * 240);
}
$("music").onclick = () => {
  playing = !playing;
  $("music").textContent = `🎵 Music ${playing ? "on" : "off"}`;
  play();
};
document.addEventListener("visibilitychange", play);

// Gifts and snow
const WISHES = ["Merry Christmas!", "Joy and peace to you!", "May your wishes come true!", "Happy holidays!"];
[[85,"#e8333f"],[130,"#2f9bff"],[285,"#a66bff"]].forEach(([x, c]) => {
  const g = document.createElementNS(NS, "g");
  g.setAttribute("class", "gift");
  g.innerHTML = `<path fill="${c}" d="M${x-20} 450h40v38h-40z"/><path fill="#ffd34d" d="M${x-4} 450h8v38h-8zM${x} 450l-14-12h14l14-12z"/>`;
  g.onclick = () => { $("wish").textContent = pick(WISHES); chime(1047); };
  $("gifts").appendChild(g);
});
for (let i = 0; i < 45; i++) {
  const s = document.createElementNS(NS, "circle");
  s.setAttribute("class", "flake");
  s.setAttribute("cx", Math.random() * 400);
  const big = i % 6 === 0;
  s.setAttribute("r", big ? rand(6, 12) : rand(1, 2.5));
  if (big) s.setAttribute("fill", "url(#glow)");
  s.style.animationDuration = `${6 + Math.random() * 8}s`;
  s.style.animationDelay = `-${Math.random() * 12}s`;
  $("snow").appendChild(s);
}
draw();
