(function (root) {
  "use strict";

  var ctx = null;
  var master = null;
  var musicGain = null;
  var sfxGain = null;
  var muted = false;
  var current = "";
  var timer = null;
  var step = 0;

  var THEMES = {
    title: { tempo: 420, notes: [392, 494, 587, 494, 440, 523, 659, 523], bass: [196, 220] },
    daily: { tempo: 460, notes: [349, 440, 523, 440, 392, 494, 587, 494], bass: [174, 196] },
    rain: { tempo: 540, notes: [330, 392, 440, 392, 349, 415, 494, 415], bass: [165, 175] },
    dusk: { tempo: 500, notes: [392, 466, 587, 698, 587, 466, 440, 392], bass: [196, 220] },
    ending: { tempo: 480, notes: [440, 554, 659, 554, 494, 587, 740, 587], bass: [220, 247] }
  };

  function ensure() {
    if (ctx) return;
    var AC = root.AudioContext || root.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    musicGain = ctx.createGain();
    sfxGain = ctx.createGain();
    musicGain.gain.value = 0.07;
    sfxGain.gain.value = 0.12;
    master.gain.value = muted ? 0 : 1;
    musicGain.connect(master);
    sfxGain.connect(master);
    master.connect(ctx.destination);
  }

  function resume() {
    ensure();
    if (ctx && ctx.state === "suspended") ctx.resume();
  }

  function tone(freq, time, dur, type, gainNode, vol) {
    if (!ctx || !freq) return;
    var osc = ctx.createOscillator();
    var g = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(vol || 0.8, time + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    osc.connect(g);
    g.connect(gainNode);
    osc.start(time);
    osc.stop(time + dur + 0.02);
  }

  function tick() {
    if (!ctx || !current || muted) return;
    var theme = THEMES[current] || THEMES.daily;
    var now = ctx.currentTime;
    var note = theme.notes[step % theme.notes.length];
    var bass = theme.bass[Math.floor(step / 4) % theme.bass.length];
    tone(note, now, 0.38, "triangle", musicGain, 0.9);
    if (step % 2 === 0) tone(bass, now, 0.5, "sine", musicGain, 0.55);
    step += 1;
  }

  function playMusic(name) {
    resume();
    if (!ctx) return;
    if (current === name && timer) return;
    current = name || "daily";
    step = 0;
    if (timer) clearInterval(timer);
    tick();
    var theme = THEMES[current] || THEMES.daily;
    timer = setInterval(tick, theme.tempo);
  }

  function stopMusic() {
    current = "";
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function click() {
    resume();
    if (!ctx || muted) return;
    tone(880, ctx.currentTime, 0.08, "square", sfxGain, 0.25);
  }

  function confirm() {
    resume();
    if (!ctx || muted) return;
    tone(660, ctx.currentTime, 0.1, "triangle", sfxGain, 0.35);
    tone(990, ctx.currentTime + 0.08, 0.12, "triangle", sfxGain, 0.3);
  }

  function setMuted(value) {
    muted = !!value;
    if (master) master.gain.value = muted ? 0 : 1;
    if (!muted) resume();
  }

  function isMuted() {
    return muted;
  }

  root.MOMO_AUDIO = {
    resume: resume,
    playMusic: playMusic,
    stopMusic: stopMusic,
    click: click,
    confirm: confirm,
    setMuted: setMuted,
    isMuted: isMuted
  };
})(typeof window !== "undefined" ? window : global);
