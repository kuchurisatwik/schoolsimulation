/**
 * Web Audio API Sound Synthesizer
 *
 * Provides tactile audio feedback for simulation interactions, button clicks,
 * slider adjustments, meter beeps, quiz successes, and mission celebrations.
 * Requires no external audio files and supports universal mute toggle.
 */

const AUDIO_MUTE_KEY = 'labmate.audio.muted'

class SoundEngine {
  private ctx: AudioContext | null = null
  private muted: boolean = typeof window !== 'undefined' ? localStorage.getItem(AUDIO_MUTE_KEY) === 'true' : false
  private listeners = new Set<(muted: boolean) => void>()

  private getContext(): AudioContext | null {
    if (this.muted) return null
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }
    return this.ctx
  }

  isMuted(): boolean {
    return this.muted
  }

  setMuted(muted: boolean): void {
    this.muted = muted
    if (typeof window !== 'undefined') {
      localStorage.setItem(AUDIO_MUTE_KEY, String(muted))
    }
    for (const listener of this.listeners) listener(muted)
  }

  toggleMuted(): boolean {
    this.setMuted(!this.muted)
    return this.muted
  }

  subscribe(listener: (muted: boolean) => void): () => void {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  /** Soft mechanical click for buttons and switches */
  playClick(): void {
    const ctx = this.getContext()
    if (!ctx) return
    try {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(800, ctx.currentTime)
      osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.04)
      gain.gain.setValueAtTime(0.08, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start()
      osc.stop(ctx.currentTime + 0.04)
    } catch {
      // Audio context may be restricted
    }
  }

  /** Subtle tick for slider adjustments */
  playTick(): void {
    const ctx = this.getContext()
    if (!ctx) return
    try {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(1200, ctx.currentTime)
      gain.gain.setValueAtTime(0.04, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.02)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start()
      osc.stop(ctx.currentTime + 0.02)
    } catch {
      // Ignore audio error
    }
  }

  /** Upbeat chime for correct answers and achievements */
  playSuccess(): void {
    const ctx = this.getContext()
    if (!ctx) return
    try {
      const notes = [523.25, 659.25, 783.99, 1046.5] // C5, E5, G5, C6
      notes.forEach((freq, index) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        const start = ctx.currentTime + index * 0.08
        osc.type = 'sine'
        osc.frequency.setValueAtTime(freq, start)
        gain.gain.setValueAtTime(0.1, start)
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.3)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(start)
        osc.stop(start + 0.3)
      })
    } catch {
      // Ignore audio error
    }
  }

  /** Soft alert for wrong answers or burnout */
  playAlert(): void {
    const ctx = this.getContext()
    if (!ctx) return
    try {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sawtooth'
      osc.frequency.setValueAtTime(220, ctx.currentTime)
      osc.frequency.linearRampToValueAtTime(140, ctx.currentTime + 0.2)
      gain.gain.setValueAtTime(0.08, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start()
      osc.stop(ctx.currentTime + 0.2)
    } catch {
      // Ignore audio error
    }
  }

  /** Triumphant fanfare for completing a guided mission or mastering a topic */
  playFanfare(): void {
    const ctx = this.getContext()
    if (!ctx) return
    try {
      const chords = [
        { freqs: [523.25, 659.25], time: 0, dur: 0.15 },
        { freqs: [587.33, 698.46], time: 0.15, dur: 0.15 },
        { freqs: [659.25, 783.99], time: 0.3, dur: 0.18 },
        { freqs: [783.99, 1046.5, 1318.51], time: 0.48, dur: 0.6 },
      ]
      chords.forEach(({ freqs, time, dur }) => {
        freqs.forEach((f) => {
          const osc = ctx.createOscillator()
          const gain = ctx.createGain()
          const start = ctx.currentTime + time
          osc.type = 'triangle'
          osc.frequency.setValueAtTime(f, start)
          gain.gain.setValueAtTime(0.08, start)
          gain.gain.exponentialRampToValueAtTime(0.001, start + dur)
          osc.connect(gain)
          gain.connect(ctx.destination)
          osc.start(start)
          osc.stop(start + dur)
        })
      })
    } catch {
      // Ignore audio error
    }
  }
}

export const sound = new SoundEngine()
