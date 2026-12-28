/* bkgedu.in campus flythrough. The drone flight is stored as image frames
   (images/fly/{lg,sm}/<clip>/<frame>.webp, listed in manifest.json). The banner plays the
   flight on its own as a looping film drawn on the canvas, with a pause button. Clips dissolve into each other; the
   intro and the captions fade in and out over the flight. With reduced motion (or no
   JavaScript, or if the frames cannot load) the page stays a plain photo story. */
(() => {
  const bar = document.querySelector('.bar');
  const onBar = () => bar && bar.classList.toggle('solid', window.scrollY > 40);
  addEventListener('scroll', onBar, { passive: true });
  onBar();

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const root = document.documentElement;

  // ---- Sections below the flight: rise in on view, figures count up.
  const countUp = (el) => {
    const to = Number(el.dataset.count);
    const t0 = performance.now();
    const dur = Math.min(1800, 600 + to * 0.4);
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      el.textContent = String(Math.round(to * (1 - (1 - k) ** 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window) {
    root.classList.add('reveal');
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('shown');
          e.target.querySelectorAll('[data-count]').forEach(countUp);
          io.unobserve(e.target);
        }),
      { threshold: 0.18, rootMargin: '0px 0px -6% 0px' },
    );
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
  }

  // ---- Campus reel: on wide screens the stage is pinned and the photos slide sideways as you scroll.
  const reelSec = document.querySelector('[data-reel]');
  const reel = reelSec && reelSec.querySelector('.reel');
  if (reel && matchMedia('(min-width: 761px)').matches) {
    root.classList.add('pinned');
    let travel = 0;
    const size = () => {
      reel.style.transform = '';
      travel = Math.max(0, reel.scrollWidth - innerWidth);
      reelSec.style.height = `${innerHeight + travel}px`;
      move();
    };
    const move = () => {
      const r = reelSec.getBoundingClientRect();
      const k = Math.min(1, Math.max(0, -r.top / (travel || 1)));
      reel.style.transform = `translate3d(${(-travel * k).toFixed(1)}px, 0, 0)`;
    };
    addEventListener('scroll', () => requestAnimationFrame(move), { passive: true });
    addEventListener('resize', size);
    addEventListener('load', size);
    size();
  }

  const fly = document.querySelector('[data-fly]');
  if (!fly || !window.fetch) return;

  fetch('images/fly/manifest.json', { cache: 'no-cache' })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then(start)
    .catch(() => {});

  function start(manifest) {
    const canvas = fly.querySelector('.fly-canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    root.classList.add('moving');

    const OVERLAP = 0.14; // share of each clip spent dissolving into the next
    const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
    const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

    const saveData = navigator.connection && navigator.connection.saveData;
    const size = !saveData && Math.max(innerWidth, innerHeight) > 900 ? 'lg' : 'sm';
    const clips = manifest.clips.map((c) => ({ id: c.id, count: c.frames, imgs: new Array(c.frames), ok: new Array(c.frames).fill(false) }));
    const n = clips.length;
    fly.style.setProperty('--clips', String(n));

    const intro = fly.querySelector('.fly-intro');
    const steps = [...fly.querySelectorAll('.step')].map((el) => ({ el, cap: el.querySelector('.cap') }));
    const hud = fly.querySelector('.hud');
    const rail = fly.querySelector('.rail i');
    const count = fly.querySelector('.count b');
    const total = fly.querySelector('.count');
    if (total) total.lastChild.textContent = ` / ${String(n).padStart(2, '0')}`;

    // ---- Loading: the first clip first, then the rest in order, a few at a time.
    const queue = [];
    clips.forEach((c, ci) => {
      for (let f = 0; f < c.count; f++) queue.push([ci, f]);
    });
    let active = 0;
    const pump = () => {
      while (active < 6 && queue.length) {
        const [ci, f] = queue.shift();
        const img = new Image();
        img.decoding = 'async';
        active++;
        img.onload = () => {
          clips[ci].ok[f] = true;
          active--;
          wake();
          pump();
        };
        img.onerror = () => {
          active--;
          pump();
        };
        img.src = `images/fly/${size}/${clips[ci].id}/${String(f + 1).padStart(3, '0')}.webp`;
        clips[ci].imgs[f] = img;
      }
    };
    pump();

    // The nearest frame of a clip that has already loaded.
    const frameOf = (ci, f) => {
      const c = clips[ci];
      for (let d = 0; d < c.count; d++) {
        if (f - d >= 0 && c.ok[f - d]) return c.imgs[f - d];
        if (f + d < c.count && c.ok[f + d]) return c.imgs[f + d];
      }
      return null;
    };

    // ---- Drawing
    let vw = 0;
    let vh = 0;
    let portrait = false;
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      vw = canvas.clientWidth;
      vh = canvas.clientHeight;
      portrait = vw / vh < 0.8;
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingQuality = 'high';
      shown = null;
      wake();
    };

    const draw = (img, alpha) => {
      if (!img) return;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      // Landscape screens: cover the screen. Portrait phones: a wide band in the upper part.
      const s = portrait ? Math.max(vw / iw, (vh * 0.6) / ih) : Math.max(vw / iw, vh / ih);
      const w = iw * s;
      const h = ih * s;
      const x = (vw - w) / 2;
      const y = portrait ? vh * 0.4 - h / 2 : (vh - h) / 2;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, x, y, w, h);
      ctx.globalAlpha = 1;
    };

    const bandFade = () => {
      // Soft top and bottom edges on the portrait band.
      const h = vh * 0.6;
      const top = vh * 0.4 - h / 2;
      const edge = Math.min(90, h * 0.22);
      let g = ctx.createLinearGradient(0, top, 0, top + edge);
      g.addColorStop(0, '#0b1838');
      g.addColorStop(1, 'rgba(11,24,56,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, top - 1, vw, edge + 1);
      g = ctx.createLinearGradient(0, top + h - edge, 0, top + h);
      g.addColorStop(0, 'rgba(11,24,56,0)');
      g.addColorStop(1, '#0b1838');
      ctx.fillStyle = g;
      ctx.fillRect(0, top + h - edge, vw, edge + 1);
    };

    // What is on the canvas now; it is redrawn only when the pictures or the mix change
    // (or when a missing frame has since loaded, because frameOf then returns another image).
    let shown = null;
    const paint = (p) => {
      const ci = Math.min(n - 1, Math.floor(p));
      const t = p - ci;
      const c = clips[ci];
      const f = Math.round(clamp(t) * (c.count - 1));
      const mix = ease(clamp((t - (1 - OVERLAP)) / OVERLAP));
      const a = frameOf(ci, f);
      const b = mix > 0 ? frameOf((ci + 1) % n, 0) : null;
      if (shown && shown.a === a && shown.b === b && shown.mix === mix) return;
      shown = { a, b, mix };
      ctx.fillStyle = '#0b1838';
      ctx.fillRect(0, 0, vw, vh);
      draw(a, 1);
      if (b) draw(b, mix);
      if (portrait) bandFade();
    };

    // ---- Overlays: intro, captions, progress
    let lastCount = -1;
    let overlaysIntro = (p) => p;
    const overlays = (p) => {
      const ip = overlaysIntro(p);
      const i = clamp((ip - 0.35) / 0.25);
      intro.style.opacity = (1 - ease(i)).toFixed(3);
      intro.style.transform = `translate3d(0, ${(-60 * ease(i)).toFixed(1)}px, 0)`;
      intro.style.visibility = i >= 1 ? 'hidden' : 'visible';
      // The progress bar appears once the intro (and its scroll cue) has gone.
      if (hud) hud.style.opacity = ease(clamp((ip - 0.45) / 0.15)).toFixed(3);

      steps.forEach(({ el, cap }, si) => {
        const k = p - si;
        // The first caption waits for the title to clear on the first flight.
        const start = si === 0 && ip === p ? 0.62 : 0.06;
        const end = 1 - OVERLAP;
        const fin = ease(clamp((k - start) / 0.14));
        const fout = ease(clamp((k - (end - 0.14)) / 0.14));
        const o = fin * (1 - fout);
        el.style.opacity = o.toFixed(3);
        el.style.visibility = o > 0.001 ? 'visible' : 'hidden';
        cap.style.transform = `translate3d(0, ${((1 - fin) * 40 - fout * 40).toFixed(1)}px, 0)`;
      });

      if (rail) rail.style.transform = `scaleX(${(p / n).toFixed(4)})`;
      const cur = Math.min(n, Math.floor(p) + 1);
      if (count && cur !== lastCount) {
        count.textContent = String(cur).padStart(2, '0');
        lastCount = cur;
      }
    };

    // ---- Autoplay: the camera moves on its own, one clip every CLIP seconds, and loops.
    // It waits while the next frame is still loading, and pauses when the banner is off
    // screen, the tab is hidden, or the visitor presses pause.
    const CLIP = 6;
    let pos = 0;
    let loops = 0;
    let last = 0;
    let running = false;
    let visible = true;
    let paused = false;
    const ready = (p) => {
      const ci = Math.min(n - 1, Math.floor(p));
      const f = Math.round(clamp(p - ci) * (clips[ci].count - 1));
      return clips[ci].ok[f];
    };
    const tick = (now) => {
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
      last = now;
      if (!paused && visible && !document.hidden && ready(pos)) {
        pos += dt / CLIP;
        if (pos >= n) {
          pos -= n;
          loops++;
        }
      }
      paint(pos);
      overlays(pos);
      if (paused || !visible || document.hidden) {
        running = false;
        last = 0;
      } else requestAnimationFrame(tick);
    };
    function wake() {
      if (!running) {
        running = true;
        last = 0;
        requestAnimationFrame(tick);
      }
    }
    // The title shows over the start of the first flight only.
    overlaysIntro = (p) => (loops === 0 ? p : 1);

    if ('IntersectionObserver' in window)
      new IntersectionObserver((e) => {
        visible = e[0].isIntersecting;
        if (visible) wake();
      }).observe(fly);
    document.addEventListener('visibilitychange', wake);

    const toggle = fly.querySelector('.fly-toggle');
    if (toggle) {
      toggle.hidden = false;
      toggle.addEventListener('click', () => {
        paused = !paused;
        toggle.classList.toggle('paused', paused);
        toggle.setAttribute('aria-label', paused ? 'Play the campus flight' : 'Pause the campus flight');
        wake();
      });
    }

    addEventListener('resize', resize);
    resize();
  }
})();
