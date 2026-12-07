/**
 * Small shared physics + maths helpers.
 * Kept dependency-free so simulations stay pure functions of their state.
 */

export const clamp = (value: number, min: number, max: number): number => Math.min(max, Math.max(min, value))

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t

export const roundTo = (value: number, digits = 2): number => {
  const factor = 10 ** digits
  return Math.round(value * factor) / factor
}

export const mapRange = (value: number, inMin: number, inMax: number, outMin: number, outMax: number): number => {
  if (inMax - inMin === 0) return outMin
  return outMin + ((value - inMin) / (inMax - inMin)) * (outMax - outMin)
}

/**
 * Ease `current` towards `target` — an exponential approach, the shape almost
 * everything in nature follows when it settles (cooling, damping, a shape
 * morphing). Frame-rate independent.
 */
export const approach = (current: number, target: number, dt: number, speed = 6): number =>
  current + (target - current) * Math.min(1, dt * speed)

export const toRadians = (degrees: number): number => (degrees * Math.PI) / 180
export const toDegrees = (radians: number): number => (radians * 180) / Math.PI

/* ------------------------------------------------------------ kinematics */

/** v = u + at */
export const velocityAfter = (u: number, a: number, t: number): number => u + a * t

/** s = ut + ½at² */
export const displacementAfter = (u: number, a: number, t: number): number => u * t + 0.5 * a * t * t

/** v² = u² + 2as, returning the non-negative root. */
export const velocityFromDisplacement = (u: number, a: number, s: number): number =>
  Math.sqrt(Math.max(0, u * u + 2 * a * s))

/**
 * One semi-implicit Euler step. Stable enough for classroom simulations and
 * far more predictable than explicit Euler when acceleration is large.
 */
export function integrate(position: number, velocity: number, acceleration: number, dt: number) {
  const nextVelocity = velocity + acceleration * dt
  return { position: position + nextVelocity * dt, velocity: nextVelocity }
}

/** Kinetic friction magnitude, given a normal force. */
export const frictionForce = (mu: number, normal: number): number => mu * normal

/** Standard gravity used across the physics simulations. */
export const G = 9.8

/* ---------------------------------------------------------------- random */

/**
 * Deterministic pseudo-random generator (mulberry32). Simulations that need
 * randomness use this so a "reset" reproduces the same run when seeded.
 */
export function createRandom(seed: number) {
  let a = seed >>> 0
  return function random(): number {
    a += 0x6d2b79f5
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
