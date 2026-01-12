
/**
 * Procedural Sound Service for DarePulse
 * Uses Web Audio API to create subtle, high-performance game sounds.
 */

class AudioService {
  private ctx: AudioContext | null = null;

  private initContext() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(freq: number, type: OscillatorType, duration: number, volume: number, slideTo?: number) {
    const ctx = this.initContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    if (slideTo) {
      // Use linearRamp for a more predictable 'whoosh' or exponential for 'zips'
      osc.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + duration);
    }

    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  // A light "blip" for general clicks
  playClick() {
    this.playTone(800, 'sine', 0.1, 0.15);
  }

  // A slightly higher "pop" for menu items
  playPop() {
    this.playTone(1200, 'sine', 0.08, 0.1);
  }

  // Rising notes for success/points
  playSuccess() {
    this.playTone(523.25, 'sine', 0.15, 0.1, 1046.50); // C5 to C6
  }

  // A distinct 'whoosh' sound for skipping or negative actions
  playSkip() {
    // Starts high and drops very quickly to simulate a 'swipe' or 'whoosh'
    this.playTone(600, 'sawtooth', 0.15, 0.08, 50);
  }

  // A celebratory flourish for game over
  playGameOver() {
    const ctx = this.initContext();
    const playNote = (freq: number, start: number, dur: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
      gain.gain.setValueAtTime(0, ctx.currentTime + start);
      gain.gain.linearRampToValueAtTime(0.1, ctx.currentTime + start + 0.05);
      gain.gain.linearRampToValueAtTime(0, ctx.currentTime + start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + start);
      osc.stop(ctx.currentTime + start + dur);
    };

    // Triumphant arpeggio: C4, E4, G4, C5
    playNote(261.63, 0, 0.3);
    playNote(329.63, 0.1, 0.3);
    playNote(392.00, 0.2, 0.3);
    playNote(523.25, 0.3, 0.6);
  }
}

export const audioService = new AudioService();
