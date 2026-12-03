// Lazy proxy for audioKitchen so timer/bell sound engine only loads when user interacts with timer or audio chimes.
let audioPromise = null;

function getAudio() {
  if (!audioPromise) {
    audioPromise = import('./audioKitchen');
  }
  return audioPromise;
}

export function playKitchenTick(isEven = false) {
  getAudio().then((m) => m.playKitchenTick?.(isEven)).catch(() => {});
}

export function playFinalCountdownBeep(secondsRemaining = 5) {
  getAudio().then((m) => m.playFinalCountdownBeep?.(secondsRemaining)).catch(() => {});
}

export function startTimerCompleteAlarm() {
  getAudio().then((m) => m.startTimerCompleteAlarm?.()).catch(() => {});
}

export function stopTimerCompleteAlarm() {
  // Only load audio module on stop if it was already started
  if (audioPromise) {
    audioPromise.then((m) => m.stopTimerCompleteAlarm?.()).catch(() => {});
  }
}

export function playStepCompleteChime() {
  getAudio().then((m) => m.playStepCompleteChime?.()).catch(() => {});
}

export function playCheckPopSound() {
  getAudio().then((m) => m.playCheckPopSound?.()).catch(() => {});
}
