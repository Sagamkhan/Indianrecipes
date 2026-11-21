// Web Audio API Synthesizer for Kitchen Timer & Cooking Mode
// 100% Offline, Zero external audio file dependencies, Zero broken links

let audioCtx = null;
let alarmInterval = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/**
 * Play a subtle mechanical kitchen timer tick-tock
 * @param {boolean} isEven - alternate pitch for natural tick-tock cadence
 */
export function playKitchenTick(isEven = false) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    // Alternate frequencies for authentic mechanical tick-tock
    osc.frequency.setValueAtTime(isEven ? 1200 : 900, ctx.currentTime);

    // Fast decay click
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.03);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.035);
  } catch (e) {
    // Audio context may be restricted by autoplay policy until user gesture
  }
}

/**
 * Play gentle countdown beep during the final 10 seconds (00:10 to 00:01)
 */
export function playFinalCountdownBeep(secondsRemaining = 5) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    // Slightly higher pitch on the final 3 seconds
    const freq = secondsRemaining <= 3 ? 1046.5 : 880; // C6 or A5
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.09);
  } catch (e) {}
}

/**
 * Play pleasant repeating kitchen bell / chime melody when timer hits 00:00
 */
export function startTimerCompleteAlarm() {
  stopTimerCompleteAlarm();
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const playChimeSequence = () => {
      const now = ctx.currentTime;
      // Arpeggio notes: E5 (659.25Hz), G#5 (830.6Hz), B5 (987.77Hz), E6 (1318.5Hz)
      const notes = [659.25, 830.61, 987.77, 1318.51];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.12);

        gain.gain.setValueAtTime(0.2, now + i * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.12 + 0.45);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + i * 0.12);
        osc.stop(now + i * 0.12 + 0.5);
      });
    };

    playChimeSequence();
    alarmInterval = setInterval(playChimeSequence, 1600);
  } catch (e) {}
}

/**
 * Stop repeating kitchen alarm
 */
export function stopTimerCompleteAlarm() {
  if (alarmInterval) {
    clearInterval(alarmInterval);
    alarmInterval = null;
  }
}

/**
 * Pleasant celebratory chime when a step is completed or recipe finished
 */
export function playStepCompleteChime() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6 (Major chord flourish)
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);

      gain.gain.setValueAtTime(0.18, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.4);
    });
  } catch (e) {}
}

/**
 * Soft UI feedback pop when checking off an ingredient
 */
export function playCheckPopSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.05);

    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.06);
  } catch (e) {}
}
