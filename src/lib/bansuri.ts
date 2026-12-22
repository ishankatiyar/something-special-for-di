/**
 * Gentle bansuri-style music, composed live in the browser with the Web Audio API.
 *
 * No recording is used, so there are no copyright concerns. It plays slow,
 * unhurried phrases in Raag Bhupali (Sa Re Ga Pa Dha) over a soft tanpura-like
 * drone, with a little breath and reverb — like a flute heard across the Yamuna.
 */

export interface MusicEngine {
  start(volume: number): Promise<void>;
  stop(): void;
  dispose(): void;
}

type Note = [degree: number, beats: number];

// Scale degrees in semitones from Sa. Negative = lower octave.
const S = 0, R = 2, G = 4, P = 7, D = 9, S2 = 12, Dl = -3, Pl = -5;

const PHRASES: Note[][] = [
  [[G, 1], [R, 0.5], [S, 1.5], [Dl, 1], [S, 2.5]],
  [[S, 1], [R, 1], [G, 1.5], [P, 1], [G, 0.5], [R, 2.5]],
  [[P, 1], [D, 1], [S2, 2], [D, 0.5], [P, 2]],
  [[G, 1], [P, 1], [D, 1], [P, 0.5], [G, 1], [R, 0.5], [S, 3]],
  [[Dl, 1], [S, 1], [R, 1], [G, 3]],
  [[S2, 1.5], [D, 0.5], [P, 1], [G, 1], [R, 1], [S, 3]],
  [[Pl, 1], [Dl, 1], [S, 1.5], [R, 0.5], [G, 2], [R, 1], [S, 2.5]],
  [[G, 2], [P, 1], [G, 0.5], [R, 0.5], [S, 1], [Dl, 1], [S, 3]],
];

const SA = 293.66; // D4 — a comfortable bansuri register
const BEAT = 0.62; // seconds — slow and peaceful

const freqOf = (semitones: number) => SA * Math.pow(2, semitones / 12);

export class BansuriSynth implements MusicEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private voiceBus: GainNode | null = null;
  private timer: ReturnType<typeof setInterval> | null = null;
  private stopTimeout: ReturnType<typeof setTimeout> | null = null;
  private nextTime = 0;
  private lastPhrase = -1;
  private lastFreq = SA;
  private noise: AudioBuffer | null = null;

  private setup() {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    this.ctx = ctx;

    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    this.master = master;

    // Reverb — a generated, softly decaying impulse.
    const convolver = ctx.createConvolver();
    const len = Math.floor(ctx.sampleRate * 3.6);
    const impulse = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
    }
    convolver.buffer = impulse;
    const wet = ctx.createGain();
    wet.gain.value = 0.5;
    convolver.connect(wet).connect(master);

    const bus = ctx.createGain();
    bus.gain.value = 1;
    const dry = ctx.createGain();
    dry.gain.value = 0.7;
    bus.connect(dry).connect(master);
    bus.connect(convolver);
    this.voiceBus = bus;

    // Breath noise buffer
    const nlen = ctx.sampleRate * 2;
    const noise = ctx.createBuffer(1, nlen, ctx.sampleRate);
    const nd = noise.getChannelData(0);
    for (let i = 0; i < nlen; i++) nd[i] = Math.random() * 2 - 1;
    this.noise = noise;

    this.startDrone();
  }

  /** A soft tanpura-like bed: Sa and Pa, gently breathing. */
  private startDrone() {
    const ctx = this.ctx!;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 700;
    const droneGain = ctx.createGain();
    droneGain.gain.value = 0.05;
    filter.connect(droneGain).connect(this.voiceBus!);

    [SA / 2, (SA * 1.5) / 2, SA / 4].forEach((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.value = f;
      osc.detune.value = (i - 1) * 3;
      const g = ctx.createGain();
      g.gain.value = i === 2 ? 0.5 : 0.35;
      // slow "breathing" swell
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.07 + i * 0.03;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.18;
      lfo.connect(lfoGain).connect(g.gain);
      osc.connect(g).connect(filter);
      osc.start();
      lfo.start();
    });
  }

  private playNote(freq: number, start: number, dur: number) {
    const ctx = this.ctx!;
    const out = ctx.createGain();
    out.gain.setValueAtTime(0, start);
    out.gain.linearRampToValueAtTime(0.2, start + 0.14);
    out.gain.setTargetAtTime(0.16, start + 0.14, 0.4);
    const end = start + dur;
    out.gain.setTargetAtTime(0, end - 0.05, 0.22);
    out.connect(this.voiceBus!);

    // Fundamental + a quiet overtone give a hollow, woody flute tone.
    const osc = ctx.createOscillator();
    osc.type = "sine";
    const over = ctx.createOscillator();
    over.type = "sine";
    const overGain = ctx.createGain();
    overGain.gain.value = 0.06;

    // Meend — glide gently from the previous note.
    const from = this.lastFreq;
    const glide = Math.abs(from - freq) > 1 && Math.random() < 0.55;
    osc.frequency.setValueAtTime(glide ? from : freq, start);
    over.frequency.setValueAtTime((glide ? from : freq) * 2, start);
    if (glide) {
      osc.frequency.exponentialRampToValueAtTime(freq, start + 0.16);
      over.frequency.exponentialRampToValueAtTime(freq * 2, start + 0.16);
    }

    // Vibrato that blooms on longer notes.
    if (dur > 0.8) {
      const vib = ctx.createOscillator();
      vib.frequency.value = 4.8;
      const vibDepth = ctx.createGain();
      vibDepth.gain.setValueAtTime(0, start);
      vibDepth.gain.linearRampToValueAtTime(freq * 0.007, start + Math.min(0.9, dur * 0.6));
      vib.connect(vibDepth);
      vibDepth.connect(osc.frequency);
      vib.start(start);
      vib.stop(end + 1);
    }

    osc.connect(out);
    over.connect(overGain).connect(out);
    osc.start(start);
    over.start(start);
    osc.stop(end + 1.2);
    over.stop(end + 1.2);

    // Breath
    if (this.noise) {
      const n = ctx.createBufferSource();
      n.buffer = this.noise;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = freq * 2;
      bp.Q.value = 1.4;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0, start);
      ng.gain.linearRampToValueAtTime(0.05, start + 0.06);
      ng.gain.setTargetAtTime(0.012, start + 0.08, 0.15);
      ng.gain.setTargetAtTime(0, end - 0.05, 0.2);
      n.connect(bp).connect(ng).connect(out);
      n.start(start, Math.random());
      n.stop(end + 1.2);
    }

    this.lastFreq = freq;
  }

  private scheduleAhead = () => {
    const ctx = this.ctx;
    if (!ctx) return;
    while (this.nextTime < ctx.currentTime + 2.5) {
      let idx = Math.floor(Math.random() * PHRASES.length);
      if (idx === this.lastPhrase) idx = (idx + 1) % PHRASES.length;
      this.lastPhrase = idx;
      let t = this.nextTime;
      for (const [deg, beats] of PHRASES[idx]) {
        const dur = beats * BEAT * (0.95 + Math.random() * 0.1);
        this.playNote(freqOf(deg), t, dur);
        t += dur;
      }
      // A peaceful pause between phrases.
      this.nextTime = t + 2.2 + Math.random() * 2.6;
    }
  };

  async start(volume: number) {
    if (!this.ctx) this.setup();
    const ctx = this.ctx!;
    if (this.stopTimeout) {
      clearTimeout(this.stopTimeout);
      this.stopTimeout = null;
    }
    await ctx.resume();
    const now = ctx.currentTime;
    this.master!.gain.cancelScheduledValues(now);
    this.master!.gain.setValueAtTime(this.master!.gain.value, now);
    this.master!.gain.linearRampToValueAtTime(volume, now + 3.5); // fade in
    if (this.nextTime < now) this.nextTime = now + 0.8;
    this.scheduleAhead();
    if (!this.timer) this.timer = setInterval(this.scheduleAhead, 400);
  }

  stop() {
    const ctx = this.ctx;
    if (!ctx || !this.master) return;
    const now = ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(0, now + 1.8); // fade out
    this.stopTimeout = setTimeout(() => {
      if (this.timer) clearInterval(this.timer);
      this.timer = null;
      void ctx.suspend();
    }, 2000);
  }

  dispose() {
    if (this.timer) clearInterval(this.timer);
    if (this.stopTimeout) clearTimeout(this.stopTimeout);
    void this.ctx?.close();
    this.ctx = null;
  }
}

/**
 * Plays your own audio file (set `music.src`) with gentle fades.
 *
 * The sound is routed through a Web Audio gain node, because iPhone Safari
 * ignores `audio.volume`: without this the music would start at full volume
 * and stop abruptly there. Browsers without Web Audio fall back to `audio.volume`.
 */
export class FileAudio implements MusicEngine {
  private audio: HTMLAudioElement;
  private fadeFrame: number | null = null;
  private ctx: AudioContext | null = null;
  private gain: GainNode | null = null;
  private pauseTimeout: ReturnType<typeof setTimeout> | null = null;
  private webAudioFailed = false;

  constructor(src: string) {
    this.audio = new Audio(src);
    this.audio.loop = true;
    this.audio.preload = "none"; // the file downloads only when she presses play
    this.audio.volume = 0;
  }

  /** Connect audio element → gain → speakers, once. Returns false if unavailable. */
  private ensureGraph() {
    if (this.gain) return true;
    if (this.webAudioFailed) return false;
    try {
      const Ctx =
        window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) throw new Error("no Web Audio");
      const ctx = new Ctx();
      const source = ctx.createMediaElementSource(this.audio);
      const gain = ctx.createGain();
      gain.gain.value = 0;
      source.connect(gain).connect(ctx.destination);
      this.audio.volume = 1; // the gain node does the fading now
      this.ctx = ctx;
      this.gain = gain;
      return true;
    } catch {
      this.webAudioFailed = true;
      return false;
    }
  }

  private rampGain(target: number, seconds: number) {
    const ctx = this.ctx!;
    const g = this.gain!.gain;
    const now = ctx.currentTime;
    g.cancelScheduledValues(now);
    g.setValueAtTime(g.value, now);
    g.linearRampToValueAtTime(target, now + seconds);
  }

  private fadeTo(target: number, ms: number, done?: () => void) {
    if (this.fadeFrame) cancelAnimationFrame(this.fadeFrame);
    const from = this.audio.volume;
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      this.audio.volume = Math.max(0, Math.min(1, from + (target - from) * k));
      if (k < 1) this.fadeFrame = requestAnimationFrame(step);
      else done?.();
    };
    this.fadeFrame = requestAnimationFrame(step);
  }

  async start(volume: number) {
    if (this.pauseTimeout) {
      clearTimeout(this.pauseTimeout);
      this.pauseTimeout = null;
    }
    if (this.ensureGraph()) {
      // Call both before awaiting anything, so they happen inside her tap.
      const resumed = this.ctx!.resume();
      const played = this.audio.play();
      await Promise.all([resumed, played]);
      this.rampGain(volume, 2.5); // fade in
    } else {
      await this.audio.play();
      this.fadeTo(volume, 2500);
    }
  }

  stop() {
    if (this.gain) {
      this.rampGain(0, 1.5); // fade out, then pause
      if (this.pauseTimeout) clearTimeout(this.pauseTimeout);
      this.pauseTimeout = setTimeout(() => {
        this.audio.pause();
        this.pauseTimeout = null;
      }, 1600);
    } else {
      this.fadeTo(0, 1500, () => this.audio.pause());
    }
  }

  dispose() {
    if (this.fadeFrame) cancelAnimationFrame(this.fadeFrame);
    if (this.pauseTimeout) clearTimeout(this.pauseTimeout);
    this.audio.pause();
    void this.ctx?.close();
    this.ctx = null;
    this.gain = null;
  }
}
