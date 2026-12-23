/* ==========================================================================
   MTA ERP — Soft Minimal Tap Sound Engine (Web Audio API)
   Gentle, warm, low-volume acoustic tap for crisp UI feedback.
   Zero external audio files, zero harsh mechanical clicks.
   ========================================================================== */
(function (global) {
  "use strict";

  var STORAGE_MUTE = "mta_sound_muted";
  var ctx = null;
  var lastPlayTs = 0;

  var state = {
    muted: localStorage.getItem(STORAGE_MUTE) === "true"
  };

  function ensureContext() {
    var AudioCtx = global.AudioContext || global.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) ctx = new AudioCtx();
    if (ctx.state === "suspended") {
      ctx.resume().catch(function () {});
    }
    return ctx;
  }

  function playSoftTap(kind) {
    if (state.muted) return;
    var nowMs = performance.now();
    if (nowMs - lastPlayTs < 24) return;
    lastPlayTs = nowMs;

    var audio = ensureContext();
    if (!audio) return;

    var t = audio.currentTime;
    var jitter = 0.97 + Math.random() * 0.06;
    var isToggle = kind === "toggle";

    // Soft warm water-drop / felt key tap (pure sine with gentle decay)
    var osc = audio.createOscillator();
    var gain = audio.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime((isToggle ? 420 : 320) * jitter, t);
    osc.frequency.exponentialRampToValueAtTime(isToggle ? 220 : 155, t + 0.036);

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(isToggle ? 0.055 : 0.045, t + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.042);

    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(t);
    osc.stop(t + 0.045);
  }

  function playChime(type) {
    if (state.muted) return;
    var audio = ensureContext();
    if (!audio) return;
    var t = audio.currentTime;
    var freqs = type === "error" ? [290, 210] : [523.25, 659.25];
    freqs.forEach(function (freq, idx) {
      var osc = audio.createOscillator();
      var g = audio.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t + idx * 0.06);
      g.gain.setValueAtTime(0.001, t + idx * 0.06);
      g.gain.linearRampToValueAtTime(0.05, t + idx * 0.06 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0008, t + idx * 0.06 + 0.14);
      osc.connect(g);
      g.connect(audio.destination);
      osc.start(t + idx * 0.06);
      osc.stop(t + idx * 0.06 + 0.15);
    });
  }

  global.MTASound = {
    isMuted: function () { return state.muted; },
    setMuted: function (val) {
      state.muted = Boolean(val);
      localStorage.setItem(STORAGE_MUTE, String(state.muted));
      if (!state.muted) playSoftTap("toggle");
      return state.muted;
    },
    toggleMute: function () { return this.setMuted(!state.muted); },
    click: function () { playSoftTap("click"); },
    toggle: function () { playSoftTap("toggle"); },
    success: function () { playChime("success"); },
    error: function () { playChime("error"); }
  };
})(window);
