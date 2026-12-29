// Web Audio sound engine shared by the Lucky Slots bundle.
// Every sound is generated in the browser; there are no external audio files.
let audioCtx = null;
let masterGain = null;
let soundEnabled = true;

try {
  if (localStorage.getItem("luckySlotsSoundOn") === "0") soundEnabled = false;
} catch (err) {}

function getAudioContext(){
  if (audioCtx) return audioCtx;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  try {
    audioCtx = new Ctx();
  } catch (err) {
    audioCtx = null;
  }
  return audioCtx;
}

function getOutput(ctx){
  if (!masterGain){
    masterGain = ctx.createGain();
    masterGain.gain.value = soundEnabled ? 1 : 0;
    masterGain.connect(ctx.destination);
  }
  return masterGain;
}

function unlockAudio(){
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    if (ctx.state !== "running" && typeof ctx.resume === "function"){
      const pending = ctx.resume();
      if (pending && typeof pending.catch === "function") pending.catch(() => {});
    }
  } catch (err) {}
}

function playSound(schedule){
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    if (ctx.state === "running"){
      schedule(ctx, ctx.currentTime + 0.01);
      return;
    }
    if (typeof ctx.resume === "function"){
      const pending = ctx.resume();
      if (pending && typeof pending.then === "function"){
        pending.then(() => {
          if (ctx.state === "running") schedule(ctx, ctx.currentTime + 0.01);
        }).catch(() => {});
      }
    }
  } catch (err) {}
}

function tone(ctx, when, {freq, endFreq = null, dur, type = "sine", vol = 0.07, attack = 0.008}){
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const end = when + Math.max(dur, 0.03);
  osc.type = type;
  osc.frequency.setValueAtTime(Math.max(freq, 20), when);
  if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(endFreq, 20), end);
  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(Math.max(vol, 0.0002), when + Math.min(attack, dur * 0.5));
  gain.gain.exponentialRampToValueAtTime(0.0001, end);
  osc.connect(gain).connect(getOutput(ctx));
  osc.start(when);
  osc.stop(end + 0.03);
}

function noiseBurst(ctx, when, {dur = 0.12, vol = 0.05, type = "bandpass", freq = 1200, endFreq = null, q = 0.8}){
  const frames = Math.max(1, Math.floor(ctx.sampleRate * dur));
  const buffer = ctx.createBuffer(1, frames, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < frames; i++) data[i] = Math.random() * 2 - 1;

  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  const end = when + Math.max(dur, 0.03);

  source.buffer = buffer;
  filter.type = type;
  filter.Q.value = q;
  filter.frequency.setValueAtTime(Math.max(freq, 20), when);
  if (endFreq) filter.frequency.exponentialRampToValueAtTime(Math.max(endFreq, 20), end);

  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(Math.max(vol, 0.0002), when + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, end);

  source.connect(filter).connect(gain).connect(getOutput(ctx));
  source.start(when);
  source.stop(end + 0.02);
}

const sound = {
  unlock(){
    unlockAudio();
  },

  setEnabled(on){
    soundEnabled = !!on;
    try {
      localStorage.setItem("luckySlotsSoundOn", soundEnabled ? "1" : "0");
    } catch (err) {}
    const ctx = audioCtx;
    if (ctx && masterGain){
      try {
        masterGain.gain.cancelScheduledValues(ctx.currentTime);
        masterGain.gain.setValueAtTime(soundEnabled ? 1 : 0, ctx.currentTime);
      } catch (err) {}
    }
  },

  isEnabled(){
    return soundEnabled;
  },

  click(){
    playSound((ctx, t) => {
      tone(ctx, t, {freq: 430, endFreq: 260, dur: 0.055, type: "triangle", vol: 0.05, attack: 0.002});
    });
  },

  spinStart(){
    playSound((ctx, t) => {
      noiseBurst(ctx, t, {dur: 0.38, vol: 0.085, type: "bandpass", freq: 280, endFreq: 1900, q: 0.7});
      tone(ctx, t, {freq: 105, endFreq: 220, dur: 0.4, type: "sawtooth", vol: 0.022, attack: 0.03});
      tone(ctx, t + 0.02, {freq: 420, endFreq: 660, dur: 0.18, type: "triangle", vol: 0.032, attack: 0.02});
    });
  },

  reelStop(index){
    playSound((ctx, t) => {
      const base = [190, 160, 130][index] || 150;
      tone(ctx, t, {freq: base, endFreq: base * 0.5, dur: 0.14, type: "sine", vol: 0.115, attack: 0.003});
      noiseBurst(ctx, t, {dur: 0.045, vol: 0.05, type: "lowpass", freq: 1700, q: 0.6});
    });
  },

  win(){
    playSound((ctx, t) => {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const at = t + i * 0.085;
        tone(ctx, at, {freq, dur: 0.28, type: "triangle", vol: 0.07, attack: 0.008});
        tone(ctx, at, {freq: freq * 2, dur: 0.2, type: "sine", vol: 0.022, attack: 0.006});
      });
    });
  },

  jackpot(){
    playSound((ctx, t) => {
      tone(ctx, t, {freq: 130.81, dur: 1.1, type: "triangle", vol: 0.055, attack: 0.02});
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98, 2093];
      notes.forEach((freq, i) => {
        const at = t + i * 0.095;
        tone(ctx, at, {freq, dur: i === notes.length - 1 ? 0.7 : 0.3, type: "triangle", vol: 0.07, attack: 0.006});
        tone(ctx, at, {freq: freq * 0.5, dur: 0.22, type: "sine", vol: 0.028, attack: 0.006});
      });
      for (let i = 0; i < 8; i++){
        tone(ctx, t + 0.72 + i * 0.055, {freq: 1400 + ((i * 397) % 1600), dur: 0.18, type: "sine", vol: 0.016, attack: 0.004});
      }
      noiseBurst(ctx, t + 0.66, {dur: 0.55, vol: 0.026, type: "highpass", freq: 5000, q: 0.5});
    });
  },

  outOfCredits(){
    playSound((ctx, t) => {
      [329.63, 293.66, 246.94, 196].forEach((freq, i) => {
        const at = t + i * 0.15;
        tone(ctx, at, {freq, dur: i === 3 ? 0.5 : 0.25, type: "triangle", vol: 0.07, attack: 0.01});
      });
    });
  }
};
