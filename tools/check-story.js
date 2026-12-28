#!/usr/bin/env node
"use strict";

require("../js/story.js");
require("../js/art.js");

var story = global.MOMO_STORY;
var art = global.MOMO_ART;
var labels = story.labels;
var errors = [];
var expressions = {};
var backgrounds = {};
var cgs = {};

art.expressions.forEach(function (id) {
  expressions[id] = true;
});
art.backgrounds.forEach(function (id) {
  backgrounds[id] = true;
});
art.cgs.forEach(function (id) {
  cgs[id] = true;
});

function add(msg) {
  errors.push(msg);
}

if (!labels[story.start]) add("missing start label: " + story.start);

Object.keys(labels).forEach(function (label) {
  var script = labels[label];
  if (!Array.isArray(script) || !script.length) add("empty label: " + label);
  script.forEach(function (cmd, i) {
    if (cmd.jump && !labels[cmd.jump]) add(label + "[" + i + "] missing jump " + cmd.jump);
    if (cmd.ending && !story.endings[cmd.ending]) add(label + "[" + i + "] unknown ending " + cmd.ending);
    if (cmd.bg && !backgrounds[cmd.bg]) add(label + "[" + i + "] unknown bg " + cmd.bg);
    if (cmd.expr && !expressions[cmd.expr]) add(label + "[" + i + "] unknown expr " + cmd.expr);
    if (cmd.cg && !cgs[cmd.cg]) add(label + "[" + i + "] unknown cg " + cmd.cg);
    if (cmd.choice) {
      if (cmd.choice.length < 2) add(label + "[" + i + "] choice needs 2+ options");
      cmd.choice.forEach(function (opt, j) {
        if (!opt.jump || !labels[opt.jump]) add(label + "[" + i + "].choice[" + j + "] missing jump");
      });
    }
  });
});

function walk(label, seenLabels, endings) {
  if (seenLabels[label]) return;
  seenLabels[label] = true;
  var script = labels[label] || [];
  var i = 0;
  while (i < script.length) {
    var cmd = script[i];
    if (cmd.ending) endings[cmd.ending] = true;
    if (cmd.choice) {
      cmd.choice.forEach(function (opt) {
        walk(opt.jump, seenLabels, endings);
      });
      return;
    }
    if (cmd.jump) {
      walk(cmd.jump, seenLabels, endings);
      if (!cmd.when && !cmd.unless) return;
      i += 1;
      continue;
    }
    if (cmd.finish) return;
    i += 1;
  }
}

function flagsMatch(flags, need) {
  if (!need) return true;
  return Object.keys(need).every(function (k) {
    return flags[k] === need[k];
  });
}

function commandVisible(cmd, flags) {
  if (cmd.when && !flagsMatch(flags, cmd.when)) return false;
  if (cmd.unless && flagsMatch(flags, cmd.unless)) return false;
  return true;
}

function controlFlags(flags) {
  var keep = {};
  Object.keys(flags || {}).forEach(function (k) {
    if (k === "close" || k === "ride") keep[k] = flags[k];
  });
  return keep;
}

function simulate(label, flags, endings, guard, memo) {
  guard = guard || { n: 0 };
  memo = memo || {};
  var key = label + "|" + JSON.stringify(controlFlags(flags));
  if (memo[key]) return;
  memo[key] = true;
  guard.n += 1;
  if (guard.n > 8000000) {
    add("simulation overflow at " + label);
    return;
  }
  var script = labels[label] || [];
  var i = 0;
  var localFlags = Object.assign({}, flags);
  while (i < script.length) {
    var cmd = script[i];
    if (!commandVisible(cmd, localFlags)) {
      i += 1;
      continue;
    }
    if (cmd.flag) Object.assign(localFlags, cmd.flag);
    if (cmd.ending) endings[cmd.ending] = true;
    if (cmd.choice) {
      cmd.choice.forEach(function (opt) {
        simulate(opt.jump, localFlags, endings, guard, memo);
      });
      return;
    }
    if (cmd.jump) {
      simulate(cmd.jump, localFlags, endings, guard, memo);
      return;
    }
    if (cmd.finish) return;
    i += 1;
  }
  add("label fell through without jump/choice/finish: " + label);
}

var seen = {};
var reached = {};
walk(story.start, seen, reached);

var simEndings = {};
simulate(story.start, {}, simEndings, { n: 0 }, {});

Object.keys(story.endings).forEach(function (id) {
  if (!reached[id]) add("unreachable ending: " + id);
  if (!simEndings[id]) add("ending not reached in flag simulation: " + id);
});

Object.keys(labels).forEach(function (label) {
  if (!seen[label]) add("unreachable label: " + label);
});

var choiceCount = 0;
Object.keys(labels).forEach(function (label) {
  labels[label].forEach(function (cmd) {
    if (cmd.choice) choiceCount += 1;
  });
});
if (choiceCount < 3) add("need at least 3 choice points, got " + choiceCount);

if (errors.length) {
  console.error("Story check failed:");
  errors.forEach(function (e) {
    console.error(" - " + e);
  });
  process.exit(1);
}

console.log("Story check passed.");
console.log("Labels:", Object.keys(labels).length);
console.log("Choice points:", choiceCount);
console.log("Endings:", Object.keys(story.endings).join(", "));
console.log("Reachable labels:", Object.keys(seen).length);
