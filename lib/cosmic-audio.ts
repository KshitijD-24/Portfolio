/** Small, asset-free soundscape. Nothing is constructed until a user gesture. */
export class CosmicAudio {
  private context: AudioContext | null = null;
  private master: GainNode | null = null;
  private ambience: GainNode | null = null;
  private organ: OscillatorNode[] = [];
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
    return this.disposed || this.muted || document.hidden ||
      Array.from(document.querySelectorAll<HTMLMediaElement>('video, audio'))
        .some((media) => !media.paused && !media.muted && media.volume > 0);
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
    for (const frequency of [110, 164.81, 220, 261.63, 329.63, 493.88]) {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.setPeriodicWave(wave);
      oscillator.frequency.value = frequency;
      gain.gain.value = 0.055;
      oscillator.connect(gain).connect(bed);
      oscillator.start();
      this.organ.push(oscillator);
    }
    return true;
  }

  /** Resume synchronously inside the gesture handler, as required by browsers. */
  interact(kind: 'scroll' | 'hover' | 'click' | 'travel') {
    if (this.blocked()) return;
    try {
      if (!this.context && !this.setup()) return;
      const context = this.context!;
      if (context.state !== 'running') {
        const requested = performance.now();
        void context.resume().then(() => {
          if (this.blocked() || performance.now() - requested > 800) return;
          this.onReady(context.state === 'running');
          if (context.state === 'running') this.play(kind);
        }).catch(() => this.onReady(false));
      } else {
        this.onReady(true);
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
    bed.linearRampToValueAtTime(0.55, now + 0.65);
    bed.setTargetAtTime(0, now + 1, 0.85);
    if (now - this.lastChord >= 4.8) {
      const chords = [
        [110, 164.81, 220, 261.63, 329.63, 493.88], // A minor add9
        [87.31, 130.81, 174.61, 220, 261.63, 329.63], // F major7
        [130.81, 196, 261.63, 293.66, 329.63, 392], // C add9
        [98, 146.83, 196, 220, 293.66, 392], // G sus2
      ];
      const notes = chords[this.chord % chords.length];
      this.organ.forEach((oscillator, index) =>
        oscillator.frequency.setTargetAtTime(notes[index], now, 0.9),
      );
      this.chord++;
      this.lastChord = now;
    }

    if (kind === 'scroll') {
      if (now - this.lastScroll < 1.8) return;
      this.lastScroll = now;
      // Sparse, original pentatonic notes: gentle nostalgia, no random shrill pings.
      const notes = [329.63, 392, 440, 523.25, 392, 329.63];
      this.tone(notes[this.note++ % notes.length], 2.4, 0.035);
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
    gain.gain.linearRampToValueAtTime(level, now + 0.14);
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
    else if (this.context && this.master) this.master.gain.value = 1;
  }

  wake() {
    if (this.master && !this.muted) this.master.gain.value = 1;
  }

  dispose() {
    this.disposed = true;
    this.onReady = () => {};
    void this.context?.close().catch(() => {});
  }
}
