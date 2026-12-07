/* =========================================================
   İlkAn — Web Audio API CPR Metronomu & Geri Bildirim Sesleri
   ========================================================= */
(function (global) {
  'use strict';

  var audioCtx = null;
  var metronomeTimer = null;
  var isMuted = false;

  function ensureContext() {
    if (!audioCtx) {
      var Ctx = global.AudioContext || global.webkitAudioContext;
      if (Ctx) {
        audioCtx = new Ctx();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function playClick(freq, duration, gainVal) {
    if (isMuted) return;
    var ctx = ensureContext();
    if (!ctx) return;

    var now = ctx.currentTime;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration);
  }

  function startCprMetronome(onBeatCallback, bpm) {
    stopCprMetronome();
    ensureContext();

    var targetBpm = bpm || 110;
    var intervalMs = Math.round(60000 / targetBpm);
    var beatCount = 0;

    function tick() {
      beatCount += 1;
      var accent = beatCount === 1 || beatCount % 10 === 0;
      playClick(accent ? 980 : 720, 0.065, accent ? 0.28 : 0.18);
      if (typeof onBeatCallback === 'function') {
        onBeatCallback(beatCount);
      }
    }

    tick();
    metronomeTimer = global.setInterval(tick, intervalMs);
  }

  function stopCprMetronome() {
    if (metronomeTimer) {
      global.clearInterval(metronomeTimer);
      metronomeTimer = null;
    }
  }

  function playBreathCue() {
    playClick(520, 0.22, 0.16);
  }

  function playFeedbackTone(type) {
    if (type === 'correct') {
      playClick(660, 0.09, 0.15);
      global.setTimeout(function () {
        playClick(880, 0.14, 0.16);
      }, 90);
    } else if (type === 'wrong') {
      playClick(260, 0.2, 0.18);
    } else if (type === 'step') {
      playClick(580, 0.07, 0.1);
    }
  }

  function setMuted(val) {
    isMuted = !!val;
  }

  global.IlkAnAudio = {
    startCprMetronome: startCprMetronome,
    stopCprMetronome: stopCprMetronome,
    playBreathCue: playBreathCue,
    playFeedbackTone: playFeedbackTone,
    setMuted: setMuted
  };
})(window);
