(function () {
  "use strict";

  var STORY = window.MOMO_STORY;
  var ART = window.MOMO_ART;
  var AUDIO = window.MOMO_AUDIO;

  var SAVE_KEY = "momo-sunday-saves-v1";
  var GALLERY_KEY = "momo-sunday-endings-v1";
  var SETTINGS_KEY = "momo-sunday-settings-v1";

  var els = {};
  var state = null;
  var typing = false;
  var typeTimer = null;
  var autoTimer = null;
  var fullText = "";
  var charIndex = 0;
  var waitingChoice = false;
  var overlay = "";

  function $(id) {
    return document.getElementById(id);
  }

  function loadSettings() {
    try {
      return JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}") || {};
    } catch (err) {
      return {};
    }
  }

  function saveSettings(next) {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
  }

  function loadSaves() {
    try {
      var data = JSON.parse(localStorage.getItem(SAVE_KEY) || "{}");
      return data && typeof data === "object" ? data : {};
    } catch (err) {
      return {};
    }
  }

  function writeSaves(data) {
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  }

  function loadGallery() {
    try {
      var data = JSON.parse(localStorage.getItem(GALLERY_KEY) || "[]");
      return Array.isArray(data) ? data : [];
    } catch (err) {
      return [];
    }
  }

  function unlockEnding(id) {
    var list = loadGallery();
    if (list.indexOf(id) === -1) {
      list.push(id);
      localStorage.setItem(GALLERY_KEY, JSON.stringify(list));
    }
  }

  function freshState() {
    return {
      label: STORY.start,
      index: 0,
      flags: {},
      history: [],
      bg: "room_morning",
      char: "",
      expr: "smile",
      name: "",
      text: "",
      bgm: "daily",
      endingId: "",
      ended: false
    };
  }

  function showScreen(id) {
    ["title-screen", "game-screen", "ending-screen"].forEach(function (sid) {
      $(sid).hidden = sid !== id;
    });
  }

  function setOverlay(name) {
    overlay = name || "";
    ["log-panel", "save-panel", "gallery-panel", "menu-panel"].forEach(function (id) {
      $(id).hidden = id !== overlay;
    });
    $("overlay-mask").hidden = !overlay;
  }

  function applyBackground(id) {
    if (!id) return;
    state.bg = id;
    els.bg.innerHTML = ART.background(id);
  }

  function applyChar(char, expr) {
    state.char = char || "";
    state.expr = expr || state.expr || "smile";
    if (state.char === "momo") {
      els.sprite.innerHTML = ART.momo(state.expr);
      els.sprite.hidden = false;
    } else {
      els.sprite.innerHTML = "";
      els.sprite.hidden = true;
    }
  }

  function applyBgm(name) {
    if (!name) return;
    state.bgm = name;
    AUDIO.playMusic(name);
  }

  function pushHistory(entry) {
    if (!entry || (!entry.text && !entry.name)) return;
    state.history.push({
      name: entry.name || "",
      text: entry.text || ""
    });
    if (state.history.length > 300) state.history.shift();
  }

  function stopTyping() {
    typing = false;
    if (typeTimer) {
      clearTimeout(typeTimer);
      typeTimer = null;
    }
  }

  function stopAuto() {
    if (autoTimer) {
      clearTimeout(autoTimer);
      autoTimer = null;
    }
  }

  function renderLine(done) {
    els.namebox.textContent = state.name || "";
    els.namebox.hidden = !state.name;
    els.textbox.textContent = done ? fullText : fullText.slice(0, charIndex);
    els.hint.hidden = typing || waitingChoice;
  }

  function typeNext() {
    if (!typing) return;
    charIndex += 1;
    renderLine(false);
    if (charIndex >= fullText.length) {
      typing = false;
      renderLine(true);
      scheduleAuto();
      return;
    }
    typeTimer = setTimeout(typeNext, state.name ? 28 : 22);
  }

  function startTyping(text) {
    stopTyping();
    stopAuto();
    fullText = text || "";
    charIndex = 0;
    typing = fullText.length > 0;
    renderLine(!typing);
    if (typing) typeTimer = setTimeout(typeNext, 20);
    else scheduleAuto();
  }

  function scheduleAuto() {
    stopAuto();
    if (!els.autoBtn.classList.contains("on") || waitingChoice || overlay || state.ended) return;
    var wait = 900 + Math.min(2200, (fullText || "").length * 28);
    autoTimer = setTimeout(function () {
      advance();
    }, wait);
  }

  function currentScript() {
    return STORY.labels[state.label] || [];
  }

  function applyCommand(cmd) {
    if (cmd.bg) applyBackground(cmd.bg);
    if (cmd.bgm) applyBgm(cmd.bgm);
    if (cmd.char !== undefined || cmd.expr) {
      applyChar(cmd.char !== undefined ? cmd.char : state.char, cmd.expr || state.expr);
    }
    if (cmd.flag) {
      Object.keys(cmd.flag).forEach(function (k) {
        state.flags[k] = cmd.flag[k];
      });
    }
    if (cmd.ending) {
      unlockEnding(cmd.ending);
      state.endingId = cmd.ending;
    }
  }

  function showChoices(list) {
    waitingChoice = true;
    $("game-screen").classList.add("choosing");
    els.choices.hidden = false;
    els.choices.innerHTML = "";
    els.hint.hidden = true;
    list.forEach(function (opt) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.textContent = opt.text;
      btn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        AUDIO.confirm();
        waitingChoice = false;
        $("game-screen").classList.remove("choosing");
        els.choices.hidden = true;
        pushHistory({ name: "选择", text: opt.text });
        if (opt.jump) {
          state.label = opt.jump;
          state.index = 0;
        } else {
          state.index += 1;
        }
        run();
      });
      els.choices.appendChild(btn);
    });
  }

  function showEndingCard() {
    state.ended = true;
    stopAuto();
    stopTyping();
    AUDIO.playMusic("ending");
    var unlocked = loadGallery();
    var cards = Object.keys(STORY.endings)
      .map(function (id) {
        var info = STORY.endings[id];
        var got = unlocked.indexOf(id) !== -1;
        return (
          "<li class='" +
          (got ? "got" : "locked") +
          "'><strong>" +
          (got ? info.title : "？？？") +
          "</strong><span>" +
          (got ? "已收集" : info.hint) +
          "</span></li>"
        );
      })
      .join("");
    var endingInfo = STORY.endings[state.endingId];
    $("ending-title").textContent = endingInfo ? endingInfo.title : "结局";
    $("ending-list").innerHTML = cards;
    showScreen("ending-screen");
  }

  function run() {
    if (state.ended) return;
    var script = currentScript();
    while (state.index < script.length) {
      var cmd = script[state.index];
      applyCommand(cmd);
      if (cmd.choice) {
        showChoices(cmd.choice);
        return;
      }
      if (cmd.jump) {
        state.label = cmd.jump;
        state.index = 0;
        script = currentScript();
        continue;
      }
      if (cmd.finish) {
        showEndingCard();
        return;
      }
      if (typeof cmd.text === "string") {
        state.name = cmd.name || "";
        state.text = cmd.text;
        if (cmd.expr) applyChar(state.char || "momo", cmd.expr);
        if (cmd.text) pushHistory({ name: state.name, text: cmd.text });
        startTyping(cmd.text);
        return;
      }
      state.index += 1;
    }
  }

  function advance() {
    if (overlay || state.ended) return;
    if (waitingChoice) return;
    if (!$("game-screen") || $("game-screen").hidden) return;
    AUDIO.click();
    if (typing) {
      stopTyping();
      charIndex = fullText.length;
      renderLine(true);
      scheduleAuto();
      return;
    }
    stopAuto();
    state.index += 1;
    run();
  }

  function resumeFromSave() {
    var cmd = currentScript()[state.index];
    if (cmd && cmd.choice) {
      showChoices(cmd.choice);
      return;
    }
    if (state.text) {
      startTyping(state.text);
      return;
    }
    run();
  }

  function startGame(fromSave) {
    AUDIO.resume();
    AUDIO.confirm();
    state = fromSave || freshState();
    state.ended = false;
    waitingChoice = false;
    els.choices.hidden = true;
    $("game-screen").classList.remove("choosing");
    showScreen("game-screen");
    setOverlay("");
    applyBackground(state.bg || "room_morning");
    applyChar(state.char, state.expr);
    applyBgm(state.bgm || "daily");
    if (fromSave) {
      resumeFromSave();
    } else {
      run();
    }
    refreshHud();
  }

  function snapshot() {
    return {
      label: state.label,
      index: state.index,
      flags: state.flags,
      history: state.history,
      bg: state.bg,
      char: state.char,
      expr: state.expr,
      name: state.name,
      text: state.text,
      bgm: state.bgm,
      endingId: state.endingId || "",
      savedAt: Date.now()
    };
  }

  function restore(data) {
    if (!data || !STORY.labels[data.label]) return false;
    startGame({
      label: data.label,
      index: data.index || 0,
      flags: data.flags || {},
      history: data.history || [],
      bg: data.bg || "room_morning",
      char: data.char || "",
      expr: data.expr || "smile",
      name: data.name || "",
      text: data.text || "",
      bgm: data.bgm || "daily",
      endingId: data.endingId || "",
      ended: false
    });
    return true;
  }

  function formatTime(ts) {
    if (!ts) return "空档";
    var d = new Date(ts);
    var p = function (n) {
      return n < 10 ? "0" + n : "" + n;
    };
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + " " + p(d.getHours()) + ":" + p(d.getMinutes());
  }

  function renderSavePanel(mode) {
    var saves = loadSaves();
    var html = "<h2>" + (mode === "save" ? "存档" : "读档") + "</h2><div class='slot-list'>";
    [1, 2, 3].forEach(function (n) {
      var slot = saves["slot" + n];
      html +=
        "<button type='button' class='slot-btn' data-slot='" +
        n +
        "' data-mode='" +
        mode +
        "'><strong>档位 " +
        n +
        "</strong><span>" +
        (slot ? formatTime(slot.savedAt) + " · " + (slot.text || "").slice(0, 18) : "空档") +
        "</span></button>";
    });
    html += "</div><button type='button' class='ghost-btn' data-close='1'>返回</button>";
    $("save-panel").innerHTML = html;
    setOverlay("save-panel");
  }

  function renderLog() {
    var rows = (state && state.history ? state.history : [])
      .map(function (item) {
        return (
          "<p><strong>" +
          (item.name || "旁白") +
          "</strong>" +
          item.text +
          "</p>"
        );
      })
      .join("");
    $("log-panel").innerHTML =
      "<h2>回想</h2><div class='log-list'>" +
      (rows || "<p>还没有记录。</p>") +
      "</div><button type='button' class='ghost-btn' data-close='1'>返回</button>";
    setOverlay("log-panel");
    var list = $("log-panel").querySelector(".log-list");
    if (list) list.scrollTop = list.scrollHeight;
  }

  function renderGallery() {
    var unlocked = loadGallery();
    var items = Object.keys(STORY.endings)
      .map(function (id) {
        var info = STORY.endings[id];
        var got = unlocked.indexOf(id) !== -1;
        return (
          "<li class='" +
          (got ? "got" : "locked") +
          "'><strong>" +
          (got ? info.title : "未收集") +
          "</strong><span>" +
          (got ? "已收入回想册" : info.hint) +
          "</span></li>"
        );
      })
      .join("");
    $("gallery-panel").innerHTML =
      "<h2>结局收集</h2><ul class='gallery-list'>" +
      items +
      "</ul><button type='button' class='ghost-btn' data-close='1'>返回</button>";
    setOverlay("gallery-panel");
  }

  function refreshHud() {
    var settings = loadSettings();
    els.muteBtn.classList.toggle("on", !!settings.muted);
    els.muteBtn.textContent = settings.muted ? "静音" : "声音";
    els.autoBtn.classList.toggle("on", !!settings.auto);
  }

  function bind() {
    els = {
      bg: $("bg"),
      sprite: $("sprite"),
      namebox: $("namebox"),
      textbox: $("textbox"),
      hint: $("click-hint"),
      choices: $("choices"),
      autoBtn: $("btn-auto"),
      muteBtn: $("btn-mute")
    };

    $("title-art").innerHTML = ART.background("title");
    $("title-chibi").innerHTML = ART.chibi();
    $("title-momo").innerHTML = ART.momo("proud");

    var settings = loadSettings();
    AUDIO.setMuted(!!settings.muted);
    if (settings.auto) els.autoBtn.classList.add("on");
    refreshHud();

    $("btn-start").addEventListener("click", function () {
      startGame();
    });
    $("btn-continue").addEventListener("click", function () {
      var saves = loadSaves();
      var latest = null;
      Object.keys(saves).forEach(function (k) {
        if (!latest || (saves[k].savedAt || 0) > (latest.savedAt || 0)) latest = saves[k];
      });
      if (latest) restore(latest);
      else startGame();
    });
    $("btn-title-gallery").addEventListener("click", function () {
      AUDIO.click();
      renderGallery();
    });
    $("btn-title-mute").addEventListener("click", toggleMute);

    $("dialogue").addEventListener("click", function (ev) {
      ev.stopPropagation();
      advance();
    });
    $("game-screen").addEventListener("click", function (ev) {
      if (ev.target.closest("button") || ev.target.closest("#choices") || ev.target.closest(".panel")) return;
      if (overlay) return;
      advance();
    });

    $("btn-auto").addEventListener("click", function (ev) {
      ev.stopPropagation();
      var s = loadSettings();
      s.auto = !s.auto;
      saveSettings(s);
      refreshHud();
      AUDIO.click();
      if (s.auto) scheduleAuto();
      else stopAuto();
    });
    $("btn-log").addEventListener("click", function (ev) {
      ev.stopPropagation();
      AUDIO.click();
      stopAuto();
      renderLog();
    });
    $("btn-save").addEventListener("click", function (ev) {
      ev.stopPropagation();
      AUDIO.click();
      stopAuto();
      renderSavePanel("save");
    });
    $("btn-load").addEventListener("click", function (ev) {
      ev.stopPropagation();
      AUDIO.click();
      stopAuto();
      renderSavePanel("load");
    });
    $("btn-mute").addEventListener("click", function (ev) {
      ev.stopPropagation();
      toggleMute();
    });
    $("btn-menu").addEventListener("click", function (ev) {
      ev.stopPropagation();
      AUDIO.click();
      stopAuto();
      $("menu-panel").innerHTML =
        "<h2>菜单</h2>" +
        "<button type='button' class='menu-btn' data-act='gallery'>结局收集</button>" +
        "<button type='button' class='menu-btn' data-act='title'>回到标题</button>" +
        "<button type='button' class='ghost-btn' data-close='1'>返回</button>";
      setOverlay("menu-panel");
    });

    $("btn-ending-title").addEventListener("click", goTitle);
    $("btn-ending-gallery").addEventListener("click", function () {
      renderGallery();
    });

    $("overlay-mask").addEventListener("click", function () {
      setOverlay("");
      scheduleAuto();
    });

    document.addEventListener("click", function (ev) {
      var close = ev.target.closest("[data-close]");
      if (close) {
        setOverlay("");
        scheduleAuto();
        return;
      }
      var slot = ev.target.closest(".slot-btn");
      if (slot) {
        var n = slot.getAttribute("data-slot");
        var mode = slot.getAttribute("data-mode");
        var saves = loadSaves();
        if (mode === "save") {
          saves["slot" + n] = snapshot();
          writeSaves(saves);
          AUDIO.confirm();
          renderSavePanel("save");
        } else if (saves["slot" + n]) {
          AUDIO.confirm();
          restore(saves["slot" + n]);
        }
        return;
      }
      var act = ev.target.closest("[data-act]");
      if (act) {
        var name = act.getAttribute("data-act");
        if (name === "gallery") renderGallery();
        if (name === "title") goTitle();
      }
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === " " || ev.key === "Enter") {
        if (!$("game-screen").hidden && !overlay) {
          ev.preventDefault();
          advance();
        }
      }
      if (ev.key === "Escape") setOverlay("");
    });
  }

  function toggleMute() {
    var s = loadSettings();
    s.muted = !s.muted;
    saveSettings(s);
    AUDIO.setMuted(s.muted);
    AUDIO.click();
    refreshHud();
    $("btn-title-mute").textContent = s.muted ? "静音中" : "声音开";
  }

  function goTitle() {
    stopAuto();
    stopTyping();
    setOverlay("");
    AUDIO.playMusic("title");
    showScreen("title-screen");
    var saves = loadSaves();
    $("btn-continue").hidden = !Object.keys(saves).length;
    $("btn-title-mute").textContent = AUDIO.isMuted() ? "静音中" : "声音开";
  }

  document.addEventListener("DOMContentLoaded", function () {
    bind();
    goTitle();
  });
})();
