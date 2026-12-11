/** Small, asset-free soundscape. Nothing is constructed until a user gesture. */
export class CosmicAudio {
  private context: AudioContext | null = null;
  private master: GainNode | null = null;
  private ambience: GainNode | null = null;
  private organ: { voices: OscillatorNode[]; gain: GainNode }[] = [];
  private activeBank = 0;
  private lastPulse = -Infinity;
  private mediaPlaying = false;
  private resuming = false;
  private pendingInteraction: { kind: 'scroll' | 'hover' | 'click' | 'travel'; at: number } | null = null;
  private ready = false;
  private space: AudioNode | null = null;
  private chord = 0;
  private note = 0;
  private lastChord = -Infinity;
  private voices = 0;
  private lastScroll = -Infinity;
  private lastHover = -Infinity;
  private disposed = false;
  muted = false;

  constructor(private onReady: (ready: boolean) => void) {}

  private blocked() {
    return this.disposed || this.muted || document.hidden || this.mediaPlaying;
  }

  setMediaPlaying(playing: boolean) {
    this.mediaPlaying = playing;
    if (playing) this.silence();
  }

  private setup() {
    const Audio = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Audio) return false;
    const context = new Audio();
    this.context = context;
    const master = context.createGain();
    master.gain.value = 1; // Requested master volume: 100%.
    const limiter = context.createDynamicsCompressor();
    limiter.threshold.value = -16;
    limiter.ratio.value = 8;
    master.connect(limiter).connect(context.destination);
    this.master = master;

    const bed = context.createGain();
    bed.gain.value = 0;
    // Warm organ registration with a restrained upper register, rather than noise.
    const filter = context.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1400;
    filter.Q.value = 0.35;
    filter.connect(master);
    this.space = filter;
    bed.connect(filter);
    this.ambience = bed;

    // Soft, dark echoes create distance without downloading a soundtrack.
    const delay = context.createDelay(2);
    delay.delayTime.value = 0.6;
    const feedback = context.createGain();
    feedback.gain.value = 0.24;
    const dark = context.createBiquadFilter();
    dark.type = 'lowpass';
    dark.frequency.value = 900;
    const wet = context.createGain();
    wet.gain.value = 0.3;
    filter.connect(delay);
    delay.connect(dark).connect(feedback).connect(delay);
    delay.connect(wet).connect(master);

    const wave = context.createPeriodicWave(
      new Float32Array([0, 0, 0, 0, 0]),
      new Float32Array([0, 1, 0.24, 0.075, 0.02]),
    );
    // Alternate two stable chord banks. Crossfades avoid pitch slides and restarts.
    for (let bank = 0; bank < 2; bank++) {
      const bankGain = context.createGain();
      bankGain.gain.value = bank === 0 ? 1 : 0;
      bankGain.connect(bed);
      const voices: OscillatorNode[] = [];
      for (const frequency of [110, 164.81, 220, 261.63, 329.63, 493.88]) {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.setPeriodicWave(wave);
        oscillator.frequency.value = frequency;
        gain.gain.value = 0.055;
        oscillator.connect(gain).connect(bankGain);
        oscillator.start();
        voices.push(oscillator);
      }
      this.organ.push({ voices, gain: bankGain });
    }
    return true;
  }

  /** Resume synchronously inside the gesture handler, as required by browsers. */
  interact(kind: 'scroll' | 'hover' | 'click' | 'travel') {
    // Wheel + scroll + touch can fire hundreds of times per second.
    // Do no DOM reads, React updates or audio scheduling for redundant pulses.
    const pulse = performance.now();
    if (kind === 'scroll' && pulse - this.lastPulse < 100) return;
    if (kind === 'scroll') this.lastPulse = pulse;
    if (this.blocked()) return;
    try {
      if (!this.context && !this.setup()) return;
      const context = this.context!;
      if (context.state !== 'running') {
        this.pendingInteraction = { kind, at: performance.now() };
        // A real tap must be able to unlock a resume requested by an earlier wheel.
        if (this.resuming) { void context.resume().catch(() => {}); return; }
        this.resuming = true;
        void context.resume().then(() => {
          const pending = this.pendingInteraction;
          if (this.blocked() || !pending || performance.now() - pending.at > 800) return;
          if (context.state === 'running') {
            const master = this.master!.gain;
            master.cancelScheduledValues(context.currentTime);
            master.setValueAtTime(0, context.currentTime);
            master.linearRampToValueAtTime(1, context.currentTime + 0.2);
            if (!this.ready) { this.ready = true; this.onReady(true); }
            this.play(pending.kind);
          }
        }).catch(() => this.onReady(false)).finally(() => { this.resuming = false; this.pendingInteraction = null; });
      } else {
        if (!this.ready) { this.ready = true; this.onReady(true); }
        this.play(kind);
      }
    } catch {
      // Browsers without Web Audio keep the portfolio fully usable.
      this.onReady(false);
    }
  }

  private play(kind: 'scroll' | 'hover' | 'click' | 'travel') {
    if (this.blocked() || !this.context || !this.master || !this.ambience) return;
    const context = this.context;
    const now = context.currentTime;
    const bed = this.ambience.gain;
    if (typeof bed.cancelAndHoldAtTime === 'function') bed.cancelAndHoldAtTime(now);
    else {
      const value = bed.value;
      bed.cancelScheduledValues(now);
      bed.setValueAtTime(value, now);
    }
    // Wheel events sustain one musical phrase instead of retriggering a whoosh.
    // Exponential smoothing starts immediately; repeated wheel pulses never
    // postpone the fade-in endpoint. The audio thread owns the release tail.
    bed.setTargetAtTime(0.55, now, 0.28);
    bed.setTargetAtTime(0, now + 0.5, 1.25);
    if (now - this.lastChord >= 6.4) {
      const chords = [
        [110, 164.81, 220, 261.63, 329.63, 493.88], // A minor add9
        [87.31, 130.81, 174.61, 220, 261.63, 329.63], // F major7
        [130.81, 196, 261.63, 293.66, 329.63, 392], // C add9
        [98, 146.83, 196, 220, 293.66, 392], // G sus2
      ];
      const notes = chords[this.chord % chords.length];
      const nextBank = this.chord === 0 ? 0 : 1 - this.activeBank;
      const next = this.organ[nextBank];
      next.voices.forEach((oscillator, index) =>
        oscillator.frequency.setValueAtTime(notes[index], now),
      );
      if (nextBank !== this.activeBank) {
        this.organ[this.activeBank].gain.gain.setTargetAtTime(0, now, 0.9);
        next.gain.gain.setTargetAtTime(1, now, 0.9);
      }
      this.activeBank = nextBank;
      this.chord++;
      this.lastChord = now;
    }

    if (kind === 'scroll') {
      if (now - this.lastScroll < 3.2) return;
      this.lastScroll = now;
      // Sparse, original pentatonic notes: gentle nostalgia, no random shrill pings.
      const notes = [329.63, 392, 440, 523.25, 392, 329.63];
      this.tone(notes[this.note++ % notes.length], 3.6, 0.025);
    } else if (kind === 'hover') {
      if (now - this.lastHover < 0.8) return;
      this.lastHover = now;
      this.tone(329.63, 0.9, 0.014);
    } else if (kind === 'travel') {
      this.tone(220, 2.4, 0.035);
      this.tone(329.63, 2.8, 0.025);
    } else {
      this.tone(440, 1.5, 0.025);
    }
  }

  private tone(frequency: number, duration: number, level: number) {
    if (!this.context || !this.master || this.voices >= 12) return;
    const context = this.context;
    const source = context.createOscillator();
    source.type = 'sine';
    source.frequency.setValueAtTime(frequency, context.currentTime);
    this.envelope(source, duration, level);
  }

  private envelope(source: AudioScheduledSourceNode, duration: number, level: number, output: AudioNode = source) {
    const context = this.context!;
    const gain = context.createGain();
    const now = context.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(level, now + 0.35);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    output.connect(gain).connect(this.space!);
    this.voices++;
    source.onended = () => {
      source.disconnect();
      if (output !== source) output.disconnect();
      gain.disconnect();
      this.voices--;
    };
    source.start();
    source.stop(now + duration + 0.02);
  }

  silence() {
    if (!this.context || !this.master) return;
    this.master.gain.cancelScheduledValues(this.context.currentTime);
    this.master.gain.value = 0;
    void this.context.suspend().catch(() => {});
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (muted) this.silence();
  }


  dispose() {
    this.disposed = true;
    this.onReady = () => {};
    void this.context?.close().catch(() => {});
  }
}
