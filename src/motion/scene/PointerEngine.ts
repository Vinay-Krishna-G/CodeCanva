export interface Particle {
  x: number;
  y: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  size: number;
}

export class PointerEngine {
  particles: Particle[] = [];
  radius = 90;
  pushStrength = 0.18;
  springTension = 0.02;
  damping = 0.86;

  constructor(radius?: number, pushStrength?: number, springTension?: number, damping?: number) {
    if (radius !== undefined) this.radius = radius;
    if (pushStrength !== undefined) this.pushStrength = pushStrength;
    if (springTension !== undefined) this.springTension = springTension;
    if (damping !== undefined) this.damping = damping;
  }

  initGrid(width: number, height: number, spacing = 80) {
    this.particles = [];
    const cols = Math.floor(width / spacing) + 1;
    const rows = Math.floor(height / spacing) + 1;

    const startX = (width - (cols - 1) * spacing) / 2;
    const startY = (height - (rows - 1) * spacing) / 2;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = startX + c * spacing;
        const y = startY + r * spacing;
        this.particles.push({
          x,
          y,
          ox: x,
          oy: y,
          vx: 0,
          vy: 0,
          size: 4
        });
      }
    }
  }

  update(mouseX: number, mouseY: number) {
    const len = this.particles.length;
    const radius = 200; // 260px falloff radius matching new reveal boundaries

    for (let i = 0; i < len; i++) {
      const p = this.particles[i];
      const dx = p.ox - mouseX;
      const dy = p.oy - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      let targetX = p.ox;
      let targetY = p.oy;

      if (dist < radius) {
        const factor = (radius - dist) / radius; // 1 at cursor, 0 at boundary
        const pushAmount = Math.pow(factor, 2.2) * 22; // up to 22px push
        const angle = Math.atan2(dy, dx);

        targetX = p.ox + Math.cos(angle) * pushAmount;
        targetY = p.oy + Math.sin(angle) * pushAmount;
      }

      // Smooth easing return back to grid coordinates
      p.x += (targetX - p.x) * 0.08;
      p.y += (targetY - p.y) * 0.08;
    }
  }
}
