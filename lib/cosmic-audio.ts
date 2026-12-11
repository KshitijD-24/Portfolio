/** Small, asset-free soundscape. Nothing is constructed until a user gesture. */
export class CosmicAudio {
  private context: AudioContext | null = null;
  private master: GainNode | null = null;
  private ambience: GainNode | null = null;
  private noise: AudioBuffer | null = null;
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
    master.gain.value = 0.6; // Requested master volume: 60%.
    const limiter = context.createDynamicsCompressor();
    limiter.threshold.value = -16;
    limiter.ratio.value = 8;
    master.connect(limiter).connect(context.destination);
    this.master = master;

    const bed = context.createGain();
    bed.gain.value = 0;
    bed.connect(master);
    this.ambience = bed;
    // Spacecraft engine and a slow cosmic harmonic; silent outside interaction.
    for (const [frequency, level] of [[55, 0.12], [82.41, 0.055], [164.81, 0.025]]) {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.frequency.value = frequency;
      gain.gain.value = level;
      oscillator.connect(gain).connect(bed);
      oscillator.start();
    }
    const noise = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
    const samples = noise.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    this.noise = noise;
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
    bed.linearRampToValueAtTime(0.45, now + 0.12);
    bed.setTargetAtTime(0, now + 0.65, 0.3);

    if (kind === 'scroll') {
      if (now - this.lastScroll < 0.22) return;
      this.lastScroll = now;
      this.whoosh(0.5, 0.075);
      if (Math.random() < 0.3) this.tone(1100 + Math.random() * 1400, 0.12, 0.018);
    } else if (kind === 'hover') {
      if (now - this.lastHover < 0.3) return;
      this.lastHover = now;
      this.tone(660, 0.12, 0.035);
    } else if (kind === 'travel') {
      this.whoosh(0.85, 0.12);
      this.tone(220, 0.45, 0.06, 660);
    } else {
      this.tone(880, 0.18, 0.065, 1320);
      this.tone(1320, 0.26, 0.025);
    }
  }

  private tone(frequency: number, duration: number, level: number, end = frequency) {
    if (!this.context || !this.master || this.voices >= 12) return;
    const context = this.context;
    const source = context.createOscillator();
    source.type = 'sine';
    source.frequency.setValueAtTime(frequency, context.currentTime);
    source.frequency.exponentialRampToValueAtTime(end, context.currentTime + duration);
    this.envelope(source, duration, level);
  }

  private whoosh(duration: number, level: number) {
    if (!this.context || !this.master || !this.noise || this.voices >= 12) return;
    const context = this.context;
    const source = context.createBufferSource();
    source.buffer = this.noise;
    const filter = context.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 0.7;
    filter.frequency.setValueAtTime(220, context.currentTime);
    filter.frequency.exponentialRampToValueAtTime(1800, context.currentTime + duration * 0.4);
    filter.frequency.exponentialRampToValueAtTime(100, context.currentTime + duration);
    source.connect(filter);
    this.envelope(source, duration, level, filter);
  }

  private envelope(source: AudioScheduledSourceNode, duration: number, level: number, output: AudioNode = source) {
    const context = this.context!;
    const gain = context.createGain();
    const now = context.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(level, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    output.connect(gain).connect(this.master!);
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
    else if (this.context && this.master) this.master.gain.value = 0.6;
  }

  wake() {
    if (this.master && !this.muted) this.master.gain.value = 0.6;
  }

  dispose() {
    this.disposed = true;
    this.onReady = () => {};
    void this.context?.close().catch(() => {});
  }
}
