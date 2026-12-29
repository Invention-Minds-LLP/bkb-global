/* bkgedu.in campus flythrough. The banner plays the real drone flight as a looping video
   (video/flight-{lg,sm}.mp4), with a pause button. Clips dissolve into each other; the
   intro and the captions fade in and out over the flight. With reduced motion (or no
   JavaScript, or if the frames cannot load) the page stays a plain photo story. */
(() => {
  // On the Netlify test address, links to the two websites go to their Netlify test sites.
  if (location.hostname.endsWith('.netlify.app')) {
    const test = { 'bkgglobalschool.com': 'bkg-global.netlify.app', 'bkgpucollege.com': 'bkg-global-pu.netlify.app' };
    document.querySelectorAll('a[href^="https://bkg"]').forEach((a) => {
      const u = new URL(a.href);
      if (test[u.hostname]) {
        u.hostname = test[u.hostname];
        a.href = u.href;
      }
    });
  }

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
  const canvas = fly && fly.querySelector('.fly-canvas');
  if (!canvas) return;

  // ---- The banner film: a real 30 fps video of the drone flight (made by scripts/drone-video.py),
  // nine stages of CLIP seconds each that dissolve into each other and loop.
  const CLIP = 6;
  const OVERLAP = 0.14; // share of each stage spent dissolving into the next (as in the video)
  const n = 9;
  const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
  const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

  const saveData = navigator.connection && navigator.connection.saveData;
  const size = !saveData && Math.max(innerWidth, innerHeight) > 1000 ? 'lg' : 'sm';
  const video = document.createElement('video');
  video.className = 'fly-canvas fly-video';
  video.muted = true;
  video.defaultMuted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = 'auto';
  video.poster = 'video/flight-poster.jpg';
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('aria-hidden', 'true');
  video.src = `video/flight-${size}.mp4`;
  canvas.replaceWith(video);
  root.classList.add('moving');
  fly.style.setProperty('--clips', String(n));
  video.addEventListener('error', () => {
    // No film: back to the plain photo story.
    root.classList.remove('moving');
    video.remove();
  });

  const intro = fly.querySelector('.fly-intro');
  const steps = [...fly.querySelectorAll('.step')].map((el) => ({ el, cap: el.querySelector('.cap') }));
  const hud = fly.querySelector('.hud');
  const rail = fly.querySelector('.rail i');
  const count = fly.querySelector('.count b');
  const total = fly.querySelector('.count');
  if (total) total.lastChild.textContent = ` / ${String(n).padStart(2, '0')}`;

  // ---- Overlays (intro, captions, progress) follow the film's clock.
  let lastCount = -1;
  let loops = 0;
  let lastTime = 0;
  const overlays = (p) => {
    // The title shows over the start of the first flight only.
    const ip = loops === 0 ? p : 1;
    const i = clamp((ip - 0.35) / 0.25);
    intro.style.opacity = (1 - ease(i)).toFixed(3);
    intro.style.transform = `translate3d(0, ${(-60 * ease(i)).toFixed(1)}px, 0)`;
    intro.style.visibility = i >= 1 ? 'hidden' : 'visible';
    if (hud) hud.style.opacity = ease(clamp((ip - 0.45) / 0.15)).toFixed(3);

    steps.forEach(({ el, cap }, si) => {
      const k = p - si;
      // The first caption waits for the title to clear on the first flight.
      const start = si === 0 && loops === 0 ? 0.62 : 0.06;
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

  let running = false;
  const tick = () => {
    const t = video.currentTime || 0;
    if (t + 1 < lastTime) loops++;
    lastTime = t;
    overlays(Math.min(n - 0.0001, t / CLIP));
    if (!video.paused && !video.ended) requestAnimationFrame(tick);
    else running = false;
  };
  const run = () => {
    if (!running) {
      running = true;
      requestAnimationFrame(tick);
    }
  };
  video.addEventListener('playing', run);
  video.addEventListener('seeked', () => overlays((video.currentTime || 0) / CLIP));
  overlays(0);

  // ---- Play, pause, and stop while off screen or in a background tab.
  let paused = false;
  let visible = true;
  const toggle = fly.querySelector('.fly-toggle');
  const showState = () => {
    if (!toggle) return;
    toggle.classList.toggle('paused', paused);
    toggle.setAttribute('aria-label', paused ? 'Play the campus flight' : 'Pause the campus flight');
  };
  const sync = () => {
    if (paused || !visible || document.hidden) {
      video.pause();
      return;
    }
    const p = video.play();
    // Autoplay refused (for example in battery saver): wait for the visitor to press play.
    if (p && p.catch) p.catch(() => {
      paused = true;
      showState();
    });
  };
  if (toggle) {
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      paused = !paused;
      showState();
      sync();
    });
  }
  if ('IntersectionObserver' in window)
    new IntersectionObserver((e) => {
      visible = e[0].isIntersecting;
      sync();
    }).observe(fly);
  document.addEventListener('visibilitychange', sync);
  sync();
})();
