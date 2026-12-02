/* ==========================================================================
   Real Sampled Tactile Foley & Live Acoustic CC0 Soundtrack Engine
   - BGM: "River Meditation" (FreePD / Jason Shaw, CC0 1.0 Public Domain)
   - Physical Foley SFX: Kenney RPG/Casino/Impact Audio via soundcn (CC0 1.0)
   - Zen Chimes: uisfx zen pack (CC0 1.0)
   All local .mp3 assets for universal WeChat iOS / Android / Desktop support
   ========================================================================== */

(function () {
  const BGM_SRC = 'assets/audio/bgm-kunming-sun.mp3';
  const BGM_TARGET_VOL = 0.34;

  const SFX_MANIFEST = {
    paperFlip1:  'assets/audio/sfx-paper-flip-1.mp3',
    paperFlip2:  'assets/audio/sfx-paper-flip-2.mp3',
    cardSlide:   'assets/audio/sfx-card-slide.mp3',
    waxOpen:     'assets/audio/sfx-wax-open.mp3',
    stampThud:   'assets/audio/sfx-stamp-thud.mp3',
    wingFlutter: 'assets/audio/sfx-wing-flutter.mp3',
    woodTap:     'assets/audio/sfx-wood-tap.mp3',
    cardTap:     'assets/audio/sfx-card-tap.mp3',
    zenStep:     'assets/audio/sfx-zen-step.mp3',
    zenComplete: 'assets/audio/sfx-zen-complete.mp3',
    gullCalls:   'assets/audio/sfx-gull-calls.mp3'
  };

  // Three distinct, crisp natural seagull call phrases inside sfx-gull-calls.mp3 (17.76s, CC0)
  const GULL_PHRASES = [
    { offset: 0.05, dur: 2.45 },  // Solo welcoming call
    { offset: 6.75, dur: 2.55 },  // Bright soaring mid-flight call
    { offset: 12.15, dur: 2.75 }  // Cheerful lakeside gull duet
  ];

  // Gentle pentatonic playback-rate ratios for sequential card decoding
  const PENTATONIC_RATES = [1.0, 1.122, 1.26, 1.498, 1.682];

  class TactileSound {
    constructor() {
      this.ctx = null;
      this.enabled = true;
      this.musicEnabled = true;
      this.musicPlaying = false;
      this.lastWhooshAt = 0;
      this.lastGullAt = 0;
      this.paperCycle = 0;
      this.gullCycle = 0;
      this.listeners = [];

      // Sample caches (Web Audio decoded buffers + raw prefetched ArrayBuffers + HTMLAudio fallbacks)
      this.rawBuffers = {};
      this.audioBuffers = {};
      this.decodingPromises = {};
      this.htmlPool = {};
      this.sfxMasterGain = null;

      // Streaming HTML5 Audio element for live-recorded acoustic BGM (strictly lazy — 0 bytes before user tap!)
      this.bgmEl = null;
      this.bgmFadeRaf = null;
      this.ambientGullTimer = null;
      this.pausedByVisibility = false;
      this.sfxPrefetchedAll = false;

      this.initBgmElement();
      this.prefetchEnvelopeSfx();
      this.bindVisibilityHandler();
    }

    initBgmElement() {
      if (typeof Audio === 'undefined') return;
      const el = new Audio();
      el.loop = true;
      el.preload = 'none';
      el.volume = 0;
      el.setAttribute('playsinline', 'true');
      el.setAttribute('webkit-playsinline', 'true');
      this.bgmEl = el;
    }

    ensureBgmSrc() {
      if (!this.bgmEl || this.bgmEl.dataset.srcLoaded) return;
      this.bgmEl.src = BGM_SRC;
      this.bgmEl.preload = 'auto';
      this.bgmEl.dataset.srcLoaded = '1';
    }

    prefetchKeys(keys) {
      const canFetch = typeof fetch === 'function' && window.location && window.location.protocol !== 'file:';
      keys.forEach((key) => {
        if (this.rawBuffers[key] || this.htmlPool[key]) return;
        const url = SFX_MANIFEST[key];
        if (!url) return;

        // Lightweight HTML5 Audio fallback (preload='none' so it never contends with first-screen images!)
        if (typeof Audio !== 'undefined') {
          try {
            const a = new Audio(url);
            a.preload = 'none';
            this.htmlPool[key] = a;
          } catch (_) {}
        }

        if (canFetch) {
          fetch(url)
            .then((res) => (res.ok ? res.arrayBuffer() : null))
            .then((buf) => {
              if (buf) {
                this.rawBuffers[key] = buf;
                if (this.ctx) this.decodeKey(key);
              }
            })
            .catch(() => {});
        }
      });
    }

    // Only prefetch the 2 tiny (~14 KB total) envelope SFX after initial render so mobile first paint stays instant!
    prefetchEnvelopeSfx() {
      const start = () => this.prefetchKeys(['waxOpen', 'paperFlip1']);
      if (typeof requestIdleCallback === 'function') {
        requestIdleCallback(start, { timeout: 1200 });
      } else {
        setTimeout(start, 650);
      }
    }

    // Load remaining SFX lazily only AFTER user interacts with the page
    prefetchRemainingSfx() {
      if (this.sfxPrefetchedAll) return;
      this.sfxPrefetchedAll = true;
      this.prefetchKeys(Object.keys(SFX_MANIFEST));
    }

    bindVisibilityHandler() {
      if (typeof document === 'undefined') return;
      document.addEventListener('visibilitychange', () => {
        if (!this.bgmEl) return;
        if (document.hidden) {
          this.clearAmbientGull();
          if (this.musicPlaying && !this.bgmEl.paused) {
            this.pausedByVisibility = true;
            this.bgmEl.pause();
          }
        } else if (this.pausedByVisibility && this.enabled && this.musicPlaying) {
          this.pausedByVisibility = false;
          this.bgmEl.play().catch(() => {});
          this.scheduleAmbientGull(12000);
        }
      });
    }

    onStateChange(fn) {
      if (typeof fn === 'function') this.listeners.push(fn);
    }

    emitState() {
      this.listeners.forEach((fn) => {
        try {
          fn({ enabled: this.enabled, musicPlaying: this.musicPlaying });
        } catch (_) {}
      });
    }

    ensureContext() {
      if (!this.enabled) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.sfxMasterGain = this.ctx.createGain();
        this.sfxMasterGain.gain.value = 1.05;
        if (typeof this.ctx.createDynamicsCompressor === 'function') {
          const comp = this.ctx.createDynamicsCompressor();
          comp.threshold.value = -6;
          comp.knee.value = 12;
          comp.ratio.value = 4;
          comp.attack.value = 0.005;
          comp.release.value = 0.12;
          this.sfxMasterGain.connect(comp);
          comp.connect(this.ctx.destination);
        } else {
          this.sfxMasterGain.connect(this.ctx.destination);
        }
        // Kick off Web Audio buffer decoding for all prefetched SFX
        Object.keys(SFX_MANIFEST).forEach((key) => this.decodeKey(key));
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    decodeKey(key) {
      if (!this.ctx || this.audioBuffers[key] || this.decodingPromises[key]) return;
      const raw = this.rawBuffers[key];
      if (!raw) return;
      // Copy buffer because decodeAudioData detaches the ArrayBuffer
      const copy = raw.slice(0);
      this.decodingPromises[key] = this.ctx
        .decodeAudioData(copy)
        .then((decoded) => {
          this.audioBuffers[key] = decoded;
        })
        .catch(() => {})
        .finally(() => {
          delete this.decodingPromises[key];
        });
    }

    hasUserActivated() {
      return !navigator.userActivation || navigator.userActivation.hasBeenActive;
    }

    // Play a real sampled MP3 via Web Audio buffer (zero-latency polyphonic) with instant HTML5 fallback
    playSample(key, opts = {}) {
      if (!this.enabled) return;
      this.prefetchKeys([key]);
      const volume = typeof opts.volume === 'number' ? opts.volume : 0.6;
      const rate = typeof opts.rate === 'number' ? opts.rate : 1.0;
      const delaySec = typeof opts.delay === 'number' ? opts.delay : 0;

      const ctx = this.ensureContext();
      const buffer = this.audioBuffers[key];

      if (ctx && buffer && this.sfxMasterGain) {
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        src.playbackRate.value = rate;

        const gain = ctx.createGain();
        gain.gain.value = volume;

        src.connect(gain);
        gain.connect(this.sfxMasterGain);
        src.start(ctx.currentTime + delaySec);
        return;
      }

      // Instant fallback (e.g., very first tap before decode finishes or file:// mode)
      const base = this.htmlPool[key];
      if (!base) return;
      const triggerHtml = () => {
        try {
          const clone = base.cloneNode(true);
          clone.volume = Math.max(0, Math.min(1, volume));
          clone.playbackRate = Math.max(0.5, Math.min(2.0, rate));
          clone.play().catch(() => {});
        } catch (_) {}
      };
      if (delaySec > 0) {
        setTimeout(triggerHtml, delaySec * 1000);
      } else {
        triggerHtml();
      }
    }

    fadeBgmVolume(targetVol, durationMs, onDone) {
      if (!this.bgmEl) {
        if (onDone) onDone();
        return;
      }
      if (this.bgmFadeRaf) {
        cancelAnimationFrame(this.bgmFadeRaf);
        this.bgmFadeRaf = null;
      }
      const startVol = this.bgmEl.volume;
      const startTime = performance.now();
      const step = (now) => {
        if (!this.bgmEl) return;
        const p = Math.min(1, (now - startTime) / Math.max(16, durationMs));
        // Gentle cubic ease-out curve
        const eased = 1 - Math.pow(1 - p, 3);
        this.bgmEl.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * eased));
        if (p < 1) {
          this.bgmFadeRaf = requestAnimationFrame(step);
        } else {
          this.bgmFadeRaf = null;
          if (onDone) onDone();
        }
      };
      this.bgmFadeRaf = requestAnimationFrame(step);
    }

    clearAmbientGull() {
      if (this.ambientGullTimer) {
        clearTimeout(this.ambientGullTimer);
        this.ambientGullTimer = null;
      }
    }

    scheduleAmbientGull(delayMs) {
      this.clearAmbientGull();
      if (!this.enabled || !this.musicPlaying) return;
      const wait = typeof delayMs === 'number' ? delayMs : (14000 + Math.random() * 9000);
      this.ambientGullTimer = setTimeout(() => {
        this.ambientGullTimer = null;
        if (!this.enabled || !this.musicPlaying || (typeof document !== 'undefined' && document.hidden)) return;
        this.playGullCry({ distance: 'far' });
        this.scheduleAmbientGull();
      }, wait);
    }

    startMusic() {
      if (!this.enabled || !this.musicEnabled) return false;
      this.ensureContext();
      this.prefetchRemainingSfx();
      if (!this.bgmEl) this.initBgmElement();
      if (!this.bgmEl) return false;
      this.ensureBgmSrc();

      this.pausedByVisibility = false;
      if (!this.musicPlaying || this.bgmEl.paused) {
        this.musicPlaying = true;
        this.emitState();
        const playPromise = this.bgmEl.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise
            .then(() => {
              if (this.musicPlaying && this.enabled) {
                this.fadeBgmVolume(BGM_TARGET_VOL, 1400);
                this.scheduleAmbientGull(5500);
              }
            })
            .catch(() => {
              this.musicPlaying = false;
              this.emitState();
            });
        } else {
          this.fadeBgmVolume(BGM_TARGET_VOL, 1400);
          this.scheduleAmbientGull(5500);
        }
      }
      return true;
    }

    stopMusic() {
      this.musicPlaying = false;
      this.pausedByVisibility = false;
      this.clearAmbientGull();
      if (this.bgmEl) {
        this.fadeBgmVolume(0, 360, () => {
          if (!this.musicPlaying && this.bgmEl) {
            this.bgmEl.pause();
          }
        });
      }
      this.emitState();
    }

    setEnabled(val) {
      this.enabled = Boolean(val);
      if (!this.enabled) {
        this.stopMusic();
      }
    }

    toggle() {
      this.enabled = !this.enabled;
      if (this.enabled) {
        this.musicEnabled = true;
        this.playTick();
        this.startMusic();
      } else {
        this.stopMusic();
      }
      this.emitState();
      return this.enabled;
    }

    vibrate(pattern) {
      if (
        typeof navigator !== 'undefined' &&
        typeof navigator.vibrate === 'function' &&
        this.hasUserActivated()
      ) {
        try {
          navigator.vibrate(pattern);
        } catch (_) {}
      }
    }

    // Soft organic wooden notebook tap for buttons, slider ticks & ink pads
    playTick() {
      const rate = 0.96 + Math.random() * 0.1;
      this.playSample('woodTap', { volume: 0.24, rate });
    }

    // Soft recorded air/feather flutter (rate-limited for scroll wingbeats & collage scatter)
    playWingWhoosh() {
      if (!this.hasUserActivated()) return;
      const nowMs = performance.now();
      if (nowMs - this.lastWhooshAt < 650) return;
      this.lastWhooshAt = nowMs;

      const rate = 0.92 + Math.random() * 0.14;
      this.playSample('wingFlutter', { volume: 0.36, rate });
    }

    // Studio-recorded archival paper page turn / cardstock slide (cycles 3 real samples)
    playPaperTear() {
      const keys = ['paperFlip1', 'paperFlip2', 'cardSlide'];
      const key = keys[this.paperCycle % keys.length];
      this.paperCycle++;
      const rate = 0.95 + Math.random() * 0.1;
      this.playSample(key, { volume: 0.56, rate });
    }

    // Crisp initial hairline ceramic stress crack right as fracture lines spiderweb across the wax seal
    playWaxStressTick() {
      if (!this.enabled) return;
      this.vibrate(10);
      const ctx = this.ensureContext();
      if (!ctx || !this.sfxMasterGain) {
        this.playSample('woodTap', { volume: 0.24, rate: 1.55 });
        return;
      }
      const now = ctx.currentTime + 0.005;
      // Ultra-short high-Q resonant snap (brittle sealing wax hairline fissure)
      [0, 0.036].forEach((offset, idx) => {
        const len = Math.floor(ctx.sampleRate * 0.024);
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const ch = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
          ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.18));
        }
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(idx === 0 ? 3200 : 4100, now + offset);
        bp.Q.setValueAtTime(3.2, now + offset);
        const g = ctx.createGain();
        g.gain.setValueAtTime(idx === 0 ? 0.34 : 0.22, now + offset);
        g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.024);
        src.connect(bp);
        bp.connect(g);
        g.connect(this.sfxMasterGain);
        src.start(now + offset);
      });
    }

    // Real recorded craft-envelope unseal tear + layered brittle sealing-wax ceramic shatter & tumbling chips
    playWaxCrack() {
      if (!this.enabled) return;
      this.playSample('waxOpen', { volume: 0.76, rate: 1.0 });
      this.playSample('woodTap', { volume: 0.36, rate: 1.38, delay: 0.01 });
      this.vibrate([12, 20, 16]);

      const ctx = this.ensureContext();
      if (!ctx || !this.sfxMasterGain) return;
      const now = ctx.currentTime + 0.004;

      // Primary crisp brittle snap burst + 3 delicate tumbling wax shard micro-clicks
      const bursts = [
        { t: 0.0,   freq: 2150, q: 2.2, dur: 0.042, gain: 0.42 },
        { t: 0.022, freq: 3500, q: 3.4, dur: 0.028, gain: 0.28 },
        { t: 0.145, freq: 2780, q: 4.5, dur: 0.020, gain: 0.14 },
        { t: 0.215, freq: 3320, q: 4.8, dur: 0.018, gain: 0.11 },
        { t: 0.285, freq: 2460, q: 4.2, dur: 0.022, gain: 0.08 }
      ];
      bursts.forEach((b) => {
        const len = Math.max(64, Math.floor(ctx.sampleRate * b.dur));
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const ch = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
          ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.22));
        }
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(b.freq, now + b.t);
        bp.Q.setValueAtTime(b.q, now + b.t);
        const g = ctx.createGain();
        g.gain.setValueAtTime(b.gain, now + b.t);
        g.gain.exponentialRampToValueAtTime(0.0008, now + b.t + b.dur);
        src.connect(bp);
        bp.connect(g);
        g.connect(this.sfxMasterGain);
        src.start(now + b.t);
      });
    }

    // Real recorded weighted wooden rubber stamp thump on thick cotton paper
    playStamp() {
      const rate = 0.94 + Math.random() * 0.09;
      this.playSample('stampThud', { volume: 0.84, rate });
      this.playSample('cardTap', { volume: 0.22, rate: 0.92, delay: 0.018 });
      this.vibrate(14);
    }

    // Organic pentatonic bamboo-chime + crisp card placement for Part II behavior decoding
    playDecodeNote(stepIndex = 0) {
      const rate = PENTATONIC_RATES[Math.abs(stepIndex) % PENTATONIC_RATES.length];
      this.playSample('cardTap', { volume: 0.24, rate: 0.98 });
      this.playSample('zenStep', { volume: 0.44, rate, delay: 0.035 });
    }

    // Calm museum zen chime on quiz mastery, certificate issuance & gull-feed redemption
    playChime() {
      this.playSample('zenComplete', { volume: 0.52, rate: 1.0 });
    }

    // Sparkling sunlit kalimba/harp rising arpeggio for Part IV quiz CORRECT answers (scales up with streak!)
    playQuizCorrect(streakIdx = 0) {
      if (!this.enabled) return;
      const ctx = this.ensureContext();
      this.playSample('woodTap', { volume: 0.16, rate: 1.18 });
      this.vibrate([10, 24, 12]);

      if (!ctx || !this.sfxMasterGain) {
        this.playSample('zenComplete', { volume: 0.56, rate: 1.05 });
        return;
      }

      // Gently climb key with consecutive correct answers (C5 -> D5 -> E5 -> F5 -> G5 major joy!)
      const rootSemitones = [0, 2, 4, 5, 7][Math.max(0, Math.min(4, streakIdx))];
      const pitchMul = Math.pow(2, rootSemitones / 12);
      const baseNotes = streakIdx >= 4
        ? [523.25, 659.25, 783.99, 1046.5] // Full-score sparkling 4-note chord fanfare!
        : [523.25, 659.25, 783.99];        // Crisp joyful rising major triad

      const t0 = ctx.currentTime + 0.01;
      baseNotes.forEach((hz, i) => {
        const freq = hz * pitchMul;
        const start = t0 + i * 0.068;
        const dur = i === baseNotes.length - 1 ? 0.82 : 0.46;

        // Warm acoustic kalimba/harp fundamental (triangle) + airy crystalline shimmer (2x sine)
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const g1 = ctx.createGain();
        const g2 = ctx.createGain();
        const lp = ctx.createBiquadFilter();

        osc1.type = 'triangle';
        osc1.frequency.setValueAtTime(freq, start);
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(freq * 2, start);

        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(freq * 5.2, start);
        lp.frequency.exponentialRampToValueAtTime(Math.max(900, freq * 2.1), start + dur);

        const peak = i === baseNotes.length - 1 ? 0.24 : 0.19;
        g1.gain.setValueAtTime(0.0001, start);
        g1.gain.linearRampToValueAtTime(peak, start + 0.012);
        g1.gain.exponentialRampToValueAtTime(0.0001, start + dur);

        g2.gain.setValueAtTime(0.0001, start);
        g2.gain.linearRampToValueAtTime(peak * 0.34, start + 0.01);
        g2.gain.exponentialRampToValueAtTime(0.0001, start + dur * 0.72);

        osc1.connect(g1);
        osc2.connect(g2);
        g1.connect(lp);
        g2.connect(lp);

        if (typeof ctx.createStereoPanner === 'function') {
          const pan = ctx.createStereoPanner();
          pan.pan.setValueAtTime(-0.22 + i * 0.18, start);
          lp.connect(pan);
          pan.connect(this.sfxMasterGain);
        } else {
          lp.connect(this.sfxMasterGain);
        }

        osc1.start(start);
        osc2.start(start);
        osc1.stop(start + dur + 0.04);
        osc2.stop(start + dur + 0.04);
      });

      if (streakIdx >= 4) {
        this.playSample('zenComplete', { volume: 0.34, rate: 1.08, delay: 0.16 });
      }
    }

    // Playful warm rosewood marimba 2-note descending "du-dong" for Part IV quiz WRONG answers
    playQuizWrong() {
      if (!this.enabled) return;
      const ctx = this.ensureContext();
      this.vibrate([16, 36, 20]);

      if (!ctx || !this.sfxMasterGain) {
        this.playSample('woodTap', { volume: 0.4, rate: 0.72 });
        return;
      }

      const t0 = ctx.currentTime + 0.01;
      const drops = [
        { start: t0,         fStart: 355, fEnd: 332, dur: 0.17, peak: 0.26 }, // Warm woody "du"
        { start: t0 + 0.115, fStart: 274, fEnd: 244, dur: 0.34, peak: 0.28 }  // Playful falling "dong~"
      ];

      drops.forEach((n) => {
        const body = ctx.createOscillator();
        const overtone = ctx.createOscillator();
        const gBody = ctx.createGain();
        const gOver = ctx.createGain();

        body.type = 'sine';
        body.frequency.setValueAtTime(n.fStart, n.start);
        body.frequency.exponentialRampToValueAtTime(n.fEnd, n.start + n.dur);

        // Authentic marimba wooden bar mallet harmonic (~3.92x fundamental, decays rapidly!)
        overtone.type = 'triangle';
        overtone.frequency.setValueAtTime(n.fStart * 3.92, n.start);

        gBody.gain.setValueAtTime(0.0001, n.start);
        gBody.gain.linearRampToValueAtTime(n.peak, n.start + 0.008);
        gBody.gain.exponentialRampToValueAtTime(0.0001, n.start + n.dur);

        gOver.gain.setValueAtTime(0.0001, n.start);
        gOver.gain.linearRampToValueAtTime(n.peak * 0.22, n.start + 0.004);
        gOver.gain.exponentialRampToValueAtTime(0.0001, n.start + 0.042);

        body.connect(gBody);
        overtone.connect(gOver);
        gBody.connect(this.sfxMasterGain);
        gOver.connect(this.sfxMasterGain);

        body.start(n.start);
        overtone.start(n.start);
        body.stop(n.start + n.dur + 0.04);
        overtone.stop(n.start + 0.06);
      });
    }

    // Real field-recorded seagull calls (CC0) sliced into 3 clean phrases with smooth fade & acoustic distance filter
    playGullCry(opts = {}) {
      if (!this.enabled) return;
      const nowMs = performance.now();
      const distance = opts.distance || 'near';
      const minGap = distance === 'far' ? 4000 : 1100;
      if (!opts.force && nowMs - this.lastGullAt < minGap) return;
      this.lastGullAt = nowMs;

      const idx =
        typeof opts.variant === 'number'
          ? Math.abs(opts.variant) % GULL_PHRASES.length
          : this.gullCycle++ % GULL_PHRASES.length;
      const phrase = GULL_PHRASES[idx];

      const volume =
        typeof opts.volume === 'number'
          ? opts.volume
          : distance === 'far'
            ? 0.58
            : distance === 'mid'
              ? 0.95
              : 1.24;
      const cutoffHz = distance === 'far' ? 4600 : distance === 'mid' ? 8400 : 12000;
      const rate = 0.96 + Math.random() * 0.08;

      const ctx = this.ensureContext();
      const buffer = this.audioBuffers.gullCalls;

      if (ctx && buffer && this.sfxMasterGain) {
        const now = ctx.currentTime + (opts.delay || 0);
        const safeOffset = Math.min(phrase.offset, Math.max(0, buffer.duration - 0.6));
        const safeDur = Math.min(phrase.dur, Math.max(0.5, buffer.duration - safeOffset));

        const src = ctx.createBufferSource();
        src.buffer = buffer;
        src.playbackRate.value = rate;

        // Warm acoustic air-distance lowpass filter
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(cutoffHz, now);
        filter.Q.value = 0.5;

        // Silky fade-in / fade-out envelope so phrases never click or cut abruptly
        const env = ctx.createGain();
        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(volume, now + 0.12);
        env.gain.setValueAtTime(volume, now + Math.max(0.2, safeDur / rate - 0.45));
        env.gain.exponentialRampToValueAtTime(0.0001, now + safeDur / rate);

        src.connect(filter);
        filter.connect(env);

        if (typeof ctx.createStereoPanner === 'function') {
          const pan = ctx.createStereoPanner();
          pan.pan.setValueAtTime(
            distance === 'far' ? (Math.random() - 0.5) * 0.9 : (Math.random() - 0.5) * 0.35,
            now
          );
          env.connect(pan);
          pan.connect(this.sfxMasterGain);
        } else {
          env.connect(this.sfxMasterGain);
        }

        src.start(now, safeOffset, safeDur);
        return;
      }

      // Instant HTML5 fallback if Web Audio buffer is still decoding on first click
      const base = this.htmlPool.gullCalls;
      if (!base) return;
      try {
        const clone = base.cloneNode(true);
        clone.volume = Math.max(0, Math.min(1, volume * 0.85));
        clone.playbackRate = rate;
        const startAt = () => {
          try {
            clone.currentTime = phrase.offset;
          } catch (_) {}
          clone.play().catch(() => {});
          setTimeout(() => {
            try {
              clone.pause();
            } catch (_) {}
          }, Math.round(phrase.dur * 1000));
        };
        if (clone.readyState >= 1) {
          startAt();
        } else {
          clone.addEventListener('loadedmetadata', startAt, { once: true });
          clone.load();
        }
      } catch (_) {}
    }
  }

  window.tactileSound = new TactileSound();
})();
