// Menu sounds for keyboard use and phone taps, made in the browser with the Web Audio API (no sound files).
// Original sounds in the spirit of a game menu:
//   move   – a soft tick (↑ / ↓)
//   open   – a quick three-note sparkle with a faint echo (Enter on an option)
//   back   – a two-note chime going down (Esc / Backspace / Enter on "Back")
//   locked – two flat, low notes, for a section that can't be opened yet (unused for now)
//
// Only called from key presses and taps, which count as user gestures, so browsers allow the audio.
// They play through the system audio, so the device's volume scales them.

export type MenuSound = "move" | "open" | "back" | "locked";

let ctx: AudioContext | null = null;

function audio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  ctx ??= new Ctor();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

// Where a note goes: straight out, or out plus a short fading echo (the "shimmer").
function output(ac: AudioContext, echo: boolean): AudioNode {
  const bus = ac.createGain();
  bus.connect(ac.destination);
  if (echo) {
    const delay = ac.createDelay();
    delay.delayTime.value = 0.09;
    const feedback = ac.createGain();
    feedback.gain.value = 0.28;
    const wet = ac.createGain();
    wet.gain.value = 0.35;
    bus.connect(delay);
    delay.connect(feedback).connect(delay);
    delay.connect(wet).connect(ac.destination);
  }
  return bus;
}

type Note = {
  freq: number;
  at?: number; // seconds after now
  length: number; // seconds until it has faded out
  volume: number;
  partials?: ReadonlyArray<readonly [multiple: number, level: number]>; // overtones that shape the tone
  echo?: boolean;
};

// One short bell-like note: sines at the given overtones, quick attack, fast fade.
function note(ac: AudioContext, { freq, at = 0, length, volume, partials = [[1, 1], [2, 0.25]], echo = false }: Note) {
  const start = ac.currentTime + at;
  const out = ac.createGain();
  out.gain.setValueAtTime(0, start);
  out.gain.linearRampToValueAtTime(volume, start + 0.004);
  out.gain.exponentialRampToValueAtTime(0.0001, start + length);
  out.connect(output(ac, echo));

  for (const [multiple, level] of partials) {
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq * multiple, start);
    g.gain.value = level;
    osc.connect(g).connect(out);
    osc.start(start);
    osc.stop(start + length + 0.05);
  }
}

export function playMenuSound(kind: MenuSound) {
  const ac = audio();
  if (!ac) return;
  switch (kind) {
    case "move":
      note(ac, { freq: 1568, length: 0.07, volume: 0.05 }); // G6
      break;
    case "open":
      // C6, E6, G6 in quick succession, glassy, with echo
      [1047, 1319, 1568].forEach((freq, i) =>
        note(ac, { freq, at: i * 0.045, length: 0.16, volume: 0.05, partials: [[1, 1], [3, 0.15]], echo: true }),
      );
      break;
    case "back":
      note(ac, { freq: 784, length: 0.1, volume: 0.06 }); // G5 then C5, falling
      note(ac, { freq: 523, at: 0.06, length: 0.16, volume: 0.06 });
      break;
    case "locked":
      note(ac, { freq: 415, length: 0.08, volume: 0.06, partials: [[1, 1], [2, 0.2]] }); // G#4 twice
      note(ac, { freq: 415, at: 0.1, length: 0.1, volume: 0.06, partials: [[1, 1], [2, 0.2]] });
      break;
  }
}
