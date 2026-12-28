(function (root) {
  "use strict";

  var ctx = null;
  var master = null;
  var musicGain = null;
  var sfxGain = null;
  var rainGain = null;
  var muted = false;
  var current = "";
  var timer = null;
  var rainTimer = null;
  var step = 0;

  var THEMES = {
    title: { tempo: 420, notes: [392, 494, 587, 494, 440, 523, 659, 523], bass: [196, 220] },
    daily: { tempo: 460, notes: [349, 440, 523, 440, 392, 494, 587, 494], bass: [174, 196] },
    rain: { tempo: 540, notes: [330, 392, 440, 392, 349, 415, 494, 415], bass: [165, 175] },
    market: { tempo: 400, notes: [440, 554, 659, 554, 494, 587, 698, 587], bass: [220, 247] },
    dusk: { tempo: 500, notes: [392, 466, 587, 698, 587, 466, 440, 392], bass: [196, 220] },
    train: { tempo: 380, notes: [330, 392, 440, 392, 349, 415, 392, 330], bass: [165, 147] },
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
    rainGain = ctx.createGain();
    musicGain.gain.value = 0.07;
    sfxGain.gain.value = 0.12;
    rainGain.gain.value = 0.0;
    master.gain.value = muted ? 0 : 1;
    musicGain.connect(master);
    sfxGain.connect(master);
    rainGain.connect(master);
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

  function noiseBurst(time, dur, vol, dest) {
    if (!ctx) return;
    var buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
    var data = buffer.getChannelData(0);
    for (var i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
    var src = ctx.createBufferSource();
    var filter = ctx.createBiquadFilter();
    var g = ctx.createGain();
    src.buffer = buffer;
    filter.type = "highpass";
    filter.frequency.value = 1200;
    g.gain.setValueAtTime(vol, time);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(dest || rainGain);
    src.start(time);
    src.stop(time + dur + 0.02);
  }

  function tick() {
    if (!ctx || !current || muted) return;
    var theme = THEMES[current] || THEMES.daily;
    var now = ctx.currentTime;
    var note = theme.notes[step % theme.notes.length];
    var bass = theme.bass[Math.floor(step / 4) % theme.bass.length];
    tone(note, now, 0.38, "triangle", musicGain, 0.9);
    if (step % 2 === 0) tone(bass, now, 0.5, "sine", musicGain, 0.55);
    if (current === "train" && step % 2 === 0) tone(68, now, 0.26, "sine", musicGain, 0.35);
    step += 1;
  }

  function rainTick() {
    if (!ctx || muted || current !== "rain") return;
    noiseBurst(ctx.currentTime, 0.18, 0.045);
  }

  function setRain(on) {
    if (!ctx) return;
    rainGain.gain.setTargetAtTime(on ? 1 : 0, ctx.currentTime, 0.08);
    if (rainTimer) {
      clearInterval(rainTimer);
      rainTimer = null;
    }
    if (on) {
      rainTick();
      rainTimer = setInterval(rainTick, 180);
    }
  }

  function playMusic(name) {
    resume();
    if (!ctx) return;
    if (current === name && timer) {
      setRain(name === "rain");
      return;
    }
    current = name || "daily";
    step = 0;
    if (timer) clearInterval(timer);
    tick();
    var theme = THEMES[current] || THEMES.daily;
    timer = setInterval(tick, theme.tempo);
    setRain(current === "rain");
  }

  function stopMusic() {
    current = "";
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
    setRain(false);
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

  function shutter() {
    resume();
    if (!ctx || muted) return;
    tone(1400, ctx.currentTime, 0.04, "square", sfxGain, 0.18);
    tone(420, ctx.currentTime + 0.05, 0.08, "triangle", sfxGain, 0.22);
  }

  function page() {
    resume();
    if (!ctx || muted) return;
    noiseBurst(ctx.currentTime, 0.08, 0.08, sfxGain);
    tone(520, ctx.currentTime, 0.06, "triangle", sfxGain, 0.12);
  }

  function bell() {
    resume();
    if (!ctx || muted) return;
    tone(988, ctx.currentTime, 0.18, "sine", sfxGain, 0.22);
    tone(1318, ctx.currentTime + 0.08, 0.22, "triangle", sfxGain, 0.16);
  }

  function train() {
    resume();
    if (!ctx || muted) return;
    tone(196, ctx.currentTime, 0.28, "sine", sfxGain, 0.2);
    tone(247, ctx.currentTime + 0.12, 0.32, "triangle", sfxGain, 0.16);
    noiseBurst(ctx.currentTime + 0.04, 0.22, 0.05, sfxGain);
  }

  function wind() {
    resume();
    if (!ctx || muted) return;
    noiseBurst(ctx.currentTime, 0.28, 0.06, sfxGain);
    tone(310, ctx.currentTime, 0.22, "sine", sfxGain, 0.08);
  }

  function gull() {
    resume();
    if (!ctx || muted) return;
    tone(980, ctx.currentTime, 0.12, "sine", sfxGain, 0.1);
    tone(740, ctx.currentTime + 0.1, 0.16, "triangle", sfxGain, 0.08);
  }

  function fan() {
    resume();
    if (!ctx || muted) return;
    noiseBurst(ctx.currentTime, 0.07, 0.05, sfxGain);
    tone(620, ctx.currentTime, 0.05, "triangle", sfxGain, 0.08);
    tone(480, ctx.currentTime + 0.05, 0.06, "sine", sfxGain, 0.06);
  }

  function stamp() {
    resume();
    if (!ctx || muted) return;
    tone(220, ctx.currentTime, 0.05, "triangle", sfxGain, 0.16);
    noiseBurst(ctx.currentTime, 0.05, 0.06, sfxGain);
    tone(540, ctx.currentTime + 0.04, 0.07, "sine", sfxGain, 0.08);
  }

  function sip() {
    resume();
    if (!ctx || muted) return;
    tone(740, ctx.currentTime, 0.06, "sine", sfxGain, 0.1);
    tone(520, ctx.currentTime + 0.05, 0.08, "triangle", sfxGain, 0.08);
  }

  function drip() {
    resume();
    if (!ctx || muted) return;
    tone(980, ctx.currentTime, 0.05, "sine", sfxGain, 0.1);
    tone(620, ctx.currentTime + 0.07, 0.09, "triangle", sfxGain, 0.07);
  }

  function pin() {
    resume();
    if (!ctx || muted) return;
    noiseBurst(ctx.currentTime, 0.08, 0.04, sfxGain);
    tone(880, ctx.currentTime, 0.06, "triangle", sfxGain, 0.08);
    tone(660, ctx.currentTime + 0.06, 0.08, "sine", sfxGain, 0.07);
    tone(990, ctx.currentTime + 0.12, 0.07, "triangle", sfxGain, 0.06);
  }

  function hat() {
    resume();
    if (!ctx || muted) return;
    noiseBurst(ctx.currentTime, 0.06, 0.04, sfxGain);
    tone(420, ctx.currentTime, 0.07, "triangle", sfxGain, 0.1);
    tone(560, ctx.currentTime + 0.05, 0.08, "sine", sfxGain, 0.07);
  }

  function cloth() {
    resume();
    if (!ctx || muted) return;
    noiseBurst(ctx.currentTime, 0.08, 0.035, sfxGain);
    tone(360, ctx.currentTime, 0.07, "triangle", sfxGain, 0.08);
    tone(480, ctx.currentTime + 0.05, 0.08, "sine", sfxGain, 0.06);
  }

  function chime() {
    resume();
    if (!ctx || muted) return;
    tone(1174, ctx.currentTime, 0.16, "sine", sfxGain, 0.16);
    tone(1568, ctx.currentTime + 0.07, 0.2, "triangle", sfxGain, 0.12);
    tone(1318, ctx.currentTime + 0.16, 0.22, "sine", sfxGain, 0.1);
  }

  function bag() {
    resume();
    if (!ctx || muted) return;
    noiseBurst(ctx.currentTime, 0.09, 0.04, sfxGain);
    tone(280, ctx.currentTime, 0.08, "triangle", sfxGain, 0.1);
    tone(360, ctx.currentTime + 0.06, 0.09, "sine", sfxGain, 0.07);
  }

  function mark() {
    resume();
    if (!ctx || muted) return;
    noiseBurst(ctx.currentTime, 0.06, 0.03, sfxGain);
    tone(640, ctx.currentTime, 0.07, "triangle", sfxGain, 0.09);
    tone(820, ctx.currentTime + 0.05, 0.08, "sine", sfxGain, 0.07);
  }

  function pebble() {
    resume();
    if (!ctx || muted) return;
    noiseBurst(ctx.currentTime, 0.05, 0.035, sfxGain);
    tone(240, ctx.currentTime, 0.06, "triangle", sfxGain, 0.1);
    tone(180, ctx.currentTime + 0.05, 0.08, "sine", sfxGain, 0.08);
  }

  function boat() {
    resume();
    if (!ctx || muted) return;
    noiseBurst(ctx.currentTime, 0.07, 0.03, sfxGain);
    tone(520, ctx.currentTime, 0.07, "sine", sfxGain, 0.09);
    tone(390, ctx.currentTime + 0.06, 0.09, "triangle", sfxGain, 0.07);
  }

  function squid() {
    resume();
    if (!ctx || muted) return;
    noiseBurst(ctx.currentTime, 0.11, 0.045, sfxGain);
    tone(210, ctx.currentTime, 0.08, "triangle", sfxGain, 0.09);
    tone(280, ctx.currentTime + 0.07, 0.1, "sine", sfxGain, 0.07);
  }

  function lantern() {
    resume();
    if (!ctx || muted) return;
    tone(392, ctx.currentTime, 0.12, "sine", sfxGain, 0.08);
    tone(523, ctx.currentTime + 0.08, 0.16, "triangle", sfxGain, 0.07);
    tone(659, ctx.currentTime + 0.16, 0.18, "sine", sfxGain, 0.05);
  }

  function playSfx(name) {
    if (name === "shutter") shutter();
    else if (name === "page") page();
    else if (name === "confirm") confirm();
    else if (name === "bell") bell();
    else if (name === "train") train();
    else if (name === "wind") wind();
    else if (name === "gull") gull();
    else if (name === "fan") fan();
    else if (name === "stamp") stamp();
    else if (name === "sip") sip();
    else if (name === "drip") drip();
    else if (name === "pin") pin();
    else if (name === "hat") hat();
    else if (name === "cloth") cloth();
    else if (name === "chime") chime();
    else if (name === "bag") bag();
    else if (name === "mark") mark();
    else if (name === "pebble") pebble();
    else if (name === "boat") boat();
    else if (name === "squid") squid();
    else if (name === "lantern") lantern();
    else click();
  }

  function setMuted(value) {
    muted = !!value;
    if (master) master.gain.value = muted ? 0 : 1;
    if (!muted) resume();
    if (muted) setRain(false);
    else if (current === "rain") setRain(true);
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
    shutter: shutter,
    page: page,
    bell: bell,
    train: train,
    wind: wind,
    gull: gull,
    fan: fan,
    stamp: stamp,
    sip: sip,
    drip: drip,
    pin: pin,
    hat: hat,
    cloth: cloth,
    chime: chime,
    bag: bag,
    mark: mark,
    pebble: pebble,
    boat: boat,
    squid: squid,
    lantern: lantern,
    playSfx: playSfx,
    setMuted: setMuted,
    isMuted: isMuted
  };
})(typeof window !== "undefined" ? window : global);
