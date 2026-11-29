import gsap from 'gsap';
import { EASE } from './easing';
import { SERVICES } from '@/data/services';
import { WORKFLOW_STAGES } from '@/data/workflow';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';
import type { CornerTheme } from '@/components/shared/CornerMetadata';

export interface TimelineCallbacks {
  onThemeChange: (theme: CornerTheme) => void;
  onSceneChange: (label: string) => void;
  onProgress: (progress: number, timecode: string) => void;
  onComplete: () => void;
}

function formatTimecode(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  const frames = Math.floor((seconds % 1) * 30);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}:${String(frames).padStart(2, '0')}`;
}

export function buildMasterTimeline(
  root: HTMLElement,
  callbacks: TimelineCallbacks
): gsap.core.Timeline {
  const q = gsap.utils.selector(root);
  const stageBg = q('[data-cinematic-bg]')[0] as HTMLElement | undefined;
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const blurStr = (px: number) => (isMobile ? 'blur(0px)' : `blur(${px}px)`);

  let lastTheme: CornerTheme = 'dark';
  let lastScene = 'INTRO';

  const setTheme = (theme: CornerTheme) => {
    if (theme !== lastTheme) {
      lastTheme = theme;
      callbacks.onThemeChange(theme);
    }
  };

  const setScene = (label: string) => {
    if (label !== lastScene) {
      lastScene = label;
      callbacks.onSceneChange(label);
    }
  };

  const tl = gsap.timeline({
    paused: true,
    onUpdate: () => {
      const t = tl.time();
      const p = tl.progress();
      callbacks.onProgress(p, formatTimecode(t));

      // Sync theme & scene label cleanly for both autoplay and scroll scrubbing
      if (t < 0.55) {
        setTheme('dark');
        setScene('01 · INTRO');
      } else if (t < 2.4) {
        setTheme('light');
        setScene('02 · HELLO');
      } else if (t < 4.9) {
        setTheme('light');
        setScene('03 · PORTRAIT');
      } else if (t < 7.1) {
        setTheme('light');
        setScene('04 · IDENTITY');
      } else if (t < 8.9) {
        setTheme('light');
        setScene('05 · PROFESSION');
      } else if (t < 10.4) {
        setTheme('light');
        setScene('06 · DOMAINS');
      } else if (t < 12.7) {
        setTheme('dark');
        setScene('07 · TOGGLE');
      } else if (t < 19.8) {
        // Services alternate light / purple
        const serviceIdx = Math.min(
          SERVICES.length - 1,
          Math.max(0, Math.floor((t - 12.7) / 1.0))
        );
        setTheme(SERVICES[serviceIdx]?.theme === 'purple' ? 'purple' : 'light');
        setScene(`08 · SERVICES (${serviceIdx + 1}/${SERVICES.length})`);
      } else if (t < 24.8) {
        setTheme('light');
        setScene('09 · WORKFLOW');
      } else if (t < 27.2) {
        setTheme('light');
        setScene('10 · EDITORIAL');
      } else {
        setTheme('light');
        setScene('11 · GOWTHAMAN');
      }
    },
    onComplete: () => {
      callbacks.onComplete();
    },
  });

  // ============================================================================
  // SCENE 01 & 02 — INTRO -> HELLO DESIGN CANVAS (0.00s - 2.40s)
  // ============================================================================
  tl.set(stageBg || root, {
    background: 'radial-gradient(circle at 50% 45%, #151314 0%, #110F10 100%)',
    color: '#FAF9FC',
  });
  tl.set(q('[data-scene="intro"]'), { opacity: 1 });
  tl.set(q('[data-scene="hello"]'), { opacity: 1 });

  // Scroll hint & blinking cursor fade out as scrolling begins
  tl.to(q('[data-intro-scroll-hint]'), { opacity: 0, y: 10, duration: 0.2 }, 0.04);
  tl.to(q('[data-intro-cursor]'), { opacity: 0, duration: 0.25 }, 0.25);

  // Reveal HELLO letters progressively
  const helloChars = q('[data-hello-char]');
  tl.to(
    helloChars,
    {
      opacity: 1,
      stagger: 0.1,
      duration: 0.08,
      ease: EASE.linear,
    },
    0.25
  );

  // Transition dark -> light canvas during typing
  tl.to(
    stageBg || root,
    {
      background: 'radial-gradient(circle at 50% 35%, #F4F1F7 0%, #EFECF2 58%, #CFD0D5 100%)',
      color: '#0B090E',
      duration: 0.45,
      ease: EASE.smooth,
    },
    0.42
  );
  tl.to(q('[data-intro-guides]'), { opacity: 0, duration: 0.3 }, 0.45);
  tl.to(q('[data-hello-guides]'), { opacity: 1, duration: 0.35 }, 0.55);

  // Purple period pops in
  tl.fromTo(
    q('[data-hello-dot]'),
    { opacity: 0, scale: 0.3 },
    { opacity: 1, scale: 1, duration: 0.3, ease: EASE.springSnap },
    0.82
  );

  // Virtual cursor sweeps in & drags marquee, then snaps to Figma selection box
  tl.fromTo(
    q('[data-hello-cursor]'),
    { opacity: 0, x: 80, y: 90 },
    { opacity: 1, x: -120, y: -50, duration: 0.4, ease: EASE.outCrisp },
    0.95
  );
  tl.fromTo(
    q('[data-hello-marquee]'),
    { opacity: 0, width: 0, height: 10 },
    { opacity: 1, width: '96%', height: '110%', duration: 0.4, ease: EASE.smooth },
    1.15
  );
  tl.to(q('[data-hello-cursor]'), { x: 160, y: 60, duration: 0.4, ease: EASE.smooth }, 1.15);
  tl.to(q('[data-hello-marquee]'), { opacity: 0, duration: 0.15 }, 1.55);
  tl.to(q('[data-hello-selection]'), { opacity: 1, duration: 0.15 }, 1.55);

  // Exit Scene 02 cleanly
  tl.to(
    [q('[data-scene="hello"]'), q('[data-scene="intro"]')],
    { opacity: 0, scale: 0.92, duration: 0.35, ease: EASE.smooth },
    2.05
  );

  // ============================================================================
  // SCENE 03 — PORTRAIT SVG DRAWING (2.40s - 4.90s)
  // ============================================================================
  tl.set(q('[data-scene="portrait-draw"]'), { opacity: 1 }, 2.35);
  tl.to(q('[data-portrait-meta]'), { opacity: 1, duration: 0.25 }, 2.4);
  tl.to(q('[data-portrait-anchors]'), { opacity: 1, duration: 0.2 }, 2.45);
  tl.to(q('[data-pen-cursor]'), { opacity: 1, duration: 0.15 }, 2.45);

  const outlinePath = q('[data-portrait-outline]')[0] as unknown as SVGPathElement | undefined;
  const penCursor = q('[data-pen-cursor]')[0] as unknown as SVGGElement | undefined;
  const pointsEl = q('[data-portrait-points]')[0] as HTMLElement | undefined;

  if (outlinePath) {
    const totalLen = outlinePath.getTotalLength();
    tl.set(outlinePath, {
      strokeDasharray: totalLen,
      strokeDashoffset: totalLen,
    });

    const drawProxy = { p: 0 };
    tl.to(
      drawProxy,
      {
        p: 1,
        duration: 1.75,
        ease: EASE.smooth,
        onUpdate: () => {
          const offset = totalLen * (1 - drawProxy.p);
          outlinePath.style.strokeDashoffset = `${offset}`;
          if (penCursor) {
            const pt = outlinePath.getPointAtLength(drawProxy.p * totalLen);
            penCursor.setAttribute('transform', `translate(${pt.x}, ${pt.y})`);
          }
          if (pointsEl) {
            pointsEl.textContent = `${Math.round(drawProxy.p * 28)} points`;
          }
        },
      },
      2.5
    );
  }

  // Anchor nodes pop in along the draw
  tl.to(
    q('[data-anchor-node]'),
    { opacity: 1, stagger: 0.07, duration: 0.15 },
    2.55
  );

  // Seamless fill transition: anchors & pen fade out, solid black fill fades in, purple stroke fades out
  tl.to(
    [q('[data-portrait-anchors]'), q('[data-pen-cursor]'), q('[data-portrait-meta]')],
    { opacity: 0, duration: 0.3, ease: EASE.smooth },
    4.25
  );
  tl.to(
    q('[data-portrait-fill]'),
    { opacity: 1, duration: 0.45, ease: EASE.smooth },
    4.3
  );
  tl.to(
    q('[data-portrait-outline]'),
    { opacity: 0, duration: 0.35, ease: EASE.smooth },
    4.45
  );

  // ============================================================================
  // SCENE 04 — PERSONAL IDENTITY REVEAL (4.90s - 7.10s)
  // ============================================================================
  tl.set(q('[data-scene="identity"]'), { opacity: 1 }, 4.85);
  tl.fromTo(
    q('[data-identity-im]'),
    { opacity: 0, y: 18 },
    { opacity: 1, y: 0, duration: 0.35, ease: EASE.outCrisp },
    4.95
  );
  tl.fromTo(
    q('[data-identity-name]'),
    { x: -160, opacity: 0, filter: blurStr(14) },
    { x: 0, opacity: 1, filter: 'blur(0px)', duration: 0.55, ease: EASE.outCrisp },
    5.1
  );
  tl.fromTo(
    q('[data-identity-sub]'),
    { opacity: 0, y: 12 },
    { opacity: 1, y: 0, duration: 0.35, ease: EASE.outCrisp },
    5.45
  );

  // Exit Scene 04 text horizontally
  tl.to(
    q('[data-scene="identity"]'),
    { x: -120, opacity: 0, filter: blurStr(10), duration: 0.4, ease: EASE.smooth },
    6.65
  );

  // ============================================================================
  // SCENE 05 — PROFESSION REVEAL (7.10s - 8.90s)
  // ============================================================================
  tl.set(q('[data-scene="profession"]'), { opacity: 1 }, 7.05);
  tl.to(
    q('[data-portrait-stage]'),
    {
      x: isMobile ? '8%' : '16%',
      y: isMobile ? '12%' : '0%',
      scale: isMobile ? 0.88 : 0.94,
      opacity: isMobile ? 0.28 : 1,
      duration: 0.6,
      ease: EASE.outCrisp,
    },
    7.05
  );

  tl.fromTo(
    q('[data-prof-line-1]'),
    { x: 180, opacity: 0, filter: blurStr(16) },
    { x: 0, opacity: 1, filter: 'blur(0px)', duration: 0.5, ease: EASE.outCrisp },
    7.1
  );
  tl.fromTo(
    q('[data-prof-line-2]'),
    { x: -180, opacity: 0, filter: blurStr(16) },
    { x: 0, opacity: 1, filter: 'blur(0px)', duration: 0.5, ease: EASE.outCrisp },
    7.2
  );
  tl.to(
    [q('[data-prof-badge-top]'), q('[data-prof-badge-left]')],
    { opacity: 1, duration: 0.25 },
    7.55
  );

  tl.to(
    q('[data-scene="profession"]'),
    { opacity: 0, x: -100, filter: blurStr(12), duration: 0.35, ease: EASE.smooth },
    8.5
  );

  // ============================================================================
  // SCENE 06 — DEVELOPMENT DOMAINS (8.90s - 10.40s)
  // ============================================================================
  tl.set(q('[data-scene="domain"]'), { opacity: 1 }, 8.85);
  tl.to(
    q('[data-portrait-stage]'),
    {
      x: '0%',
      y: '0%',
      scale: 1.04,
      filter: isMobile ? 'blur(6px)' : 'blur(14px)',
      opacity: isMobile ? 0.35 : 0.85,
      duration: 0.5,
      ease: EASE.smooth,
    },
    8.85
  );
  tl.fromTo(
    q('[data-domain-title]'),
    { scale: 0.9, opacity: 0, filter: blurStr(10) },
    { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.45, ease: EASE.outCrisp },
    8.9
  );
  tl.fromTo(
    q('[data-domain-subtitle]'),
    { opacity: 0, y: 12 },
    { opacity: 1, y: 0, duration: 0.35, ease: EASE.outCrisp },
    9.1
  );

  tl.to(
    [q('[data-scene="domain"]'), q('[data-scene="portrait-draw"]')],
    { opacity: 0, duration: 0.4, ease: EASE.smooth },
    10.05
  );

  // ============================================================================
  // SCENE 07 — INTERACTIVE TOGGLE (10.20s - 12.70s) — overlaps Scene 06 exit
  // ============================================================================
  tl.to(
    stageBg || root,
    {
      background: 'radial-gradient(circle at 50% 50%, #0B0710 0%, #07040A 100%)',
      color: '#FAF9FC',
      duration: 0.4,
      ease: EASE.smooth,
    },
    10.15
  );
  tl.set(q('[data-scene="toggle"]'), { opacity: 1 }, 10.2);
  tl.fromTo(
    q('[data-scene="toggle"]'),
    { scale: 0.94, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.35, ease: EASE.outCrisp },
    10.2
  );

  // Virtual cursor moves in and clicks the toggle
  tl.fromTo(
    q('[data-toggle-cursor]'),
    { opacity: 0, x: 90, y: 70 },
    { opacity: 1, x: -30, y: -30, duration: 0.4, ease: EASE.outCrisp },
    10.85
  );

  // Activate toggle: knob slides right, track turns purple, text switches
  tl.to(
    q('[data-toggle-knob]'),
    { xPercent: 100, duration: 0.42, ease: EASE.springSnap },
    11.3
  );
  tl.to(
    q('[data-toggle-track]'),
    { backgroundColor: '#7047FF', duration: 0.3, ease: EASE.smooth },
    11.3
  );
  tl.to(q('[data-toggle-on-label]'), { color: '#7047FF', duration: 0.25 }, 11.35);
  tl.to(q('[data-toggle-text-off]'), { opacity: 0, duration: 0.2 }, 11.35);
  tl.to(q('[data-toggle-text-on]'), { opacity: 1, duration: 0.25 }, 11.4);
  tl.to(q('[data-toggle-cursor]'), { opacity: 0, duration: 0.2 }, 11.75);

  // Circular wipe expanding from white knob to cover viewport -> return to light mode
  tl.set(q('[data-toggle-wipe]'), { opacity: 1 }, 11.9);
  tl.to(
    q('[data-toggle-wipe]'),
    { scale: 42, duration: 0.65, ease: EASE.inOutHeavy },
    11.95
  );
  tl.set(
    stageBg || root,
    {
      background: 'radial-gradient(circle at 50% 35%, #F4F1F7 0%, #EFECF2 58%, #CFD0D5 100%)',
      color: '#0B090E',
    },
    12.55
  );
  tl.set(q('[data-scene="toggle"]'), { opacity: 0 }, 12.6);

  // ============================================================================
  // SCENE 08 — MY SERVICES (7 SERVICES, 12.60s - 19.80s)
  // ============================================================================
  tl.set(q('[data-scene="services"]'), { opacity: 1 }, 12.55);

  SERVICES.forEach((_, idx) => {
    const start = 12.65 + idx * 1.0;
    const slide = q(`[data-service-slide="${idx}"]`);
    const underline = slide[0]?.querySelector('[data-service-underline]') as SVGPathElement | null;

    tl.fromTo(
      slide,
      { opacity: 0, x: 140, filter: blurStr(12) },
      { opacity: 1, x: 0, filter: 'blur(0px)', duration: 0.35, ease: EASE.outCrisp },
      start
    );

    if (underline) {
      const len = underline.getTotalLength?.() || 200;
      tl.set(underline, { strokeDasharray: len, strokeDashoffset: len }, start);
      tl.to(
        underline,
        { strokeDashoffset: 0, duration: 0.35, ease: EASE.outCrisp },
        start + 0.15
      );
    }

    tl.to(
      slide,
      { opacity: 0, x: -140, filter: blurStr(12), duration: 0.3, ease: EASE.smooth },
      start + 0.78
    );
  });

  tl.set(q('[data-scene="services"]'), { opacity: 0 }, 19.75);

  // ============================================================================
  // SCENE 09 — HOW I WORK (7 STAGES, 19.55s - 24.80s) — overlaps Service 07 exit
  // ============================================================================
  tl.set(q('[data-scene="workflow"]'), { opacity: 1 }, 19.55);
  tl.fromTo(
    q('[data-scene="workflow"]'),
    { opacity: 0, x: 80 },
    { opacity: 1, x: 0, duration: 0.4, ease: EASE.outCrisp },
    19.55
  );

  const track = q('[data-workflow-track]');
  const trackEl = track[0] as HTMLElement | undefined;

  WORKFLOW_STAGES.forEach((_, idx) => {
    const tStart = 20.0 + idx * 0.65;
    const pill = q(`[data-workflow-pill="${idx}"]`);
    const stageEl = q(`[data-workflow-stage="${idx}"]`)[0] as HTMLElement | undefined;
    const stepLbl = q(`[data-workflow-step-label="${idx}"]`);

    // Center the active workflow pill using its actual rendered width & position
    tl.to(
      track,
      {
        x: () => {
          if (!stageEl || !trackEl?.parentElement) return -idx * 260;
          const viewportW = trackEl.parentElement.clientWidth;
          const stageCenter = stageEl.offsetLeft + stageEl.offsetWidth / 2;
          return Math.min(0, viewportW / 2 - stageCenter);
        },
        duration: 0.48,
        ease: EASE.smooth,
      },
      tStart
    );

    // Highlight active pill in purple with white text
    tl.to(
      pill,
      {
        backgroundColor: '#7047FF',
        borderColor: '#7047FF',
        color: '#FAF9FC',
        duration: 0.25,
      },
      tStart + 0.08
    );
    tl.to(stepLbl, { color: '#7047FF', duration: 0.25 }, tStart + 0.08);

    if (idx < WORKFLOW_STAGES.length - 1) {
      tl.to(
        pill,
        {
          backgroundColor: 'transparent',
          borderColor: 'rgba(11,9,14,0.3)',
          color: '#0B090E',
          duration: 0.25,
        },
        tStart + 0.55
      );
      tl.to(stepLbl, { color: '#77737D', duration: 0.25 }, tStart + 0.55);
    }
  });

  tl.to(
    q('[data-scene="workflow"]'),
    { opacity: 0, x: -140, filter: blurStr(10), duration: 0.35, ease: EASE.smooth },
    24.45
  );

  // ============================================================================
  // SCENE 10 — EDITORIAL COMPOSITION (24.80s - 27.20s)
  // ============================================================================
  tl.set(q('[data-scene="editorial"]'), { opacity: 1 }, 24.8);
  tl.fromTo(
    q('[data-editorial-name]'),
    { y: 30, opacity: 0, filter: blurStr(8) },
    { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.4, ease: EASE.outCrisp },
    24.82
  );
  tl.fromTo(
    q('[data-editorial-divider]'),
    { scaleX: 0 },
    { scaleX: 1, duration: 0.45, ease: EASE.outCrisp },
    24.9
  );
  tl.fromTo(
    [q('[data-editorial-roles]'), q('[data-editorial-meta]')],
    { opacity: 0, y: 14 },
    { opacity: 1, y: 0, stagger: 0.1, duration: 0.35, ease: EASE.outCrisp },
    25.05
  );
  tl.fromTo(
    [q('[data-editorial-badge]'), q('[data-editorial-years]')],
    { opacity: 0, y: 16 },
    { opacity: 1, y: 0, stagger: 0.1, duration: 0.35, ease: EASE.outCrisp },
    25.25
  );

  // Dynamic 0 -> 1 year counter
  const yearCounterEl = q('[data-year-count]')[0] as HTMLElement | undefined;
  if (yearCounterEl) {
    const countObj = { val: 0 };
    tl.fromTo(
      countObj,
      { val: 0 },
      {
        val: PORTFOLIO_CONFIG.identity.experienceYears,
        duration: 0.5,
        ease: EASE.outCrisp,
        onUpdate: () => {
          yearCounterEl.textContent = String(Math.round(countObj.val));
        },
        onComplete: () => {
          yearCounterEl.textContent = String(PORTFOLIO_CONFIG.identity.experienceYears);
        },
      },
      25.25
    );
  }

  // Exit into compact centered FinalScene
  tl.to(
    q('[data-scene="editorial"]'),
    { opacity: 0, scale: 0.9, filter: blurStr(10), duration: 0.4, ease: EASE.smooth },
    26.8
  );

  // ============================================================================
  // SCENE 11 — FINAL CINEMATIC IDENTITY (27.20s - 30.20s)
  // ============================================================================
  tl.set(q('[data-scene="final"]'), { opacity: 1 }, 27.15);
  tl.fromTo(
    [
      q('[data-final-name]'),
      q('[data-final-role]'),
      q('[data-final-company]'),
      q('[data-final-domains]'),
    ],
    { opacity: 0, y: 18, filter: blurStr(6) },
    {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      stagger: 0.08,
      duration: 0.45,
      ease: EASE.outCrisp,
    },
    27.2
  );

  // Tagline typewriter reveal
  const taglineEl = q('[data-final-tagline]')[0] as HTMLElement | undefined;
  const fullTagline = PORTFOLIO_CONFIG.identity.tagline;
  if (taglineEl) {
    const typeProxy = { len: 0 };
    tl.fromTo(
      typeProxy,
      { len: 0 },
      {
        len: fullTagline.length,
        duration: 0.9,
        ease: EASE.linear,
        onUpdate: () => {
          taglineEl.textContent = fullTagline.slice(0, Math.round(typeProxy.len));
        },
        onComplete: () => {
          taglineEl.textContent = fullTagline;
        },
      },
      27.55
    );
    tl.set(taglineEl, { textContent: fullTagline }, 28.5);
  }

  tl.fromTo(
    q('[data-final-actions]'),
    { opacity: 0, y: 14 },
    { opacity: 1, y: 0, duration: 0.4, ease: EASE.outCrisp },
    28.3
  );

  // Hold the final identity cleanly before ScrollTrigger unpins into About
  tl.to({}, { duration: 1.5 }, 28.7);

  return tl;
}
