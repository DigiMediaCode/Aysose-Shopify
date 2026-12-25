// Gaming homepage (desk mat): light demo, scale toggles, checker picker, desk fit tool, scroll-in.
const LIGHTS = ['flow', 'amber', 'ice', 'breathe', 'off'];

function setLight(stage, mode) {
  stage.querySelectorAll('[data-gm-mat]').forEach((mat) => {
    mat.dataset.light = mode;
  });
  stage.querySelectorAll('[data-gm-light]').forEach((chip) => {
    chip.setAttribute('aria-pressed', String(chip.dataset.gmLight === mode));
  });
}

function initStage(stage) {
  stage.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    const chip = target.closest('[data-gm-light]');
    if (chip) {
      setLight(stage, chip.dataset.gmLight);
      return;
    }
    const key = target.closest('[data-gm-key]');
    if (key) {
      const mat = key.closest('[data-gm-mat]');
      const next = LIGHTS[(LIGHTS.indexOf(mat.dataset.light) + 1) % LIGHTS.length];
      setLight(stage, next);
      return;
    }
    const toggle = target.closest('[data-gm-toggle]');
    if (toggle) {
      const on = toggle.getAttribute('aria-pressed') !== 'true';
      toggle.setAttribute('aria-pressed', String(on));
      stage.querySelectorAll('[data-gm-mat]').forEach((mat) => {
        mat.dataset[toggle.dataset.gmToggle] = on ? 'on' : 'off';
      });
    }
  });
}

function initChecker(card) {
  const select = card.querySelector('select');
  const button = card.querySelector('[data-gm-go]');
  const source = document.querySelector('[data-gm-cards]');
  if (!select || !button || !source) return;
  source.querySelectorAll('a').forEach((link) => {
    const option = document.createElement('option');
    option.value = link.getAttribute('href');
    option.textContent = link.textContent;
    select.append(option);
  });
  select.disabled = false;
  const go = () => {
    if (select.value) window.location.href = select.value;
  };
  button.addEventListener('click', go);
}

function initFit(tool) {
  const width = tool.querySelector('[data-gm-fit-width]');
  const depth = tool.querySelector('[data-gm-fit-depth]');
  const desk = tool.querySelector('[data-gm-fit-desk]');
  const mat = tool.querySelector('[data-gm-fit-mat]');
  const answer = tool.querySelector('[data-gm-fit-answer]');
  const widthOut = tool.querySelector('[data-gm-fit-width-out]');
  const depthOut = tool.querySelector('[data-gm-fit-depth-out]');
  if (!width || !depth || !desk || !mat || !answer) return;
  const text = JSON.parse(tool.querySelector('[data-gm-fit-text]').textContent);
  const update = () => {
    const w = Number(width.value);
    const d = Number(depth.value);
    desk.style.aspectRatio = `${w} / ${d}`;
    desk.style.width = `${Math.min(100, (w / 200) * 100)}%`;
    mat.style.width = `${Math.min(100, (80 / w) * 100)}%`;
    widthOut.textContent = `${w} cm`;
    depthOut.textContent = `${d} cm`;
    const side = Math.round((w - 80) / 2);
    const front = d - 30;
    const over = w < 80 || d < 30;
    mat.dataset.over = String(over);
    answer.textContent = over
      ? text.over
      : text.fits.replace('[side]', String(side)).replace('[front]', String(front));
  };
  width.addEventListener('input', update);
  depth.addEventListener('input', update);
  update();
}

function initSeen(root) {
  const items = root.querySelectorAll('.gm-in');
  if (!('IntersectionObserver' in window)) {
    items.forEach((item) => (item.dataset.seen = 'true'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.dataset.seen = 'true';
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px' }
  );
  items.forEach((item) => observer.observe(item));
}

function initSticky(bar) {
  const hero = document.querySelector('[data-gm-hero]');
  const order = document.querySelector('[data-gm-order]');
  if (!hero || !order || !('IntersectionObserver' in window)) return;
  let pastHero = false;
  let atOrder = false;
  const apply = () => {
    bar.dataset.show = String(pastHero && !atOrder);
  };
  new IntersectionObserver(([entry]) => {
    pastHero = !entry.isIntersecting;
    apply();
  }).observe(hero);
  new IntersectionObserver(([entry]) => {
    atOrder = entry.isIntersecting;
    apply();
  }).observe(order);
}

// Scroll film: the clip is downloaded once, then its time follows the scroll position.
async function loadFilm(url, onProgress) {
  const response = await fetch(url);
  if (!response.ok || !response.body) throw new Error('film');
  const total = Number(response.headers.get('content-length')) || 0;
  const reader = response.body.getReader();
  const parts = [];
  let got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value);
    got += value.length;
    if (total) onProgress(Math.min(got / total, 1));
  }
  return URL.createObjectURL(new Blob(parts, { type: 'video/mp4' }));
}

function initFilm(film) {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saver = navigator.connection && navigator.connection.saveData;
  const video = film.querySelector('video');
  if (calm || saver || !video || !window.IntersectionObserver) return;

  const lines = [...film.querySelectorAll('[data-gm-film-line]')].map((el) => ({
    el,
    from: Number(el.dataset.from) / 100,
    to: Number(el.dataset.to) / 100,
  }));
  const word = film.querySelector('[data-gm-film-word]');
  const load = film.querySelector('[data-gm-film-load]');
  const count = film.querySelector('[data-gm-film-count]');
  const edge = film.querySelector('.gm-film__load-edge');
  film.classList.add('gm-film--live');

  let ready = false;
  let shown = 0;
  let frame = 0;

  const progress = () => {
    const box = film.getBoundingClientRect();
    const span = box.height - window.innerHeight;
    return span > 0 ? Math.min(Math.max(-box.top / span, 0), 1) : 0;
  };

  const tick = () => {
    const p = progress();
    for (const line of lines) {
      line.el.toggleAttribute('data-on', p >= line.from && (p < line.to || line.to >= 1));
    }
    if (word) {
      const k = Math.min(p / 0.3, 1);
      word.style.opacity = String(1 - k);
      word.style.transform = `translateY(${k * -18}%) scale(${1 + k * 0.12})`;
    }
    if (ready && video.duration) {
      // Ease towards the scroll position so a fast flick still reads as camera movement.
      const want = p * (video.duration - 0.05);
      shown += (want - shown) * 0.18;
      if (Math.abs(want - shown) < 0.004) shown = want;
      if (!video.seeking && Math.abs(video.currentTime - shown) > 0.01) video.currentTime = shown;
    }
    frame = requestAnimationFrame(tick);
  };

  new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) frame = requestAnimationFrame(tick);
  }).observe(film);

  const tall = window.matchMedia('(max-aspect-ratio: 4/5)').matches;
  if (load) load.hidden = false;
  loadFilm(tall ? film.dataset.tall : film.dataset.wide, (part) => {
    const percent = Math.round(part * 100);
    if (count) count.textContent = String(percent);
    if (edge) edge.style.strokeDashoffset = String(100 - percent);
  })
    .then((src) => {
      video.src = src;
      video.addEventListener(
        'loadeddata',
        () => {
          ready = true;
          shown = progress() * video.duration;
          film.classList.add('gm-film--ready');
        },
        { once: true }
      );
      video.load();
    })
    .catch(() => {
      if (load) load.hidden = true;
    });
}

function init() {
  document.querySelectorAll('.gm-no-js').forEach((el) => el.classList.remove('gm-no-js'));
  document.querySelectorAll('[data-gm-stage]').forEach(initStage);
  document.querySelectorAll('[data-gm-check]').forEach(initChecker);
  document.querySelectorAll('[data-gm-fit]').forEach(initFit);
  document.querySelectorAll('[data-gm-sticky]').forEach(initSticky);
  document.querySelectorAll('[data-gm-film]').forEach(initFilm);
  initSeen(document);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
