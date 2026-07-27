'use client';

import React, { useEffect, useRef } from 'react';
import { useMotion } from '../providers/MotionProvider';
import { PointerEngine } from '../scene/PointerEngine';

// ─────────────────────────────────────────────────────────────────────────────
// N SILHOUETTE & TARGET GENERATOR
// Anchored strictly on the right side of the hero (x >= 0.58 width)
// ─────────────────────────────────────────────────────────────────────────────
function getNMembership(
  ox: number, oy: number,
  cx: number, cy: number,
  W:  number, H:  number,
  SW: number
): { t: number; targetX: number; targetY: number } | null {
  const x  = ox - cx;
  const y  = oy - cy;
  const hw = W / 2;
  const hh = H / 2;

  if (x < -hw || x > hw || y < -hh || y > hh) return null;

  const t = (y + hh) / H;

  // Left stroke
  if (x <= -hw + SW) {
    return { t, targetX: ox, targetY: oy };
  }

  // Right stroke
  if (x >= hw - SW) {
    return { t, targetX: ox, targetY: oy };
  }

  // Diagonal stroke
  const aX = -hw + SW / 2;
  const aY = -hh;
  const bX =  hw - SW / 2;
  const bY =  hh;
  const dX = bX - aX;
  const dY = bY - aY;
  const dL = Math.sqrt(dX * dX + dY * dY);
  const px = x - aX;
  const py = y - aY;
  const proj = (px * dX + py * dY) / (dX * dX + dY * dY);

  if (proj >= 0 && proj <= 1) {
    const perp = Math.abs(dY * px - dX * py) / dL;
    if (perp <= SW / 2) {
      return { t, targetX: ox, targetY: oy };
    }
  }

  return null;
}

// Pseudo-random helper seeded by coordinate
function pseudoRandom(x: number, y: number): number {
  return Math.sin(x * 12.9898 + y * 78.233) * 43758.5453 % 1;
}

// ─── 4-STOP GRADIENT (#FF6A00 → #FF3CAC → #7C3AED → #06B6D4) ────────────────
function nGradient(t: number, alpha: number): string {
  const stops = [
    [255, 106,   0],
    [255,  60, 172],
    [124,  58, 237],
    [  6, 182, 212],
  ];

  const scaled = t * (stops.length - 1);
  const idx    = Math.min(Math.floor(scaled), stops.length - 2);
  const u      = scaled - idx;

  const s0 = stops[idx];
  const s1 = stops[idx + 1];
  const r  = Math.round(s0[0] + (s1[0] - s0[0]) * u);
  const g  = Math.round(s0[1] + (s1[1] - s0[1]) * u);
  const b  = Math.round(s0[2] + (s1[2] - s0[2]) * u);

  return `rgba(${r},${g},${b},${alpha})`;
}

// Ken Perlin smootherstep
function smootherstep(t: number): number {
  t = Math.max(0, Math.min(1, t));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

interface DynamicParticle {
  ox: number; // grid rest X
  oy: number; // grid rest Y
  x: number;  // current physics X
  y: number;  // current physics Y
  vx: number; // velocity X
  vy: number; // velocity Y
  nTarget: { t: number; targetX: number; targetY: number } | null;
  delay: number; // staggered arrival delay [0..1]
  noiseOffset: number;
}

export default function ParticleLayer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { mouse, viewport, tier } = useMotion();
  const engineRef = useRef<PointerEngine | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width  = viewport.width  * dpr;
    canvas.height = viewport.height * dpr;
    canvas.style.width  = `${viewport.width}px`;
    canvas.style.height = `${viewport.height}px`;

    const isMobile = tier === 'low';
    const SPACING = isMobile ? 22 : 11;

    // Localized physics repulsion engine (small radius, magnetic field feel)
    const engine  = new PointerEngine(
      isMobile ? 80 : 130, // reduced repulsion radius (magnetic field, not spotlight)
      isMobile ? 0.08 : 0.12
    );
    engine.initGrid(viewport.width, viewport.height, SPACING);
    engineRef.current = engine;

    const baseParticles = engine.particles;
    const len           = baseParticles.length;

    // N geometry — strictly anchored on right 40% of hero canvas
    const ZONE_X = viewport.width  * 0.58; // activation boundary (right half)
    const N_H    = viewport.height * 0.68;
    const N_W    = N_H * 0.62;
    const N_CX   = viewport.width  * 0.78; // anchored right canvas focal point
    const N_CY   = viewport.height * 0.48;
    const SW     = Math.max(70, SPACING * 7);

    // Build dynamic particle objects
    const dynamicParticles: DynamicParticle[] = [];
    for (let i = 0; i < len; i++) {
      const bp = baseParticles[i];
      const nTarget = isMobile ? null : getNMembership(bp.ox, bp.oy, N_CX, N_CY, N_W, N_H, SW);
      const delay = Math.abs(pseudoRandom(bp.ox, bp.oy));

      dynamicParticles.push({
        ox: bp.ox,
        oy: bp.oy,
        x: bp.ox,
        y: bp.oy,
        vx: 0,
        vy: 0,
        nTarget,
        delay,
        noiseOffset: pseudoRandom(bp.oy, bp.ox) * 100,
      });
    }

    let rafId: number;
    let localX      = mouse.x;
    let localY      = mouse.y;
    let nActivation = 0;
    let lastFrameTs = performance.now();

    const lastMoveRef  = { current: Date.now() };
    const prevMouseRef = { current: { x: mouse.targetX, y: mouse.targetY } };

    const render = (frameTs: number) => {
      const dt = Math.min((frameTs - lastFrameTs) / 1000, 0.05);
      lastFrameTs = frameTs;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, viewport.width, viewport.height);

      const rect    = canvas.getBoundingClientRect();
      const targetX = mouse.targetX - rect.left;
      const targetY = mouse.targetY - rect.top;

      const nowMs = Date.now();
      if (
        Math.abs(mouse.targetX - prevMouseRef.current.x) > 0.5 ||
        Math.abs(mouse.targetY - prevMouseRef.current.y) > 0.5
      ) {
        lastMoveRef.current = nowMs;
        prevMouseRef.current = { x: mouse.targetX, y: mouse.targetY };
      }
      const idleMs     = nowMs - lastMoveRef.current;
      const idleFactor = idleMs > 2000 ? Math.min(1, (idleMs - 2000) / 1500) : 0;
      const time       = nowMs * 0.001;

      localX += (targetX - localX) * 0.08;
      localY += (targetY - localY) * 0.08;
      engine.update(localX, localY);

      // Activation state (attraction active when cursor in right zone)
      const inZone = !isMobile && localX > ZONE_X;
      nActivation = Math.max(0, Math.min(1,
        nActivation + (inZone ? dt / 0.85 : -dt / 1.10)
      ));
      const globalEased = smootherstep(nActivation);

      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

      const idleOpacity = 0.0;
      const baseC       = isDark ? 160 : 60;
      const hotC        = isDark ? 240 : 10;
      
      // REDUCED INTERACTION RADIUS (~60% smaller: 130px vs 220px/420px)
      // Magnetic field, no circular spotlight reveal
      const INTERACT = 130; 

      ctx.textAlign    = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `bold 20px "SF Mono","JetBrains Mono","IBM Plex Mono","Fira Code",monospace`;

      for (let i = 0; i < len; i++) {
        const dp = dynamicParticles[i];
        const bp = baseParticles[i];

        // Particle attraction physics towards N target or home position
        let desiredX = bp.x;
        let desiredY = bp.y;

        // Individual particle activation with staggered delay (waves of arrival)
        const particleEased = smootherstep(
          Math.max(0, Math.min(1, (nActivation - dp.delay * 0.45) / 0.55))
        );

        if (dp.nTarget && particleEased > 0) {
          // Attracted toward N target on right side
          desiredX = dp.nTarget.targetX;
          desiredY = dp.nTarget.targetY;
        }

        // Add subtle living organic noise float motion
        const floatX = Math.sin(time * 2.2 + dp.noiseOffset) * 1.5;
        const floatY = Math.cos(time * 1.8 + dp.noiseOffset) * 1.5;
        desiredX += floatX;
        desiredY += floatY;

        // Physics integration (velocity + spring attraction + damping)
        const forceX = (desiredX - dp.x) * 12;
        const forceY = (desiredY - dp.y) * 12;
        dp.vx = (dp.vx + forceX * dt) * 0.82;
        dp.vy = (dp.vy + forceY * dt) * 0.82;
        dp.x += dp.vx * dt;
        dp.y += dp.vy * dt;

        // Proximity to cursor calculation with smooth Gaussian/smootherstep falloff
        const dx = dp.x - localX;
        const dy = dp.y - localY;
        const dist = Math.hypot(dx, dy);
        
        // Smooth Gaussian falloff so no circular spotlight boundary is visible
        let factor = 0;
        let opacity = idleOpacity;

        if (dist < INTERACT) {
          // Gaussian-like smooth falloff (1.0 at cursor -> 0.0 at edge)
          const normDist = dist / INTERACT;
          factor = Math.exp(-3.5 * normDist * normDist); // smooth bell curve
          opacity = idleOpacity + factor * 0.70;
        }

        const currentSpeed = Math.hypot(dp.vx, dp.vy);

        if (dp.nTarget && particleEased > 0) {
          const nOpacity = idleOpacity + particleEased * 0.85;
          const finalOpacity = Math.max(opacity, nOpacity);

          if (!isDark && currentSpeed > 2.0 && particleEased < 0.95) {
            ctx.shadowColor = 'rgba(124, 58, 237, 0.4)';
            ctx.shadowBlur = Math.min(8, currentSpeed * 0.15);
          } else {
            ctx.shadowBlur = 0;
          }

          ctx.fillStyle = particleEased > 0.05
            ? nGradient(dp.nTarget.t, finalOpacity)
            : (() => {
                const c = Math.round(baseC + (hotC - baseC) * factor);
                return `rgba(${c},${c},${c},${finalOpacity})`;
              })();
        } else {
          ctx.shadowBlur = 0;
          const dimmed = opacity * (1 - globalEased * 0.22);
          let finalOpacity = dimmed;

          if (idleFactor > 0 && dist < INTERACT) {
            const pulse = Math.sin(time * 1.8 + dp.ox * 0.04) * 0.04 * idleFactor;
            finalOpacity = Math.max(0.0, Math.min(1, dimmed + pulse));
          }

          const c = Math.round(baseC + (hotC - baseC) * factor);
          ctx.fillStyle = `rgba(${c},${c},${c},${finalOpacity})`;
        }

        // Draw backtick character
        ctx.fillText('`', dp.x, dp.y);
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [viewport, mouse, tier]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 'var(--z-particles)',
        pointerEvents: 'none',
        display: 'block',
        width: '100%',
        height: '100%',
      }}
    />
  );
}
