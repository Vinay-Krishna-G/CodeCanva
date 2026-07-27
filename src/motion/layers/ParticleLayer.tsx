'use client';

/**
 * The uploaded reference image is the ground truth.
 * Reproduce its composition as closely as possible.
 * The current implementation is only a starting point, not the desired result.
 *
 * Reference observations:
 * – Dark background with dense backtick field filling the ENTIRE hero
 * – N occupies roughly right 45% of viewport, full hero height
 * – Each N stroke is 6-8 particles wide (true volumetric mass)
 * – Gradient: orange (top) → pink/magenta → purple → cyan (bottom)
 * – Background particles clearly visible at ~15% opacity around the N
 * – Particles inside N are bright (80-95% opacity)
 * – Particle size: ~10-11px monospace backtick — clearly readable
 * – Grid spacing: ~11px — very dense, field feels alive
 */

import React, { useEffect, useRef } from 'react';
import { useMotion } from '../providers/MotionProvider';
import { PointerEngine } from '../scene/PointerEngine';

// ─────────────────────────────────────────────────────────────────────────────
// N SILHOUETTE — geometric test, returns t ∈ [0,1] (vertical, top→bottom)
// or null if the point is outside the N.
//
// The N is composed of three thick strokes:
//   1. Left vertical bar
//   2. Diagonal (TL → BR)
//   3. Right vertical bar
//
// SW = stroke thickness in pixels (must be large — 6-8× grid spacing)
// ─────────────────────────────────────────────────────────────────────────────
function getNMembership(
  ox: number, oy: number,
  cx: number, cy: number,
  W:  number, H:  number,
  SW: number
): number | null {
  const x  = ox - cx;
  const y  = oy - cy;
  const hw = W / 2;
  const hh = H / 2;

  // Bounding box early-exit
  if (x < -hw || x > hw || y < -hh || y > hh) return null;

  // t = 0 at top, 1 at bottom — used for gradient mapping
  const t = (y + hh) / H;

  // Left vertical stroke
  if (x <= -hw + SW) return t;

  // Right vertical stroke
  if (x >= hw - SW) return t;

  // Diagonal stroke: from centre of left stroke top → centre of right stroke bottom
  const aX = -hw + SW / 2;   // start X
  const aY = -hh;             // start Y (top)
  const bX =  hw - SW / 2;   // end X
  const bY =  hh;             // end Y (bottom)
  const dX = bX - aX;
  const dY = bY - aY;
  const dL = Math.sqrt(dX * dX + dY * dY);
  const px = x - aX;
  const py = y - aY;
  const proj = (px * dX + py * dY) / (dX * dX + dY * dY);

  if (proj >= 0 && proj <= 1) {
    const perp = Math.abs(dY * px - dX * py) / dL;
    if (perp <= SW / 2) return t;
  }

  return null;
}

// ─────────────────────────────────────────────────────────────────────────────
// 4-STOP GRADIENT  #FF6A00 → #FF3CAC → #7C3AED → #06B6D4
// Matches reference: orange top → pink/magenta → purple → cyan bottom
// ─────────────────────────────────────────────────────────────────────────────
function nGradient(t: number, alpha: number): string {
  // Palette stops at t = 0, 0.33, 0.67, 1.0
  const stops = [
    [255, 106,   0],   // #FF6A00  orange
    [255,  60, 172],   // #FF3CAC  pink/magenta
    [124,  58, 237],   // #7C3AED  purple
    [  6, 182, 212],   // #06B6D4  cyan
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

// Ken Perlin smootherstep — C² continuous
function smootherstep(t: number): number {
  t = Math.max(0, Math.min(1, t));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
export default function ParticleLayer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { mouse, viewport, tier } = useMotion();
  const engineRef = useRef<PointerEngine | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // ── High-DPI canvas ──────────────────────────────────────────────
    const dpr = window.devicePixelRatio || 1;
    canvas.width  = viewport.width  * dpr;
    canvas.height = viewport.height * dpr;
    canvas.style.width  = `${viewport.width}px`;
    canvas.style.height = `${viewport.height}px`;

    const isMobile = tier === 'low';

    // ── Grid density ─────────────────────────────────────────────────
    // Reference shows dense field filling entire hero.
    // 11px → ~7400 particles at 1280×716. Dense but manageable.
    // Mobile uses sparser 22px grid without N formation.
    const SPACING = isMobile ? 22 : 11;
    const engine  = new PointerEngine(
      isMobile ? 120 : 170,
      isMobile ? 0.08 : 0.11
    );
    engine.initGrid(viewport.width, viewport.height, SPACING);
    engineRef.current = engine;

    const particles = engine.particles;
    const len       = particles.length;

    // ── N geometry — matching reference proportions ──────────────────
    // Reference: N is very tall, occupying ~70% of hero height.
    // Stroke width is thick — ~7 particle columns wide at 11px = 77px.
    const ZONE_X = viewport.width  * 0.55;   // cursor must cross right 45%
    const N_H    = viewport.height * 0.72;   // very tall
    const N_W    = N_H * 0.66;               // proportional width
    const N_CX   = viewport.width  * 0.775;  // centered in right zone
    const N_CY   = viewport.height * 0.48;   // slightly above center
    const SW     = Math.max(70, SPACING * 7); // 7 columns thick = ~77px

    // ── Pre-compute N membership (once, at setup) ────────────────────
    const nMem: (number | null)[] = new Array(len).fill(null);
    if (!isMobile) {
      for (let i = 0; i < len; i++) {
        nMem[i] = getNMembership(
          particles[i].ox, particles[i].oy,
          N_CX, N_CY, N_W, N_H, SW
        );
      }
    }

    // ── Mutable animation state ──────────────────────────────────────
    let rafId: number;
    let localX      = mouse.x;
    let localY      = mouse.y;
    let nActivation = 0;   // 0 = field, 1 = N fully formed
    let lastFrameTs = performance.now();

    const lastMoveRef  = { current: Date.now() };
    const prevMouseRef = { current: { x: mouse.targetX, y: mouse.targetY } };

    // ── Render ────────────────────────────────────────────────────────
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

      // Smooth cursor
      localX += (targetX - localX) * 0.08;
      localY += (targetY - localY) * 0.08;
      engine.update(localX, localY);

      // ── N activation — ramp in 800ms, dissolve 1100ms ─────────────
      const inZone = !isMobile && localX > ZONE_X;
      nActivation  = Math.max(0, Math.min(1,
        nActivation + (inZone ? dt / 0.80 : -dt / 1.10)
      ));
      const eased = smootherstep(nActivation);

      // ── Theme ──────────────────────────────────────────────────────
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      // Idle: invisible. Only cursor proximity and N formation reveal particles.
      const idleOpacity = 0.0;
      const baseC        = isDark ? 160 : 100;  // glyph shade when cursor-near
      const hotC         = isDark ? 240 :   5;   // glyph shade at cursor center

      const INTERACT = 220; // cursor interaction radius (px)

      // ── Font — 16px bold: unmistakably visible backtick characters ─
      ctx.textAlign    = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `bold 16px "SF Mono","JetBrains Mono","IBM Plex Mono","Fira Code",monospace`;

      for (let i = 0; i < len; i++) {
        const p  = particles[i];

        // ── Cursor proximity ───────────────────────────────────────
        const dx     = p.x - localX;
        const dy     = p.y - localY;
        const dist   = Math.hypot(dx, dy);
        const isNear = dist < INTERACT;
        let   factor = 0;
        let   opacity = idleOpacity;

        if (isNear) {
          factor = (INTERACT - dist) / INTERACT;
          if      (factor <= 0.12) opacity = idleOpacity + (factor / 0.12) * 0.08;
          else if (factor <= 0.40) opacity = (idleOpacity + 0.08) + ((factor - 0.12) / 0.28) * 0.28;
          else                     opacity = (idleOpacity + 0.36) + ((factor - 0.40) / 0.60) * 0.50;
        }

        // ── N silhouette ───────────────────────────────────────────
        const nT = nMem[i];

        if (nT !== null && eased > 0) {
          // Particle is inside the N.
          //
          // It stays exactly at its grid position — no movement.
          // The N appears because these particles go from ~16% to ~90% opacity,
          // transitioning from monochrome to gradient color.
          //
          // This produces the "volumetric cloud" effect:
          // every backtick inside the N silhouette becomes bright,
          // and the dense 11px grid gives enough particles that
          // each stroke has 6-7 particles of mass.

          const nOpacity     = idleOpacity + eased * 0.68;  // → 0.98 at full
          const finalOpacity = Math.max(opacity, nOpacity);

          // Gradient starts appearing early (eased > 0.05) for a smooth colour reveal
          ctx.fillStyle = eased > 0.05
            ? nGradient(nT, finalOpacity)
            : (() => {
                const c = Math.round(baseC + (hotC - baseC) * factor);
                return `rgba(${c},${c},${c},${finalOpacity})`;
              })();

        } else {
          // Regular background particle — always visible, monochrome.
          //
          // Dim very slightly when N forms (max 22% reduction) to boost N contrast
          // while keeping surrounding field visible (matches reference).
          const dimmed       = opacity * (1 - eased * 0.22);
          let   finalOpacity = dimmed;

          // Subtle idle breathing
          if (idleFactor > 0 && isNear) {
            const pulse = Math.sin(time * 1.8 + p.ox * 0.04) * 0.04 * idleFactor;
            finalOpacity = Math.max(0.01, Math.min(1, dimmed + pulse));
          }

          const c = Math.round(baseC + (hotC - baseC) * factor);
          ctx.fillStyle = `rgba(${c},${c},${c},${finalOpacity})`;
        }

        // Draw backtick at the physics position (includes cursor repulsion from engine)
        ctx.fillText('`', p.x, p.y);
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
