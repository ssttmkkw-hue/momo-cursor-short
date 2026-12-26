#!/usr/bin/env node
"use strict";

require("../js/story.js");

var story = global.MOMO_STORY;
var labels = story.labels;
var errors = [];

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
      return;
    }
    if (cmd.finish) return;
    i += 1;
  }
}

var seen = {};
var reached = {};
walk(story.start, seen, reached);

Object.keys(story.endings).forEach(function (id) {
  if (!reached[id]) add("unreachable ending: " + id);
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
