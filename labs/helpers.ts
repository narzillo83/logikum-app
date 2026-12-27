// Общие утилиты и звук для Логикум и всех интерактивных лабораторий

// Форматирование числа с пробелами по разрядам (например, 12 500)
export function fmtNum(n: any): string {
  if (n === null || n === undefined || isNaN(n)) return '';
  const parts = String(n).split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return parts.join(',');
}

// Генератор случайного целого числа [min, max]
export const randInt = (min: number, max: number): number =>
  Math.floor(Math.random() * (max - min + 1)) + min;

// Простой синтезатор звуков без внешних файлов (Web Audio API)
class SoundFX {
  enabled: boolean;
  ctx: AudioContext | null;
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }
  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
  }
  playTone(freq: number, type: OscillatorType = 'sine', duration = 0.15, delay = 0, vol = 0.12) {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') this.ctx.resume();
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);
      gain.gain.setValueAtTime(vol, this.ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + delay + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(this.ctx.currentTime + delay);
      osc.stop(this.ctx.currentTime + delay + duration);
    } catch (e) {
      // Игнорируем блокировку автовоспроизведения
    }
  }
  click() { this.playTone(520, 'sine', 0.06, 0, 0.06); }
  success() {
    this.playTone(523.25, 'triangle', 0.14, 0, 0.14);
    this.playTone(659.25, 'triangle', 0.14, 0.09, 0.14);
    this.playTone(783.99, 'triangle', 0.24, 0.18, 0.16);
  }
  levelUp() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.playTone(f, 'triangle', 0.2, i * 0.1, 0.15);
    });
  }
  error() {
    // Мягкий спокойный тон вместо резкого sawtooth
    this.playTone(290, 'sine', 0.14, 0, 0.06);
    this.playTone(240, 'triangle', 0.2, 0.11, 0.05);
  }
}

export const sfx = new SoundFX();
