// Tổng hợp âm thanh phòng thí nghiệm bằng Web Audio API (không cần file mp3 ngoài)

export class LabAudio {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.pourGain = null;
    this.pourFilter = null;
    this.boilGain = null;
    this.isPouring = false;
    this.isBoiling = false;
  }

  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this._setupLoops();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setEnabled(val) {
    this.enabled = Boolean(val);
    if (!this.enabled) {
      this.setPouring(false);
      this.setBoiling(false);
    }
  }

  _createNoiseBuffer(seconds = 2) {
    const sampleRate = this.ctx.sampleRate;
    const len = sampleRate * seconds;
    const buffer = this.ctx.createBuffer(1, len, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  _setupLoops() {
    const noiseBuf = this._createNoiseBuffer(2.5);

    // Pour loop (filtered rushing liquid)
    const pourSrc = this.ctx.createBufferSource();
    pourSrc.buffer = noiseBuf;
    pourSrc.loop = true;
    this.pourFilter = this.ctx.createBiquadFilter();
    this.pourFilter.type = 'bandpass';
    this.pourFilter.frequency.value = 920;
    this.pourFilter.Q.value = 1.6;
    this.pourGain = this.ctx.createGain();
    this.pourGain.gain.value = 0;
    pourSrc.connect(this.pourFilter).connect(this.pourGain).connect(this.ctx.destination);
    pourSrc.start();

    // Boil loop (low rumble + subtle fizz)
    const boilSrc = this.ctx.createBufferSource();
    boilSrc.buffer = noiseBuf;
    boilSrc.loop = true;
    const boilFilter = this.ctx.createBiquadFilter();
    boilFilter.type = 'bandpass';
    boilFilter.frequency.value = 420;
    boilFilter.Q.value = 0.9;
    this.boilGain = this.ctx.createGain();
    this.boilGain.gain.value = 0;
    boilSrc.connect(boilFilter).connect(this.boilGain).connect(this.ctx.destination);
    boilSrc.start();
  }

  setPouring(active, pitchFactor = 1) {
    if (!this.ctx || !this.pourGain) return;
    const target = active && this.enabled ? 0.085 : 0;
    if (this.pourFilter && active) {
      this.pourFilter.frequency.setTargetAtTime(750 + pitchFactor * 520, this.ctx.currentTime, 0.08);
    }
    this.pourGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.06);
    this.isPouring = active;
  }

  setBoiling(active) {
    if (!this.ctx || !this.boilGain) return;
    const target = active && this.enabled ? 0.045 : 0;
    this.boilGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.14);
    this.isBoiling = active;
  }

  playClink(high = false) {
    if (!this.enabled) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    const base = high ? 1680 : 1240;
    osc.frequency.setValueAtTime(base, t);
    osc.frequency.exponentialRampToValueAtTime(base * 0.88, t + 0.09);
    gain.gain.setValueAtTime(0.06, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    osc.connect(gain).connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.13);
  }

  playFlameToggle(on) {
    if (!this.enabled) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(on ? 190 : 320, t);
    osc.frequency.exponentialRampToValueAtTime(on ? 420 : 140, t + 0.18);
    gain.gain.setValueAtTime(0.06, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    osc.connect(gain).connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.23);
  }

  playSuccessChime() {
    if (!this.enabled) return;
    this.unlock();
    if (!this.ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const t = this.ctx.currentTime + i * 0.075;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.06, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
      osc.connect(gain).connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.46);
    });
  }

  playBubblePop() {
    if (!this.enabled || !this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    const f = 380 + Math.random() * 260;
    osc.frequency.setValueAtTime(f, t);
    osc.frequency.exponentialRampToValueAtTime(f * 1.9, t + 0.045);
    gain.gain.setValueAtTime(0.022, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
    osc.connect(gain).connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.06);
  }
}
