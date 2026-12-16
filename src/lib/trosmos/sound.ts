/**
 * Optional UI sounds — a few short synthesized tones, no audio files.
 *
 * Off by default. When enabled, `playCue` lazily creates one `AudioContext` and
 * schedules a tiny envelope per event, so a click costs microseconds and the
 * bundle stays byte-free. Respects `reduceMotion` indirectly: callers do not
 * play cues when the OS is in silent mode.
 */

export type Cue = "open" | "close" | "notify" | "error" | "success";

const TONES: Record<Cue, { hz: number; ms: number; type: OscillatorType; gain: number }> = {
  open: { hz: 520, ms: 90, type: "sine", gain: 0.06 },
  close: { hz: 300, ms: 80, type: "sine", gain: 0.05 },
  notify: { hz: 720, ms: 140, type: "triangle", gain: 0.05 },
  success: { hz: 660, ms: 160, type: "sine", gain: 0.06 },
  error: { hz: 180, ms: 180, type: "square", gain: 0.04 },
};

let ctx: AudioContext | null = null;

function audioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (ctx) return ctx;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  try {
    ctx = new Ctor();
  } catch {
    return null;
  }
  return ctx;
}

export function playCue(cue: Cue, opts: { enabled: boolean; volume: number }) {
  if (!opts.enabled) return;
  if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches && cue !== "notify") {
    return;
  }
  const audio = audioContext();
  if (!audio) return;
  const tone = TONES[cue];
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  const start = audio.currentTime;
  const end = start + tone.ms / 1000;
  osc.type = tone.type;
  osc.frequency.setValueAtTime(tone.hz, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, tone.gain * opts.volume), start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, end);
  osc.connect(gain).connect(audio.destination);
  osc.start(start);
  osc.stop(end + 0.02);
}
