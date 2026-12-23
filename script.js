{
const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = ms => new Promise(r => setTimeout(r, ms));
const addDots = (box, n) => Array.from({ length: n }, () => {
  const d = document.createElement('i'); d.className = 'dot'; box.append(d); return d;
});

// First screen: scattered dots settle into a bell curve, with the portrait at its peak
{
  const hero = $('hero'), cv = $('bell'), g = cv.getContext('2d');
  let pts = [], start = 0, W, H, mouse = null, queued = false;
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  function build() {
    const box = hero.getBoundingClientRect(), me = $('me').getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    W = box.width; H = box.height; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const step = W < 700 ? 13 : 17, cx = me.left - box.left + me.width / 2, peak = Math.min(me.height * 1.17, H - 12), sd = Math.max(me.width * .6, W * .115);
    pts = [];
    for (let x = cx % step; x < W; x += step) {
      const z = (x - cx) / sd, n = Math.round(peak * Math.exp(-z * z / 2) / step), t = Math.min(Math.abs(z) / 2.3, 1);
      for (let k = 0; k < n; k++) pts.push({ x, y: H - step * (k + .5), sx: x + (Math.random() - .5) * W * .5, sy: Math.random() * H, d: Math.random() * .35, r: step * .36, c: mix([126, 203, 160], [203, 188, 240], t), a: .95 - t * .4 });
    }
  }
  function draw(now) {
    queued = false;
    const p = calm ? 9 : (now - start) / 2600;
    g.clearRect(0, 0, W, H);
    for (const q of pts) {
      const t = Math.max(0, Math.min(1, (p - q.d) / .65)), e = 1 - (1 - t) ** 3;
      const x = q.sx + (q.x - q.sx) * e, y = q.sy + (q.y - q.sy) * e;
      const near = mouse ? Math.max(0, 1 - Math.hypot(x - mouse.x, y - mouse.y) / 90) : 0;
      g.fillStyle = `rgba(${q.c},${q.a * (.25 + .75 * e)})`;
      g.beginPath(); g.arc(x, y, q.r * (1 + near * .38), 0, 7); g.fill();
    }
    if (p < 1.02) ask();
  }
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
  build(); start = performance.now(); ask();
  const sized = new ResizeObserver(() => { build(); ask(); }); sized.observe(hero);
  hero.addEventListener('pointermove', e => { const b = hero.getBoundingClientRect(); mouse = { x: e.clientX - b.left, y: e.clientY - b.top }; ask(); });
  hero.addEventListener('pointerleave', () => { mouse = null; ask(); });
}

// Small dot charts beside the projects
for (const box of document.querySelectorAll('[data-dots]')) {
  const d = addDots(box, +box.dataset.dots);
  d.slice(d.length - box.dataset.off).forEach(x => x.classList.add('off'));
}

// The wall: 100 loans. 69.9% accuracy leaves 30 of them wrong.
const wall = addDots($('dots'), 100);
wall[23].classList.add('face');
const wrong = [];
for (let k = 0, i = 7; wrong.length < 30; k++) { if (i !== 23 && !wrong.includes(i)) wrong.push(i); i = (i + 37 + (k % 3) * 11) % 100; }
const run = $('run'), score = $('score'), note = $('note'), firstNote = note.textContent;
let busy = false, ran = false;
async function test() {
  if (busy) return;
  busy = ran = run.disabled = true;
  wall.forEach(d => d.classList.remove('off'));
  score.textContent = '100 of 100 right'; note.textContent = firstNote;
  if (!calm) await wait(600);
  for (let n = 0; n < 30; n++) {
    wall[wrong[n]].classList.add('off');
    score.textContent = `${99 - n} of 100 right`;
    if (!calm) await wait(70);
  }
  note.textContent = 'Without the leak, accuracy is 69.9%. The lilac dots are the loans it got wrong.';
  run.textContent = 'Run it again'; busy = run.disabled = false;
}
run.hidden = false;
run.addEventListener('click', test);
new IntersectionObserver((e, me) => { if (e[0].isIntersecting) { me.disconnect(); setTimeout(() => { if (!ran) test(); }, 1200); } }, { threshold: .8 }).observe($('dots'));

// Dhaka time
const tick = () => { $('clock').textContent = new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Dhaka', hour: 'numeric', minute: '2-digit' }); };
tick(); setInterval(tick, 20000);

// The guide: one of the dots comes over and says salam
const guide = $('guide'), talk = $('talk'), face = $('face'), said = $('said');
const hello = "<b>Assalamu alaikum!</b>I'm one of the hundred dots from the loan project. Welcome. What would you like to know?";
const answers = {
  'Who is Tanjer?': 'A junior data analyst at Asionix with a BSc in Computer Science and Engineering. Before data, Tanjer built websites. <a href="#career">See the career chart</a>',
  'Which project first?': 'Start with the loans. The model scored 100%, and the interesting part is why that was wrong. <a href="https://github.com/ismail-hasan-tanjer/loan-default-prediction">Open the loan project</a>',
  'Which tools?': 'Mostly Python, SQL and Power BI, with scikit-learn and XGBoost for models. <a href="#skills">See where each one was used</a>',
  'How do I get in touch?': 'Email is best: <a href="mailto:tanjerinfo@gmail.com">tanjerinfo@gmail.com</a>. You can also call <a href="tel:+8801938561706">+880 1938 561706</a>.'
};
for (const q in answers) {
  const b = document.createElement('button');
  b.type = 'button'; b.textContent = q;
  b.addEventListener('click', () => { said.innerHTML = `<b>${q}</b>${answers[q]}`; });
  $('asks').append(b);
}
const seen = { get: () => { try { return sessionStorage.getItem('salam'); } catch { return null; } }, set: () => { try { sessionStorage.setItem('salam', '1'); } catch {} } };
const open = (on, brief = false) => {
  talk.hidden = !on; talk.classList.toggle('brief', brief); face.setAttribute('aria-expanded', on); face.setAttribute('aria-label', on ? 'Close the guide' : 'Open the guide');
  if (on) said.innerHTML = brief ? '<b>Assalamu alaikum!</b>Welcome to my page.' : hello; else seen.set();
};
talk.hidden = true;
$('more').addEventListener('click', () => { open(true); $('asks').firstChild.focus(); });
face.addEventListener('click', () => open(talk.hidden));
$('shut').addEventListener('click', () => { open(false); face.focus(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !talk.hidden) open(false); });
setTimeout(async () => { guide.hidden = false; await wait(1100); if (!seen.get() && talk.hidden) open(true, true); }, seen.get() ? 0 : 11000);
}
