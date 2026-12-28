(function (root) {
  "use strict";

  var uid = 0;
  function nid(prefix) {
    uid += 1;
    return prefix + uid;
  }

  function svg(view, inner) {
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' +
      view +
      '" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      inner +
      "</svg>"
    );
  }

  function sky(c1, c2, c3) {
    var id = nid("sky");
    return {
      id: id,
      def:
        "<linearGradient id='" +
        id +
        "' x1='0' y1='0' x2='0' y2='1'>" +
        "<stop offset='0' stop-color='" +
        c1 +
        "'/><stop offset='.55' stop-color='" +
        c2 +
        "'/><stop offset='1' stop-color='" +
        c3 +
        "'/></linearGradient>"
    };
  }

  function uchiwa(fill, stroke) {
    var ribs = "";
    var i;
    for (i = -3; i <= 3; i += 1) {
      ribs +=
        "<path d='M0 5 L" +
        i * 6.2 +
        " -44' stroke='#c9896a' stroke-width='1.35' opacity='.88'/>";
    }
    return (
      "<path d='M0 7 C -27 5, -37 -16, -28 -38 C -16 -56, 16 -56, 28 -38 C 37 -16, 27 5, 0 7 Z' fill='" +
      (fill || "#f7c1cb") +
      "' stroke='" +
      (stroke || "#c45b6a") +
      "' stroke-width='2.3'/>" +
      ribs +
      "<path d='M-16 -26 q16 -10 32 0' fill='none' stroke='#6aa0c0' stroke-width='2'/>" +
      "<circle cx='0' cy='5' r='3.1' fill='#e07a8a'/>" +
      "<rect x='-3.4' y='7' width='6.8' height='26' rx='2.4' fill='#c9896a'/>"
    );
  }

  function pinwheel(c1, c2) {
    return (
      "<g>" +
      "<path d='M0 0 L0 -22 L14 -8 Z' fill='" +
      (c1 || "#f4a0ae") +
      "'/>" +
      "<path d='M0 0 L22 0 L8 14 Z' fill='" +
      (c2 || "#f2d27a") +
      "'/>" +
      "<path d='M0 0 L0 22 L-14 8 Z' fill='#9fd0b0'/>" +
      "<path d='M0 0 L-22 0 L-8 -14 Z' fill='#c7b0ea'/>" +
      "<circle cx='0' cy='0' r='3.2' fill='#fff8ee' stroke='#c45b6a' stroke-width='1.4'/>" +
      "<rect x='-1.6' y='3' width='3.2' height='28' rx='1.4' fill='#c9896a'/>" +
      "</g>"
    );
  }

  function sunhat(wet) {
    var brim = wet ? "#b8883e" : "#f2d27a";
    var crown = wet ? "#c9a056" : "#ffe7a8";
    var stroke = wet ? "#8f6230" : "#d9a074";
    var brimCy = wet ? 18 : 10;
    var brimRy = wet ? 22 : 13;
    var brimRx = wet ? 70 : 58;
    var drops = wet
      ? "<circle cx='-56' cy='36' r='6.2' fill='#f4fbff' opacity='1'/>" +
        "<circle cx='-22' cy='44' r='5.6' fill='#f4fbff' opacity='1'/>" +
        "<circle cx='16' cy='45' r='5.8' fill='#f4fbff' opacity='1'/>" +
        "<circle cx='54' cy='37' r='5.4' fill='#f4fbff' opacity='.98'/>" +
        "<circle cx='-8' cy='40' r='4.4' fill='#e8f3fb' opacity='.96'/>" +
        "<circle cx='36' cy='42' r='4.2' fill='#e8f3fb' opacity='.94'/>" +
        "<circle cx='-54' cy='34' r='2.1' fill='#ffffff' opacity='.92'/>" +
        "<circle cx='-20' cy='42' r='1.9' fill='#ffffff' opacity='.9'/>" +
        "<circle cx='18' cy='43' r='2' fill='#ffffff' opacity='.9'/>" +
        "<path d='M-22 44 q2 18 0 28' fill='none' stroke='#f4fbff' stroke-width='3.6' opacity='.95'/>" +
        "<path d='M16 45 q1 16 0 26' fill='none' stroke='#f4fbff' stroke-width='3.4' opacity='.92'/>" +
        "<path d='M54 37 q1 14 0 22' fill='none' stroke='#e8f3fb' stroke-width='3.1' opacity='.9'/>" +
        "<path d='M-56 36 q1 12 0 20' fill='none' stroke='#e8f3fb' stroke-width='3' opacity='.88'/>" +
        "<path d='M-62 32 q32 20 62 8 q30 14 62 -4' fill='none' stroke='#8f6230' stroke-width='3' opacity='.68'/>"
      : "<path d='M-46 12 q10 8 22 2' fill='none' stroke='#e8c878' stroke-width='2' opacity='.7'/>";
    return (
      "<ellipse cx='0' cy='" +
      brimCy +
      "' rx='" +
      brimRx +
      "' ry='" +
      brimRy +
      "' fill='" +
      brim +
      "' stroke='" +
      stroke +
      "' stroke-width='2.4'/>" +
      "<path d='M-32 " +
      brimCy +
      " C -30 -22, 30 -22, 32 " +
      brimCy +
      "' fill='" +
      crown +
      "' stroke='" +
      stroke +
      "' stroke-width='2.2'/>" +
      "<path d='M-26 4 h52' stroke='" +
      (wet ? "#c45b6a" : "#e07a8a") +
      "' stroke-width='4.2'/>" +
      "<circle cx='22' cy='1' r='4.2' fill='#f4a0ae'/>" +
      drops
    );
  }

  function hanky(fill) {
    var cloth = fill || "#fff8ee";
    return (
      "<circle cx='6' cy='4' r='3.4' fill='#e07a8a'/>" +
      "<path d='M6 7 L36 9 L34 40 L8 38 Z' fill='" +
      cloth +
      "' stroke='#e07a8a' stroke-width='1.8'/>" +
      "<path d='M12 16 h18 M12 23 h16 M12 30 h17' stroke='#f4a0ae' stroke-width='1.35'/>" +
      "<circle cx='28' cy='32' r='2.3' fill='#f4a0ae'/>" +
      "<path d='M34 40 q7 9 2 16' fill='none' stroke='#e07a8a' stroke-width='1.5'/>" +
      "<path d='M10 38 q4 8 -1 13' fill='none' stroke='#f4a0ae' stroke-width='1.2' opacity='.8'/>"
    );
  }

  function windchime() {
    return (
      "<g>" +
      "<circle cx='0' cy='0' r='3.6' fill='#e07a8a'/>" +
      "<path d='M0 3.6 v7' stroke='#c9896a' stroke-width='1.6'/>" +
      "<ellipse cx='0' cy='14' rx='11' ry='4.2' fill='#f2d27a' stroke='#d9a074' stroke-width='1.4'/>" +
      "<path d='M-8 17 v24' stroke='#9fd0b0' stroke-width='2.3' stroke-linecap='round'/>" +
      "<path d='M0 17 v30' stroke='#f4a0ae' stroke-width='2.3' stroke-linecap='round'/>" +
      "<path d='M8 17 v22' stroke='#c7b0ea' stroke-width='2.3' stroke-linecap='round'/>" +
      "<rect x='-10.4' y='39' width='5' height='11' rx='1.2' fill='#9fd0b0'/>" +
      "<rect x='-2.5' y='45' width='5' height='13' rx='1.2' fill='#f4a0ae'/>" +
      "<rect x='5.4' y='37' width='5' height='11' rx='1.2' fill='#c7b0ea'/>" +
      "<path d='M0 58 v9' stroke='#e07a8a' stroke-width='1.4'/>" +
      "<path d='M-4.4 67 h8.8 l-4.4 8 z' fill='#f4a0ae'/>" +
      "</g>"
    );
  }

  function tote(fill) {
    var cloth = fill || "#f4e2c8";
    return (
      "<path d='M10 16 Q10 2 24 2 Q38 2 38 16' fill='none' stroke='#c9896a' stroke-width='3.2'/>" +
      "<path d='M4 16 h40 l-3.4 34 h-33.2 z' fill='" +
      cloth +
      "' stroke='#d9a074' stroke-width='2'/>" +
      "<path d='M10 28 h28' stroke='#e07a8a' stroke-width='1.7'/>" +
      "<circle cx='24' cy='38' r='3.2' fill='#f4a0ae'/>" +
      "<path d='M8 18 h32' stroke='#fff8ee' stroke-width='1.4' opacity='.7'/>"
    );
  }

  function pebble(fill) {
    var stone = fill || "#c9b08a";
    return (
      "<ellipse cx='0' cy='0' rx='11' ry='8' fill='" +
      stone +
      "' stroke='#8a7060' stroke-width='1.6'/>" +
      "<ellipse cx='-3' cy='-2' rx='3.4' ry='2.2' fill='#fff6ea' opacity='.55'/>" +
      "<path d='M4 2 q4 1 6 -1' fill='none' stroke='#8a7060' stroke-width='1.2' opacity='.7'/>"
    );
  }

  function bookmark(fill) {
    var paper = fill || "#fff8ee";
    return (
      "<path d='M8 -6 v6' stroke='#c45b6a' stroke-width='1.6'/>" +
      "<circle cx='8' cy='-6' r='2' fill='#e07a8a'/>" +
      "<rect x='0' y='0' width='16' height='34' rx='2.2' fill='" +
      paper +
      "' stroke='#e07a8a' stroke-width='1.6'/>" +
      "<path d='M0 34 l8 -6 l8 6' fill='" +
      paper +
      "' stroke='#e07a8a' stroke-width='1.6'/>" +
      "<path d='M4 9 h8 M4 15 h7 M4 21 h8' stroke='#f4a0ae' stroke-width='1.2'/>" +
      "<circle cx='8' cy='27' r='2.1' fill='#f4a0ae'/>"
    );
  }

  function paperboat(fill) {
    var paper = fill || "#fff8ee";
    return (
      "<path d='M-18 5 L0 -12 L18 5 Z' fill='" +
      paper +
      "' stroke='#c45b6a' stroke-width='2.1'/>" +
      "<path d='M0 -12 L0 9' stroke='#c45b6a' stroke-width='1.7'/>" +
      "<path d='M-18 5 L0 10 L18 5' fill='#ffeede' stroke='#c45b6a' stroke-width='1.8'/>" +
      "<path d='M-8 2 h6' stroke='#e07a8a' stroke-width='1.4'/>"
    );
  }

  function squidskewer() {
    return (
      "<path d='M-16 2 q8 -10 18 -2 q8 8 16 0' fill='none' stroke='#c45b4a' stroke-width='3.2' stroke-linecap='round'/>" +
      "<ellipse cx='-8' cy='-1' rx='7' ry='4.4' fill='#e8a070' stroke='#b86a48' stroke-width='1.2'/>" +
      "<ellipse cx='6' cy='1' rx='6.4' ry='4' fill='#f0b080' stroke='#b86a48' stroke-width='1.2'/>" +
      "<circle cx='-10' cy='-2' r='1.3' fill='#5a3a32'/>" +
      "<path d='M14 2 L28 8' stroke='#c9896a' stroke-width='2.2' stroke-linecap='round'/>"
    );
  }

  function paperlantern(lit) {
    var glow = lit !== false;
    return (
      "<path d='M0 -16 v8' stroke='#c9896a' stroke-width='1.8'/>" +
      "<ellipse cx='0' cy='-16' rx='3.2' ry='2.2' fill='#e07a8a'/>" +
      "<ellipse cx='0' cy='6' rx='13' ry='16' fill='" +
      (glow ? "#ffe1a0" : "#f6e2c4") +
      "' stroke='#d9a074' stroke-width='1.7'/>" +
      "<path d='M-10 0 h20 M-11 8 h22 M-10 16 h20' stroke='#e8b45a' stroke-width='1.15' opacity='.8'/>" +
      "<circle cx='0' cy='7' r='4.2' fill='" +
      (glow ? "#fff6c8" : "#fff8ee") +
      "' opacity='.9'/>" +
      "<path d='M0 22 v8' stroke='#e07a8a' stroke-width='1.5'/>" +
      "<path d='M-3.4 30 h6.8 l-3.4 6 z' fill='#f4a0ae'/>"
    );
  }

  function postcard(x, y, rot) {
    return (
      "<g transform='translate(" +
      x +
      "," +
      y +
      ") rotate(" +
      (rot || -8) +
      ")'>" +
      "<rect x='0' y='0' width='34' height='24' rx='2.4' fill='#fff8ee' stroke='#e2b48a' stroke-width='1.6'/>" +
      "<path d='M4 16 q8 -6 16 0 q8 -5 10 0' fill='none' stroke='#6aa0c0' stroke-width='1.5'/>" +
      "<circle cx='26' cy='8' r='3.2' fill='#ffe1a0'/>" +
      "</g>"
    );
  }

  function rainLines(opacity) {
    return (
      "<g class='rain-fall' stroke='#d7e6f2' stroke-width='3' opacity='" +
      (opacity || 0.55) +
      "'>" +
      "<path d='M120 40 l-30 160'/><path d='M260 20 l-30 180'/><path d='M420 60 l-30 150'/>" +
      "<path d='M580 10 l-30 190'/><path d='M760 50 l-30 160'/><path d='M940 20 l-30 180'/>" +
      "<path d='M1120 40 l-30 160'/><path d='M1300 10 l-30 190'/><path d='M1480 50 l-30 160'/>" +
      "<path d='M180 240 l-30 160'/><path d='M500 220 l-30 170'/><path d='M860 250 l-30 150'/>" +
      "<path d='M1200 230 l-30 170'/><path d='M1500 260 l-30 150'/>" +
      "<path d='M80 420 l-24 180'/><path d='M340 400 l-24 190'/><path d='M700 430 l-24 170'/>" +
      "<path d='M1040 410 l-24 190'/><path d='M1380 440 l-24 160'/>" +
      "</g>"
    );
  }

  var BACKGROUNDS = {
    title: function () {
      var g = sky("#f7c9b8", "#f3a7b5", "#7ea0c8");
      return svg(
        "0 0 1600 900",
        "<defs>" +
          g.def +
          "</defs><rect width='1600' height='900' fill='url(#" +
          g.id +
          ")'/>" +
          "<circle cx='1280' cy='180' r='78' fill='#ffe7a8' opacity='.9'/>" +
          "<circle cx='1280' cy='180' r='108' fill='#ffe7a8' opacity='.18'/>" +
          "<ellipse cx='800' cy='640' rx='980' ry='180' fill='#6f9fbe'/>" +
          "<ellipse cx='800' cy='700' rx='980' ry='160' fill='#4f86a8'/>" +
          "<path d='M0 620 C 240 580, 420 660, 700 620 C 980 580, 1200 650, 1600 600 L1600 900 L0 900 Z' fill='#f6e2c8'/>" +
          "<rect x='180' y='610' width='90' height='70' fill='#fff4e4' stroke='#d9a074' stroke-width='4'/>" +
          "<path d='M210 610 v-36 h30 v36' fill='none' stroke='#c45b6a' stroke-width='6'/>" +
          "<circle cx='420' cy='560' r='18' fill='#f4b4c4'/>" +
          "<circle cx='470' cy='548' r='12' fill='#d7b4ea'/>" +
          "<rect x='980' y='500' width='220' height='150' rx='12' fill='#fff8ee' stroke='#e2b48a' stroke-width='6'/>" +
          "<circle cx='1090' cy='548' r='16' fill='none' stroke='#e07a8a' stroke-width='6'/>" +
          "<path d='M1040 590 h100 M1040 616 h70' stroke='#d9a074' stroke-width='6' stroke-linecap='round'/>" +
          "<circle cx='1090' cy='548' r='7' fill='#e07a8a'/>"
      );
    },
    room_morning: function () {
      var g = sky("#fbe7c8", "#f7d3b0", "#e8c39a");
      return svg(
        "0 0 1600 900",
        "<defs>" +
          g.def +
          "</defs><rect width='1600' height='900' fill='url(#" +
          g.id +
          ")'/>" +
          "<rect x='0' y='620' width='1600' height='280' fill='#d9b48a'/>" +
          "<rect x='980' y='80' width='460' height='420' rx='8' fill='#9ec7e0' stroke='#f4e2c8' stroke-width='18'/>" +
          "<rect x='1040' y='140' width='120' height='80' fill='#fff6c8' opacity='.45'/>" +
          "<path d='M980 80 L1180 500 L980 500 Z' fill='#fff6c8' opacity='.18'/>" +
          "<rect x='160' y='430' width='520' height='210' rx='16' fill='#f3d7b4'/>" +
          "<rect x='200' y='390' width='180' height='50' rx='8' fill='#fff8ee'/>" +
          "<rect x='720' y='500' width='160' height='140' rx='10' fill='#c9896a'/>" +
          "<rect x='748' y='470' width='104' height='40' rx='6' fill='#fff4e0'/>" +
          "<circle cx='800' cy='456' r='10' fill='#e07a8a'/>" +
          "<rect x='1180' y='560' width='220' height='16' fill='#b98462'/>" +
          "<rect x='1240' y='500' width='90' height='60' rx='6' fill='#fff8ee' stroke='#e0b48a'/>" +
          "<circle cx='1284' cy='528' r='10' fill='none' stroke='#e07a8a' stroke-width='4'/>" +
          "<path d='M1272 528 h24' stroke='#e07a8a' stroke-width='3'/>" +
          "<rect x='80' y='200' width='18' height='420' fill='#e8c8a4'/>" +
          "<rect x='300' y='250' width='70' height='90' rx='6' fill='#fff4e4' stroke='#d9a074'/>" +
          "<circle cx='335' cy='278' r='8' fill='none' stroke='#e07a8a' stroke-width='3'/>"
      );
    },
    station: function () {
      var g = sky("#b9d7ef", "#e7f1f8", "#f3e2c8");
      return svg(
        "0 0 1600 900",
        "<defs>" +
          g.def +
          "</defs><rect width='1600' height='900' fill='url(#" +
          g.id +
          ")'/>" +
          "<rect x='0' y='560' width='1600' height='340' fill='#cfc3b4'/>" +
          "<rect x='0' y='540' width='1600' height='28' fill='#efe4d4'/>" +
          "<rect x='80' y='220' width='1440' height='28' fill='#8aa0b4'/>" +
          "<rect x='140' y='248' width='18' height='300' fill='#8aa0b4'/>" +
          "<rect x='1440' y='248' width='18' height='300' fill='#8aa0b4'/>" +
          "<rect x='220' y='300' width='520' height='180' rx='12' fill='#f7fbff' stroke='#8aa0b4' stroke-width='8'/>" +
          "<rect x='860' y='300' width='520' height='180' rx='12' fill='#f7fbff' stroke='#8aa0b4' stroke-width='8'/>" +
          "<rect x='250' y='330' width='80' height='50' fill='#cfe4f4'/>" +
          "<rect x='900' y='330' width='80' height='50' fill='#cfe4f4'/>" +
          "<rect x='300' y='470' width='90' height='90' fill='#6d7f90'/>" +
          "<rect x='1180' y='470' width='90' height='90' fill='#6d7f90'/>" +
          "<rect x='680' y='180' width='240' height='70' rx='8' fill='#fff8ee' stroke='#d9a074' stroke-width='5'/>" +
          "<text x='800' y='226' text-anchor='middle' font-size='28' fill='#8a5a4a' font-family='sans-serif'>海边</text>" +
          "<rect x='80' y='500' width='70' height='90' rx='6' fill='#f4a0ae'/>" +
          "<circle cx='115' cy='528' r='10' fill='#fff6ea'/>" +
          "<g opacity='.55'>" +
          "<ellipse cx='520' cy='500' rx='16' ry='20' fill='#f6d2c4'/>" +
          "<path d='M504 518 h32 l8 52 h-48 z' fill='#8aa0b4'/>" +
          "<rect x='538' y='528' width='14' height='22' rx='3' fill='#d9a074'/>" +
          "<ellipse cx='1288' cy='498' rx='15' ry='19' fill='#ffe4d6'/>" +
          "<path d='M1274 516 h28 l7 54 h-42 z' fill='#c9a07a'/>" +
          "</g>" +
          "<rect x='1480' y='470' width='46' height='78' rx='6' fill='#d7e6f2' stroke='#8aa0b4' stroke-width='4'/>" +
          "<rect x='1490' y='484' width='26' height='18' rx='3' fill='#fff8ee'/>"
      );
    },
    market: function (opts) {
      opts = opts || {};
      var flags = opts.flags || {};
      var g = sky("#8ec8ea", "#d7eef8", "#f6e2b8");
      var fanBits = "";
      if (flags.fan === "buy") {
        fanBits =
          "<g class='fan-sway' transform='translate(918,538) scale(.62)'>" +
          uchiwa("#f7c1cb", "#c45b6a") +
          "</g>" +
          "<g opacity='.55'>" +
          "<ellipse cx='868' cy='624' rx='15' ry='18' fill='#f6d2c4'/>" +
          "<path d='M854 640 h30 l7 44 h-44 z' fill='#8aa0b4'/>" +
          "<g transform='translate(892,636) rotate(-18) scale(.42)'>" +
          uchiwa("#fff6ea", "#6aa0c0") +
          "</g></g>";
      } else {
        fanBits =
          "<rect x='868' y='508' width='88' height='20' rx='4' fill='#fff8ee'/>" +
          "<text x='912' y='523' text-anchor='middle' font-size='13' fill='#8a5a4a' font-family='sans-serif'>纸扇</text>" +
          "<g class='fan-sway' transform='translate(888,548) scale(.46)'>" +
          uchiwa("#f7c1cb", "#c45b6a") +
          "</g>" +
          "<g class='fan-sway delay' transform='translate(914,552) scale(.46)'>" +
          uchiwa("#ffeede", "#d9a074") +
          "</g>" +
          "<g class='fan-sway' transform='translate(940,548) scale(.46)'>" +
          uchiwa("#fff8ee", "#6aa0c0") +
          "</g>" +
          "<g opacity='.5'>" +
          "<ellipse cx='848' cy='624' rx='14' ry='17' fill='#f6d2c4'/>" +
          "<path d='M836 640 h28 l6 42 h-40 z' fill='#8aa0b4'/>" +
          "</g>";
      }
      if (flags.card === "buy") {
        fanBits += postcard(792, 612, -12);
      } else {
        fanBits +=
          "<rect x='948' y='512' width='72' height='18' rx='4' fill='#fff8ee'/>" +
          "<text x='984' y='525' text-anchor='middle' font-size='11' fill='#8a5a4a' font-family='sans-serif'>明信片</text>" +
          postcard(952, 536, -10) +
          postcard(980, 540, 8);
      }
      var benchSit = flags.rest === "sit"
        ? "<ellipse cx='792' cy='628' rx='11' ry='8' fill='#f4e2c8' stroke='#d9a074' stroke-width='1.6'/>"
        : "";
      var pinBits =
        flags.pin === "buy"
          ? "<g transform='translate(636,492)'><g class='pin-spin'>" +
            pinwheel("#f4a0ae", "#f2d27a") +
            "</g></g>"
          : "<rect x='598' y='448' width='70' height='18' rx='4' fill='#fff8ee'/>" +
            "<text x='633' y='461' text-anchor='middle' font-size='12' fill='#8a5a4a' font-family='sans-serif'>风车</text>" +
            "<g transform='translate(618,492)'><g class='pin-spin'>" +
            pinwheel("#f4a0ae", "#f2d27a") +
            "</g></g>" +
            "<g transform='translate(648,496)'><g class='pin-spin delay'>" +
            pinwheel("#9fd0b0", "#c7b0ea") +
            "</g></g>";
      var hatBits =
        flags.hat === "buy"
          ? "<g transform='translate(612,536) scale(.42)'>" + sunhat(false) + "</g>"
          : "<rect x='596' y='468' width='70' height='18' rx='4' fill='#fff8ee'/>" +
            "<text x='631' y='481' text-anchor='middle' font-size='12' fill='#8a5a4a' font-family='sans-serif'>草帽</text>" +
            "<g transform='translate(608,528) scale(.38)'>" +
            sunhat(false) +
            "</g>" +
            "<g transform='translate(640,534) scale(.34)'>" +
            sunhat(false) +
            "</g>";
      var clothBits =
        flags.cloth === "buy"
          ? "<g transform='translate(918,528) rotate(-8) scale(.92)'>" + hanky("#fff8ee") + "</g>"
          : "<rect x='888' y='492' width='70' height='18' rx='4' fill='#fff8ee'/>" +
            "<text x='923' y='505' text-anchor='middle' font-size='12' fill='#8a5a4a' font-family='sans-serif'>手帕</text>" +
            "<g transform='translate(888,516) rotate(-10) scale(.86)'>" +
            hanky("#fff8ee") +
            "</g>" +
            "<g transform='translate(918,524) rotate(8) scale(.86)'>" +
            hanky("#ffeede") +
            "</g>";
      var chimeBits =
        flags.chime === "buy"
          ? "<g transform='translate(848,392)'><g class='chime-sway'>" + windchime() + "</g></g>"
          : "<rect x='812' y='368' width='70' height='18' rx='4' fill='#fff8ee'/>" +
            "<text x='847' y='381' text-anchor='middle' font-size='12' fill='#8a5a4a' font-family='sans-serif'>风铃</text>" +
            "<g transform='translate(828,394)'><g class='chime-sway'>" +
            windchime() +
            "</g></g>" +
            "<g transform='translate(864,398)'><g class='chime-sway delay'>" +
            windchime() +
            "</g></g>";
      var bagBits =
        flags.bag === "buy"
          ? "<g transform='translate(748,528) rotate(-8) scale(.92)'>" + tote("#f4e2c8") + "</g>"
          : "<rect x='728' y='492' width='70' height='18' rx='4' fill='#fff8ee'/>" +
            "<text x='763' y='505' text-anchor='middle' font-size='12' fill='#8a5a4a' font-family='sans-serif'>布袋</text>" +
            "<g transform='translate(728,516) rotate(-10) scale(.88)'>" +
            tote("#f4e2c8") +
            "</g>" +
            "<g transform='translate(760,524) rotate(8) scale(.84)'>" +
            tote("#ffeede") +
            "</g>";
      var markBits =
        flags.mark === "buy"
          ? "<g transform='translate(948,468) rotate(-8) scale(1.08)'>" + bookmark("#fff8ee") + "</g>"
          : "<rect x='918' y='432' width='52' height='16' rx='4' fill='#fff8ee'/>" +
            "<text x='944' y='444' text-anchor='middle' font-size='11' fill='#8a5a4a' font-family='sans-serif'>书签</text>" +
            "<g transform='translate(922,456) rotate(-10) scale(.92)'>" +
            bookmark("#fff8ee") +
            "</g>" +
            "<g transform='translate(946,460) rotate(8) scale(.88)'>" +
            bookmark("#ffeede") +
            "</g>";
      return svg(
        "0 0 1600 900",
        "<defs>" +
          g.def +
          "</defs><rect width='1600' height='900' fill='url(#" +
          g.id +
          ")'/>" +
          "<ellipse class='sea-wave' cx='800' cy='430' rx='900' ry='90' fill='#6aa0c0'/>" +
          "<rect x='0' y='500' width='1600' height='400' fill='#e8c99a'/>" +
          "<path class='flag-sway' d='M80 500 l80 -120 h180 l80 120z' fill='#f4a0ae'/>" +
          "<path class='flag-sway delay' d='M430 500 l70 -108 h150 l70 108z' fill='#f2d27a'/>" +
          "<path class='flag-sway' d='M700 500 l70 -108 h150 l70 108z' fill='#9fd0b0'/>" +
          "<path class='flag-sway delay' d='M1220 500 l80 -120 h180 l80 120z' fill='#c7b0ea'/>" +
          "<rect x='150' y='500' width='180' height='130' fill='#fff6ea' opacity='.7'/>" +
          "<rect x='608' y='500' width='168' height='132' fill='#fff6ea'/>" +
          "<rect x='792' y='500' width='168' height='132' fill='#fff6ea'/>" +
          "<rect x='1290' y='500' width='180' height='130' fill='#fff6ea' opacity='.7'/>" +
          "<circle cx='692' cy='558' r='22' fill='#f0c36a'/>" +
          "<ellipse cx='692' cy='546' rx='18' ry='8' fill='#c9843a'/>" +
          "<circle cx='724' cy='566' r='14' fill='#f0c36a'/>" +
          "<ellipse cx='724' cy='558' rx='11' ry='5' fill='#c9843a'/>" +
          "<rect x='812' y='548' width='58' height='42' rx='8' fill='#f4b4c4'/>" +
          "<rect x='800' y='528' width='18' height='22' rx='4' fill='#f7e7a0' stroke='#d9a074' stroke-width='2'/>" +
          "<rect x='824' y='530' width='18' height='20' rx='4' fill='#f7e7a0' stroke='#d9a074' stroke-width='2'/>" +
          "<circle cx='809' cy='526' r='4' fill='#f2d27a'/>" +
          "<rect x='848' y='512' width='70' height='16' rx='3' fill='#fff8ee'/>" +
          "<text x='883' y='524' text-anchor='middle' font-size='11' fill='#8a5a4a' font-family='sans-serif'>柠檬水</text>" +
          "<circle cx='1400' cy='250' r='16' fill='#f4a0ae'/>" +
          "<circle cx='1460' cy='280' r='12' fill='#f2d27a'/>" +
          "<path d='M1400 250 l18 -28 l8 30 z' fill='#f2d27a'/>" +
          "<rect x='628' y='470' width='90' height='22' rx='4' fill='#fff8ee'/>" +
          "<text x='673' y='486' text-anchor='middle' font-size='14' fill='#8a5a4a' font-family='sans-serif'>布丁</text>" +
          "<circle cx='800' cy='168' r='28' fill='#ffe7a8' opacity='.7'/>" +
          "<rect x='742' y='618' width='116' height='12' rx='4' fill='#c9896a'/>" +
          "<rect x='750' y='630' width='10' height='28' fill='#b98462'/>" +
          "<rect x='840' y='630' width='10' height='28' fill='#b98462'/>" +
          "<rect x='738' y='606' width='124' height='10' rx='3' fill='#d9a074'/>" +
          benchSit +
          "<g opacity='.5'>" +
          "<ellipse cx='640' cy='628' rx='14' ry='18' fill='#ffe4d6'/>" +
          "<path d='M626 644 h28 l6 46 h-40 z' fill='#f4a0ae'/>" +
          "<circle cx='658' cy='620' r='10' fill='#f2d27a'/>" +
          "<ellipse cx='980' cy='632' rx='12' ry='15' fill='#ffe4d6'/>" +
          "<path d='M970 646 h22 l5 38 h-32 z' fill='#c9a07a'/>" +
          "</g>" +
          fanBits +
          pinBits +
          hatBits +
          clothBits +
          chimeBits +
          bagBits +
          markBits +
          "<path d='M620 430 q40 -18 80 0' fill='none' stroke='#f4a0ae' stroke-width='6'/>" +
          "<circle cx='620' cy='430' r='6' fill='#f2d27a'/>" +
          "<circle cx='700' cy='430' r='6' fill='#9fd0b0'/>"
      );
    },
    rain: function () {
      var g = sky("#6d7f96", "#8ea0b4", "#c5c0b4");
      return svg(
        "0 0 1600 900",
        "<defs>" +
          g.def +
          "</defs><rect width='1600' height='900' fill='url(#" +
          g.id +
          ")'/>" +
          "<ellipse cx='800' cy='470' rx='920' ry='80' fill='#5d7d94'/>" +
          "<rect x='0' y='530' width='1600' height='370' fill='#8f8478'/>" +
          "<rect x='0' y='500' width='1600' height='40' fill='#6f675e'/>" +
          rainLines(0.58) +
          "<ellipse cx='420' cy='700' rx='70' ry='12' fill='#6f8ea0' opacity='.45'/>" +
          "<ellipse cx='980' cy='740' rx='90' ry='14' fill='#6f8ea0' opacity='.4'/>" +
          "<rect x='1180' y='300' width='280' height='24' fill='#5a5148'/>" +
          "<rect x='1210' y='324' width='18' height='210' fill='#5a5148'/>" +
          "<rect x='1410' y='324' width='18' height='210' fill='#5a5148'/>" +
          "<rect x='80' y='340' width='160' height='200' fill='#7a6a5c'/>" +
          "<rect x='100' y='370' width='50' height='70' fill='#9ec4dc' opacity='.45'/>" +
          "<g opacity='.48'>" +
          "<ellipse cx='360' cy='560' rx='16' ry='20' fill='#f6d2c4'/>" +
          "<path d='M344 578 h32 l8 70 h-48 z' fill='#6d7f90'/>" +
          "<path d='M330 548 q30 -28 60 0' fill='#d7e6f2'/>" +
          "</g>"
      );
    },
    bookstore: function () {
      return svg(
        "0 0 1600 900",
        "<rect width='1600' height='900' fill='#efe0c8'/>" +
          "<rect x='0' y='0' width='1600' height='88' fill='#d7b48c'/>" +
          "<rect x='0' y='88' width='1600' height='18' fill='#c49a74'/>" +
          "<circle cx='800' cy='52' r='16' fill='#ffe7a8'/>" +
          "<circle cx='800' cy='52' r='34' fill='#ffe7a8' opacity='.22'/>" +
          "<rect x='70' y='140' width='400' height='560' fill='#c9966a'/>" +
          "<rect x='500' y='140' width='400' height='560' fill='#c08a60'/>" +
          "<rect x='70' y='140' width='400' height='18' fill='#a8744e'/>" +
          "<rect x='500' y='140' width='400' height='18' fill='#a8744e'/>" +
          "<g fill='#f6ead6'>" +
          "<rect x='96' y='176' width='46' height='150'/><rect x='152' y='196' width='40' height='130'/>" +
          "<rect x='204' y='168' width='52' height='158'/><rect x='268' y='188' width='38' height='138'/>" +
          "<rect x='318' y='176' width='48' height='150'/><rect x='378' y='192' width='42' height='134'/>" +
          "<rect x='526' y='186' width='44' height='140'/><rect x='582' y='170' width='50' height='156'/>" +
          "<rect x='644' y='198' width='38' height='128'/><rect x='694' y='176' width='48' height='150'/>" +
          "<rect x='754' y='188' width='42' height='138'/><rect x='808' y='172' width='40' height='154'/>" +
          "</g>" +
          "<g fill='#e8c9a0'>" +
          "<rect x='96' y='360' width='46' height='140'/><rect x='156' y='378' width='40' height='122'/>" +
          "<rect x='214' y='350' width='52' height='150'/><rect x='282' y='370' width='40' height='130'/>" +
          "<rect x='526' y='368' width='44' height='132'/><rect x='584' y='352' width='50' height='148'/>" +
          "<rect x='650' y='376' width='38' height='124'/><rect x='704' y='358' width='46' height='142'/>" +
          "</g>" +
          "<g fill='#f3d7b0'>" +
          "<rect x='96' y='530' width='50' height='120'/><rect x='160' y='546' width='42' height='104'/>" +
          "<rect x='220' y='522' width='54' height='128'/><rect x='292' y='540' width='40' height='110'/>" +
          "<rect x='526' y='536' width='46' height='114'/><rect x='588' y='520' width='52' height='130'/>" +
          "<rect x='656' y='544' width='40' height='106'/>" +
          "</g>" +
          "<rect x='214' y='148' width='112' height='22' rx='4' fill='#fff6ea'/>" +
          "<text x='270' y='164' text-anchor='middle' font-size='13' fill='#8a5a4a' font-family='sans-serif'>旅行随笔</text>" +
          "<rect x='980' y='130' width='280' height='250' rx='8' fill='#8eb4cc' stroke='#f4e2c8' stroke-width='14'/>" +
          "<path d='M1000 150 l40 210' stroke='#d7e6f2' stroke-width='4' opacity='.55'/>" +
          "<path d='M1080 146 l36 214' stroke='#d7e6f2' stroke-width='3' opacity='.45'/>" +
          "<path d='M1168 152 l42 206' stroke='#d7e6f2' stroke-width='4' opacity='.5'/>" +
          "<rect x='1300' y='150' width='220' height='210' rx='8' fill='#c9a07a'/>" +
          "<rect x='1324' y='176' width='172' height='18' fill='#fff6ea'/>" +
          "<rect x='1324' y='214' width='120' height='12' fill='#efe0c8'/>" +
          "<rect x='1324' y='242' width='148' height='12' fill='#efe0c8'/>" +
          "<circle cx='1410' cy='318' r='16' fill='#f4a0ae'/>" +
          "<rect x='1040' y='430' width='420' height='28' fill='#b98462'/>" +
          "<rect x='1080' y='458' width='18' height='150' fill='#a8744e'/>" +
          "<rect x='1400' y='458' width='18' height='150' fill='#a8744e'/>" +
          "<rect x='1120' y='500' width='90' height='18' rx='4' fill='#fff4e0'/>" +
          "<rect x='1240' y='492' width='70' height='26' rx='4' fill='#f4e2b0'/>" +
          "<rect x='0' y='760' width='1600' height='140' fill='#d7b48c'/>" +
          "<ellipse cx='420' cy='790' rx='90' ry='14' fill='#c9a888' opacity='.55'/>" +
          "<rect x='620' y='690' width='200' height='64' rx='10' fill='#b98462'/>" +
          "<rect x='648' y='668' width='54' height='26' rx='4' fill='#fff4e0'/>" +
          "<rect x='720' y='672' width='18' height='22' rx='3' fill='#d9a074'/>" +
          "<circle cx='760' cy='678' r='7' fill='#e07a8a'/>" +
          "<rect x='980' y='430' width='28' height='70' rx='8' fill='#8aa0b4'/>" +
          "<path d='M986 430 q8 -36 16 0' fill='none' stroke='#6d7f90' stroke-width='4'/>" +
          "<rect x='1018' y='438' width='22' height='62' rx='7' fill='#c9a07a'/>" +
          "<g opacity='.5'>" +
          "<ellipse cx='1188' cy='500' rx='18' ry='22' fill='#f6d2c4'/>" +
          "<path d='M1170 520 h36 l8 78 h-52 z' fill='#8a7060'/>" +
          "<path d='M1164 492 q24 -22 48 0' fill='#d7e6f2'/>" +
          "</g>" +
          "<rect x='70' y='700' width='160' height='18' rx='4' fill='#c49a74'/>"
      );
    },
    eaves: function () {
      var g = sky("#7d8ea3", "#a9b4c0", "#d5cfc4");
      return svg(
        "0 0 1600 900",
        "<defs>" +
          g.def +
          "</defs><rect width='1600' height='900' fill='url(#" +
          g.id +
          ")'/>" +
          "<rect x='0' y='0' width='1600' height='210' fill='#6a5648'/>" +
          "<rect x='0' y='200' width='1600' height='28' fill='#8a7060'/>" +
          "<ellipse cx='800' cy='520' rx='900' ry='70' fill='#6a8798'/>" +
          "<rect x='0' y='580' width='1600' height='320' fill='#9a8d80'/>" +
          rainLines(0.5) +
          "<ellipse cx='520' cy='720' rx='80' ry='12' fill='#6f8ea0' opacity='.4'/>" +
          "<rect x='80' y='250' width='18' height='330' fill='#5a4a40'/>" +
          "<rect x='1500' y='250' width='18' height='330' fill='#5a4a40'/>" +
          "<rect x='1280' y='500' width='120' height='70' rx='8' fill='#fff6ea' opacity='.7'/>" +
          "<path d='M1280 500 l60 -34 l60 34z' fill='#f2d27a' opacity='.75'/>" +
          "<g opacity='.46'>" +
          "<ellipse cx='300' cy='560' rx='15' ry='18' fill='#ffe4d6'/>" +
          "<path d='M286 576 h28 l7 62 h-42 z' fill='#6d7f90'/>" +
          "<ellipse cx='338' cy='572' rx='11' ry='14' fill='#f6d2c4'/>" +
          "<path d='M328 584 h20 l5 50 h-30 z' fill='#c9a07a'/>" +
          "</g>"
      );
    },
    dusk: function (opts) {
      opts = opts || {};
      var flags = opts.flags || {};
      var g = sky("#f2a07a", "#f0c08a", "#7ea0b8");
      var duskFan = "";
      if (flags.fan === "buy") {
        duskFan =
          "<g transform='translate(612,352) rotate(-24) scale(.7)'>" +
          uchiwa("#f7c1cb", "#c45b6a") +
          "</g>";
      }
      if (flags.card === "buy") {
        duskFan += postcard(918, 338, 10);
      }
      if (flags.lemon === "share") {
        duskFan +=
          "<g transform='translate(612,328)'>" +
          "<rect x='0' y='10' width='28' height='40' rx='6' fill='#f7e7a0' stroke='#c9896a' stroke-width='2.4'/>" +
          "<ellipse cx='14' cy='10' rx='14' ry='5.2' fill='#fff6c8' stroke='#d9a074' stroke-width='1.4'/>" +
          "<ellipse cx='14' cy='23' rx='8.5' ry='4.2' fill='#f2d27a' opacity='.75'/>" +
          "<path d='M19 6 q8 -10 14 -2' fill='none' stroke='#6aa05a' stroke-width='2.2'/>" +
          "<ellipse cx='31' cy='3' rx='6.2' ry='3.5' fill='#9fd0b0'/>" +
          "<circle cx='8' cy='21' r='1.7' fill='#fff8ee' opacity='.8'/>" +
          "</g>";
      }
      if (flags.pin === "buy") {
        duskFan +=
          "<g transform='translate(948,336)'><g class='pin-spin'>" +
          pinwheel("#f4a0ae", "#f2d27a") +
          "</g></g>";
      }
      if (flags.hat === "buy") {
        duskFan +=
          "<g transform='translate(648,318) rotate(-12) scale(.5)'>" +
          sunhat(false) +
          "</g>";
      }
      if (flags.cloth === "buy") {
        duskFan += "<g transform='translate(688,328) rotate(10) scale(.9)'>" + hanky("#fff8ee") + "</g>";
      }
      if (flags.chime === "buy") {
        duskFan +=
          "<g transform='translate(724,292)'><g class='chime-sway'>" + windchime() + "</g></g>";
      }
      if (flags.bag === "buy") {
        duskFan += "<g transform='translate(668,336) rotate(-8) scale(.86)'>" + tote("#f4e2c8") + "</g>";
      }
      if (flags.mark === "buy") {
        duskFan += "<g transform='translate(708,318) rotate(-8) scale(1.02)'>" + bookmark("#fff8ee") + "</g>";
      }
      if (flags.stone === "keep") {
        duskFan +=
          "<g class='pebble-shine' transform='translate(598,368) scale(1.86)'>" +
          pebble("#d8c09a") +
          "</g>";
      }
      if (flags.boat === "keep") {
        duskFan +=
          "<g transform='translate(648,326) rotate(-10) scale(1.78)'>" +
          paperboat("#fff8ee") +
          "</g>";
      } else {
        duskFan +=
          "<g class='boat-bob' transform='translate(618,404) rotate(-8) scale(1.9)'>" +
          paperboat("#fff8ee") +
          "</g>";
      }
      duskFan +=
        "<g transform='translate(808,228)'><g class='lantern-glow'>" +
        paperlantern(true) +
        "</g></g>" +
        "<g transform='translate(838,236)'><g class='lantern-glow delay'>" +
        paperlantern(true) +
        "</g></g>" +
        "<rect x='792' y='194' width='62' height='16' rx='4' fill='#fff8ee'/>" +
        "<text x='823' y='206' text-anchor='middle' font-size='11' fill='#8a5a4a' font-family='sans-serif'>纸灯</text>";
      if (flags.lantern === "buy") {
        duskFan +=
          "<g transform='translate(676,312)'><g class='lantern-glow'>" +
          paperlantern(true) +
          "</g></g>";
      }
      duskFan +=
        "<rect x='758' y='328' width='118' height='78' rx='8' fill='#fff6ea'/>" +
        "<path d='M758 328 l59 -32 l59 32z' fill='#e8a070'/>" +
        "<rect x='786' y='350' width='62' height='18' rx='4' fill='#f0c090'/>" +
        "<text x='817' y='363' text-anchor='middle' font-size='12' fill='#8a5a4a' font-family='sans-serif'>鱿鱼</text>" +
        "<g transform='translate(792,384) rotate(-8) scale(.92)'>" +
        squidskewer() +
        "</g>";
      if (flags.squid === "eat") {
        duskFan +=
          "<g transform='translate(688,392) rotate(12) scale(1.05)'>" +
          squidskewer() +
          "</g>";
      }
      var puddleLook =
        flags.puddle === "look" || flags.puddle === "ask"
          ? "<ellipse class='puddle-shine' cx='640' cy='408' rx='88' ry='18' fill='#9ec0d0' opacity='.58'/>" +
            "<ellipse cx='622' cy='404' rx='12' ry='15' fill='#ffe4d6' opacity='.78'/>" +
            "<ellipse cx='656' cy='406' rx='11' ry='14' fill='#f6d2c4' opacity='.78'/>" +
            "<path d='M608 390 C 612 368, 636 366, 640 390' fill='#f0b4c8' opacity='.78'/>" +
            "<path d='M646 392 C 650 372, 670 370, 674 392' fill='#4a3d38' opacity='.62'/>" +
            "<path d='M612 416 h20 l5 18 h-28 z' fill='#fff6ee' opacity='.62'/>" +
            "<path d='M648 418 h18 l4 16 h-26 z' fill='#d9c4b0' opacity='.58'/>" +
            "<circle cx='618' cy='402' r='1.6' fill='#5a3a32' opacity='.7'/>" +
            "<circle cx='628' cy='402' r='1.6' fill='#5a3a32' opacity='.7'/>" +
            "<circle cx='652' cy='404' r='1.5' fill='#5a3a32' opacity='.65'/>" +
            "<circle cx='661' cy='404' r='1.5' fill='#5a3a32' opacity='.65'/>"
          : "";
      return svg(
        "0 0 1600 900",
        "<defs>" +
          g.def +
          "</defs><rect width='1600' height='900' fill='url(#" +
          g.id +
          ")'/>" +
          "<circle cx='910' cy='168' r='70' fill='#ffe1a0'/>" +
          "<circle cx='910' cy='168' r='108' fill='#ffe1a0' opacity='.2'/>" +
          "<path d='M620 218 q90 -70 180 0' fill='none' stroke='#f4a0ae' stroke-width='5' opacity='.28'/>" +
          "<path d='M632 226 q78 -58 156 0' fill='none' stroke='#f2d27a' stroke-width='4' opacity='.22'/>" +
          "<ellipse class='sea-wave' cx='800' cy='292' rx='940' ry='78' fill='#6f97b0'/>" +
          "<ellipse class='sea-wave delay' cx='800' cy='338' rx='940' ry='58' fill='#4f7f9a'/>" +
          "<ellipse cx='910' cy='328' rx='70' ry='14' fill='#ffe1a0' opacity='.35'/>" +
          "<rect x='0' y='372' width='1600' height='528' fill='#d8b48a'/>" +
          "<rect x='0' y='352' width='1600' height='28' fill='#c49a74'/>" +
          "<circle cx='640' cy='352' r='8' fill='#ffe7a8'/>" +
          "<circle cx='760' cy='344' r='8' fill='#ffe7a8'/>" +
          "<circle cx='900' cy='348' r='8' fill='#ffe7a8'/>" +
          "<ellipse cx='640' cy='408' rx='78' ry='16' fill='#8fb0c0' opacity='.42'/>" +
          "<ellipse cx='900' cy='418' rx='92' ry='15' fill='#8fb0c0' opacity='.32'/>" +
          puddleLook +
          "<rect x='598' y='348' width='132' height='20' rx='6' fill='#c9896a'/>" +
          "<rect x='608' y='368' width='12' height='46' fill='#b98462'/>" +
          "<rect x='706' y='368' width='12' height='46' fill='#b98462'/>" +
          "<rect x='588' y='334' width='152' height='14' rx='4' fill='#d9a074'/>" +
          "<circle cx='624' cy='330' r='18' fill='#f0c36a'/>" +
          "<ellipse cx='624' cy='320' rx='14' ry='6' fill='#c9843a'/>" +
          "<ellipse cx='624' cy='314' rx='10' ry='4' fill='#e8b45a'/>" +
          "<rect x='888' y='322' width='148' height='88' rx='8' fill='#fff6ea'/>" +
          "<path d='M888 322 l74 -40 l74 40z' fill='#f2d27a'/>" +
          "<rect x='928' y='348' width='68' height='20' rx='4' fill='#e8b45a'/>" +
          "<text x='962' y='363' text-anchor='middle' font-size='13' fill='#8a5a4a' font-family='sans-serif'>玉米</text>" +
          "<g opacity='.42'>" +
          "<ellipse cx='640' cy='402' rx='14' ry='17' fill='#ffe4d6'/>" +
          "<path d='M628 418 h26 l6 48 h-38 z' fill='#c9896a'/>" +
          "<ellipse cx='980' cy='406' rx='13' ry='16' fill='#f6d2c4'/>" +
          "<path d='M968 420 h24 l6 46 h-36 z' fill='#8aa0b4'/>" +
          "</g>" +
          duskFan
      );
    },
    breakwater: function (opts) {
      opts = opts || {};
      var flags = opts.flags || {};
      var g = sky("#8ec8ea", "#d7eef8", "#f6e2b8");
      var heldPin =
        flags.pin === "buy" && flags.bag !== "buy"
          ? "<g transform='translate(708,392)'><g class='pin-spin'>" +
            pinwheel("#f4a0ae", "#f2d27a") +
            "</g></g>"
          : "";
      var heldMark =
        flags.mark === "buy"
          ? "<g transform='translate(868,468) rotate(-8) scale(1.08)'>" + bookmark("#fff8ee") + "</g>"
          : "";
      var tideStones =
        "<g transform='translate(628,508)'>" +
        pebble("#c9b08a") +
        "</g>" +
        "<g transform='translate(652,516) scale(.86)'>" +
        pebble("#d8c4a4") +
        "</g>" +
        "<g transform='translate(980,512) scale(.9)'>" +
        pebble("#c4b08a") +
        "</g>";
      var keptStone =
        flags.stone === "keep"
          ? "<g class='pebble-shine' transform='translate(812,510)'>" + pebble("#e0c8a0") + "</g>"
          : "";
      return svg(
        "0 0 1600 900",
        "<defs>" +
          g.def +
          "</defs><rect width='1600' height='900' fill='url(#" +
          g.id +
          ")'/>" +
          "<circle cx='800' cy='148' r='42' fill='#ffe7a8' opacity='.8'/>" +
          "<g class='gull' opacity='.65'>" +
          "<path d='M700 168 q18 -12 36 0' fill='none' stroke='#6d7f90' stroke-width='3'/>" +
          "<path d='M860 146 q14 -10 28 0' fill='none' stroke='#6d7f90' stroke-width='3'/>" +
          "</g>" +
          "<ellipse class='sea-wave' cx='800' cy='390' rx='980' ry='110' fill='#6aa0c0'/>" +
          "<ellipse class='sea-wave delay' cx='800' cy='460' rx='980' ry='86' fill='#4f86a8'/>" +
          "<rect x='0' y='530' width='1600' height='370' fill='#d8c09a'/>" +
          "<rect x='0' y='500' width='1600' height='42' fill='#c4b08a'/>" +
          "<rect x='0' y='492' width='1600' height='16' fill='#b9a07a'/>" +
          "<g fill='#b39a78' opacity='.55'>" +
          "<rect x='40' y='508' width='70' height='22'/><rect x='130' y='508' width='70' height='22'/>" +
          "<rect x='220' y='508' width='70' height='22'/><rect x='310' y='508' width='70' height='22'/>" +
          "<rect x='400' y='508' width='70' height='22'/><rect x='490' y='508' width='70' height='22'/>" +
          "<rect x='580' y='508' width='70' height='22'/><rect x='670' y='508' width='70' height='22'/>" +
          "<rect x='760' y='508' width='70' height='22'/><rect x='850' y='508' width='70' height='22'/>" +
          "<rect x='940' y='508' width='70' height='22'/><rect x='1030' y='508' width='70' height='22'/>" +
          "<rect x='1120' y='508' width='70' height='22'/><rect x='1210' y='508' width='70' height='22'/>" +
          "</g>" +
          "<ellipse cx='700' cy='468' rx='46' ry='8' fill='#fff6ea' opacity='.5'/>" +
          "<ellipse cx='900' cy='478' rx='38' ry='7' fill='#fff6ea' opacity='.4'/>" +
          "<path d='M620 470 q50 -16 100 0' fill='none' stroke='#fff6ea' stroke-width='5' opacity='.55'/>" +
          "<rect x='742' y='400' width='196' height='86' rx='8' fill='#fff6ea'/>" +
          "<path d='M742 400 l98 -44 l98 44z' fill='#f2d27a'/>" +
          "<text x='840' y='436' text-anchor='middle' font-size='16' fill='#8a5a4a' font-family='sans-serif'>贝壳</text>" +
          "<ellipse cx='792' cy='460' rx='16' ry='10' fill='#f4e2c8' stroke='#d9a074' stroke-width='2'/>" +
          "<ellipse cx='840' cy='464' rx='14' ry='9' fill='#ffeede' stroke='#e0b48a' stroke-width='2'/>" +
          "<ellipse cx='884' cy='458' rx='18' ry='11' fill='#f4e2c8' stroke='#d9a074' stroke-width='2'/>" +
          "<ellipse cx='822' cy='446' rx='12' ry='16' fill='#f4e2c8' stroke='#c9a07a' stroke-width='2'/>" +
          "<path d='M822 430 q8 8 0 18' fill='none' stroke='#d9a074' stroke-width='2'/>" +
          "<g opacity='.55'>" +
          "<ellipse cx='668' cy='548' rx='14' ry='18' fill='#ffe4d6'/>" +
          "<path d='M654 564 h28 l6 46 h-40 z' fill='#8aa0b4'/>" +
          "<ellipse cx='948' cy='552' rx='13' ry='16' fill='#f6d2c4'/>" +
          "<path d='M936 566 h24 l6 42 h-36 z' fill='#c9896a'/>" +
          "</g>" +
          "<path d='M590 548 L650 492 L710 548 Z' fill='#b9a07a'/>" +
          "<path d='M900 552 L968 490 L1036 552 Z' fill='#c4b08a'/>" +
          "<path d='M618 590 L688 528 L758 590 Z' fill='#c9b08a'/>" +
          "<path d='M842 594 L912 530 L982 594 Z' fill='#b9a07a'/>" +
          "<rect x='590' y='548' width='430' height='150' fill='#cbb48e'/>" +
          "<rect x='590' y='536' width='430' height='16' fill='#b39a78'/>" +
          "<g fill='#a89070' opacity='.5'>" +
          "<rect x='606' y='564' width='78' height='24' rx='3'/>" +
          "<rect x='696' y='564' width='78' height='24' rx='3'/>" +
          "<rect x='786' y='564' width='78' height='24' rx='3'/>" +
          "<rect x='876' y='564' width='78' height='24' rx='3'/>" +
          "<rect x='650' y='598' width='78' height='24' rx='3'/>" +
          "<rect x='740' y='598' width='78' height='24' rx='3'/>" +
          "<rect x='830' y='598' width='78' height='24' rx='3'/>" +
          "</g>" +
          "<ellipse cx='700' cy='548' rx='54' ry='10' fill='#8fb0c0' opacity='.3'/>" +
          "<ellipse cx='910' cy='552' rx='60' ry='10' fill='#8fb0c0' opacity='.24'/>" +
          "<ellipse cx='760' cy='548' rx='10' ry='6' fill='#f4e2c8' stroke='#d9a074' stroke-width='2'/>" +
          "<ellipse cx='788' cy='554' rx='8' ry='5' fill='#ffeede' stroke='#e0b48a' stroke-width='2'/>" +
          tideStones +
          keptStone +
          heldPin +
          heldMark
      );
    },
    seaside_arrive: function (opts) {
      opts = opts || {};
      var flags = opts.flags || {};
      var g = sky("#8ec8ea", "#d7eef8", "#f6e2b8");
      var cardStall =
        flags.card === "buy"
          ? postcard(868, 548, -8)
          : "<rect x='772' y='500' width='132' height='78' rx='8' fill='#fff6ea'/>" +
            "<path d='M772 500 l66 -32 l66 32z' fill='#c7b0ea'/>" +
            "<text x='838' y='530' text-anchor='middle' font-size='14' fill='#8a5a4a' font-family='sans-serif'>明信片</text>" +
            postcard(790, 538, -12) +
            postcard(826, 542, 6) +
            postcard(860, 538, -4);
      return svg(
        "0 0 1600 900",
        "<defs>" +
          g.def +
          "</defs><rect width='1600' height='900' fill='url(#" +
          g.id +
          ")'/>" +
          "<circle cx='930' cy='148' r='46' fill='#ffe7a8' opacity='.85'/>" +
          "<circle cx='930' cy='148' r='78' fill='#ffe7a8' opacity='.16'/>" +
          "<g class='gull' opacity='.7'>" +
          "<path d='M700 168 q18 -12 36 0' fill='none' stroke='#6d7f90' stroke-width='3'/>" +
          "<path d='M860 146 q14 -10 28 0' fill='none' stroke='#6d7f90' stroke-width='3'/>" +
          "</g>" +
          "<ellipse class='sea-wave' cx='800' cy='418' rx='980' ry='92' fill='#6aa0c0'/>" +
          "<ellipse class='sea-wave delay' cx='800' cy='478' rx='980' ry='74' fill='#4f86a8'/>" +
          "<path d='M0 500 C 280 470, 520 520, 820 490 C 1120 460, 1360 510, 1600 486 L1600 560 L0 560 Z' fill='#d8c09a'/>" +
          "<rect x='0' y='548' width='1600' height='352' fill='#e8c99a'/>" +
          "<rect x='0' y='528' width='1600' height='28' fill='#d8b48a'/>" +
          "<rect x='612' y='228' width='300' height='250' rx='12' fill='#f4f8fc' stroke='#8aa0b4' stroke-width='8'/>" +
          "<rect x='612' y='228' width='300' height='30' fill='#d7e4ee'/>" +
          "<rect x='636' y='274' width='58' height='48' fill='#cfe4f4'/>" +
          "<rect x='708' y='274' width='58' height='48' fill='#cfe4f4'/>" +
          "<rect x='780' y='274' width='58' height='48' fill='#b7d4e8'/>" +
          "<rect x='852' y='274' width='40' height='48' fill='#cfe4f4'/>" +
          "<rect x='636' y='336' width='58' height='48' fill='#cfe4f4'/>" +
          "<rect x='708' y='336' width='58' height='48' fill='#b7d4e8'/>" +
          "<rect x='852' y='336' width='40' height='48' fill='#cfe4f4'/>" +
          "<rect x='724' y='400' width='76' height='78' fill='#6d7f90'/>" +
          "<rect x='738' y='414' width='48' height='16' rx='3' fill='#cfe4f4'/>" +
          "<rect x='628' y='468' width='22' height='40' fill='#8aa0b4'/>" +
          "<rect x='874' y='468' width='22' height='40' fill='#8aa0b4'/>" +
          "<rect x='648' y='188' width='228' height='42' rx='8' fill='#fff8ee' stroke='#d9a074' stroke-width='5'/>" +
          "<text x='762' y='216' text-anchor='middle' font-size='22' fill='#8a5a4a' font-family='sans-serif'>海边</text>" +
          "<rect x='628' y='500' width='132' height='78' rx='8' fill='#fff6ea'/>" +
          "<path d='M628 500 l66 -34 l66 34z' fill='#f4a0ae'/>" +
          "<text x='694' y='530' text-anchor='middle' font-size='15' fill='#8a5a4a' font-family='sans-serif'>纸扇</text>" +
          "<g class='fan-sway' transform='translate(656,568) scale(.46)'>" +
          uchiwa("#fff8ee", "#e07a8a") +
          "</g>" +
          "<g class='fan-sway delay' transform='translate(694,572) scale(.46)'>" +
          uchiwa("#ffeede", "#d9a074") +
          "</g>" +
          "<g class='fan-sway' transform='translate(732,568) scale(.46)'>" +
          uchiwa("#fff8ee", "#6aa0c0") +
          "</g>" +
          cardStall +
          "<path class='flag-sway' d='M930 548 l36 -68 h88 l36 68z' fill='#f4a0ae'/>" +
          "<path class='flag-sway delay' d='M1080 548 l32 -60 h80 l32 60z' fill='#f2d27a'/>" +
          "<path class='flag-sway' d='M1220 548 l28 -52 h70 l28 52z' fill='#9fd0b0'/>" +
          "<rect x='922' y='548' width='120' height='70' fill='#fff6ea'/>" +
          "<rect x='1074' y='548' width='110' height='70' fill='#fff6ea'/>" +
          "<rect x='1214' y='548' width='96' height='64' fill='#fff6ea'/>" +
          "<circle cx='980' cy='578' r='12' fill='#f0c36a'/>" +
          "<g opacity='.52'>" +
          "<ellipse cx='640' cy='620' rx='14' ry='18' fill='#ffe4d6'/>" +
          "<path d='M626 636 h28 l6 48 h-40 z' fill='#8aa0b4'/>" +
          "<ellipse cx='900' cy='618' rx='13' ry='16' fill='#f6d2c4'/>" +
          "<path d='M888 632 h24 l6 44 h-36 z' fill='#c9896a'/>" +
          "<ellipse cx='980' cy='622' rx='12' ry='15' fill='#ffe4d6'/>" +
          "<path d='M970 636 h22 l5 40 h-32 z' fill='#9fd0b0'/>" +
          "</g>" +
          "<ellipse cx='700' cy='700' rx='70' ry='12' fill='#8fb0c0' opacity='.28'/>" +
          "<ellipse cx='900' cy='730' rx='90' ry='12' fill='#8fb0c0' opacity='.22'/>"
      );
    },
    train_evening: function (opts) {
      opts = opts || {};
      var flags = opts.flags || {};
      var lights =
        "<g class='window-lights'>" +
        "<rect x='180' y='430' width='18' height='10' rx='2' fill='#ffe7a8' opacity='.85'/>" +
        "<rect x='260' y='448' width='14' height='8' rx='2' fill='#ffe7a8' opacity='.7'/>" +
        "<rect x='360' y='424' width='16' height='9' rx='2' fill='#fff6c8' opacity='.8'/>" +
        "<rect x='500' y='440' width='12' height='8' rx='2' fill='#ffe7a8' opacity='.65'/>" +
        "<rect x='900' y='436' width='16' height='9' rx='2' fill='#ffe7a8' opacity='.8'/>" +
        "<rect x='1020' y='450' width='12' height='8' rx='2' fill='#fff6c8' opacity='.7'/>" +
        "<rect x='1280' y='428' width='18' height='10' rx='2' fill='#ffe7a8' opacity='.85'/>" +
        "<rect x='1380' y='446' width='14' height='8' rx='2' fill='#ffe7a8' opacity='.7'/>" +
        "</g>";
      var extras = "";
      if (flags.seat === "water") {
        extras +=
          "<rect x='868' y='448' width='22' height='40' rx='6' fill='#d7e6f2' stroke='#8aa0b4' stroke-width='3'/>" +
          "<rect x='898' y='452' width='22' height='36' rx='6' fill='#d7e6f2' stroke='#8aa0b4' stroke-width='3'/>";
      }
      if (flags.corn === "eat") {
        extras +=
          "<rect x='930' y='468' width='54' height='10' rx='4' fill='#e8b45a'/>" +
          "<ellipse cx='984' cy='472' rx='10' ry='6' fill='#c9843a'/>";
      }
      if (flags.squid === "eat") {
        extras +=
          "<g transform='translate(812,458) rotate(-8) scale(1.05)'>" +
          squidskewer() +
          "</g>";
      }
      if (flags.close === "caramel") {
        extras +=
          "<ellipse cx='700' cy='468' rx='28' ry='12' fill='#fff6ea'/>" +
          "<ellipse cx='700' cy='458' rx='18' ry='10' fill='#f0c36a'/>" +
          "<ellipse cx='700' cy='452' rx='16' ry='4' fill='#c9843a'/>";
      }
      if (flags.close === "photo") {
        extras +=
          "<rect x='680' y='438' width='36' height='52' rx='6' fill='#4a3d38'/>" +
          "<rect x='686' y='446' width='24' height='32' rx='2' fill='#f2a888'/>";
      }
      if (flags.clip === "on") {
        extras +=
          "<ellipse cx='848' cy='448' rx='12' ry='8' fill='#f4e2c8' stroke='#d9a074' stroke-width='2'/>" +
          "<circle cx='848' cy='448' r='2.2' fill='#e07a8a'/>";
      }
      if (flags.fan === "buy") {
        extras +=
          "<g transform='translate(1024,462) rotate(-20) scale(.58)'>" +
          uchiwa("#fff6ea", "#e07a8a") +
          "</g>";
      }
      if (flags.card === "buy") {
        extras += postcard(948, 438, -10);
      }
      if (flags.lemon === "share") {
        extras +=
          "<rect x='978' y='448' width='16' height='26' rx='4' fill='#f7e7a0' stroke='#d9a074' stroke-width='2'/>";
      }
      if (flags.pin === "buy") {
        extras +=
          "<g transform='translate(1008,448)'><g class='pin-spin'>" +
          pinwheel("#f4a0ae", "#f2d27a") +
          "</g></g>";
      }
      if (flags.hat === "buy") {
        extras +=
          "<g transform='translate(1068,456) rotate(-10) scale(.42)'>" +
          sunhat(false) +
          "</g>";
      }
      if (flags.cloth === "buy") {
        extras += "<g transform='translate(1096,432) rotate(8) scale(.88)'>" + hanky("#fff8ee") + "</g>";
      }
      if (flags.chime === "buy") {
        extras +=
          "<g transform='translate(1148,418)'><g class='chime-sway'>" + windchime() + "</g></g>";
      }
      if (flags.bag === "buy") {
        extras += "<g transform='translate(1068,432) rotate(-6) scale(.9)'>" + tote("#f4e2c8") + "</g>";
      }
      if (flags.mark === "buy") {
        extras += "<g transform='translate(1124,428) rotate(-8) scale(1.05)'>" + bookmark("#fff8ee") + "</g>";
      }
      if (flags.stone === "keep") {
        extras += "<g transform='translate(1168,448) scale(1.28)'>" + pebble("#d8c09a") + "</g>";
      }
      if (flags.boat === "keep") {
        extras +=
          "<g transform='translate(1204,448) rotate(-10) scale(1.08)'>" +
          paperboat("#fff8ee") +
          "</g>";
      }
      if (flags.lantern === "buy") {
        extras +=
          "<g transform='translate(1248,428)'><g class='lantern-glow'>" +
          paperlantern(true) +
          "</g></g>";
      }
      return svg(
        "0 0 1600 900",
        "<rect width='1600' height='900' fill='#3f4d63'/>" +
          "<rect x='80' y='80' width='1440' height='740' rx='24' fill='#f3e6d4'/>" +
          "<rect x='140' y='140' width='620' height='360' rx='12' fill='#f2a888'/>" +
          "<rect x='840' y='140' width='620' height='360' rx='12' fill='#e89478'/>" +
          "<circle cx='1180' cy='250' r='46' fill='#ffe1a0'/>" +
          "<ellipse cx='1180' cy='430' rx='80' ry='18' fill='#c45b6a' opacity='.18'/>" +
          lights +
          "<g opacity='.38'>" +
          "<ellipse cx='430' cy='300' rx='34' ry='42' fill='#ffe4d6'/>" +
          "<ellipse cx='530' cy='304' rx='32' ry='40' fill='#f6d2c4'/>" +
          "<path d='M396 276 C 404 236, 456 232, 464 276' fill='#f0b4c8'/>" +
          "<path d='M500 280 C 508 246, 552 244, 560 280' fill='#4a3d38'/>" +
          "<path d='M400 338 h60 l10 70 h-80 z' fill='#fff6ee'/>" +
          "<path d='M504 342 h56 l10 66 h-76 z' fill='#d9c4b0'/>" +
          "<ellipse cx='1088' cy='308' rx='30' ry='38' fill='#ffe4d6'/>" +
          "<ellipse cx='1176' cy='312' rx='28' ry='36' fill='#f6d2c4'/>" +
          "<path d='M1058 286 C 1066 250, 1110 248, 1118 286' fill='#f0b4c8'/>" +
          "<path d='M1150 290 C 1158 258, 1196 256, 1204 290' fill='#4a3d38'/>" +
          "</g>" +
          "<rect x='140' y='430' width='1320' height='18' rx='4' fill='#c9a888'/>" +
          extras +
          "<rect x='140' y='442' width='1320' height='10' rx='3' fill='#c4a07e'/>" +
          "<rect x='140' y='560' width='1320' height='180' rx='16' fill='#d9b48a'/>" +
          "<rect x='200' y='600' width='280' height='100' rx='12' fill='#c9896a'/>" +
          "<rect x='1120' y='600' width='280' height='100' rx='12' fill='#c9896a'/>" +
          "<rect x='700' y='40' width='200' height='28' rx='8' fill='#8aa0b4'/>" +
          "<rect x='760' y='612' width='80' height='54' rx='6' fill='#fff8ee' stroke='#e0b48a'/>" +
          "<circle cx='800' cy='636' r='10' fill='none' stroke='#e07a8a' stroke-width='3'/>"
      );
    },
    platform_evening: function () {
      var g = sky("#f2a07a", "#e8b090", "#7a96b0");
      return svg(
        "0 0 1600 900",
        "<defs>" +
          g.def +
          "</defs><rect width='1600' height='900' fill='url(#" +
          g.id +
          ")'/>" +
          "<circle cx='1240' cy='210' r='62' fill='#ffe1a0'/>" +
          "<circle cx='1240' cy='210' r='96' fill='#ffe1a0' opacity='.18'/>" +
          "<ellipse cx='800' cy='470' rx='940' ry='80' fill='#6f97b0'/>" +
          "<ellipse cx='1240' cy='500' rx='60' ry='12' fill='#ffe1a0' opacity='.3'/>" +
          "<rect x='0' y='540' width='1600' height='360' fill='#cfc3b4'/>" +
          "<rect x='0' y='520' width='1600' height='28' fill='#efe4d4'/>" +
          "<rect x='80' y='200' width='1440' height='24' fill='#8aa0b4'/>" +
          "<rect x='140' y='224' width='16' height='300' fill='#8aa0b4'/>" +
          "<rect x='1444' y='224' width='16' height='300' fill='#8aa0b4'/>" +
          "<rect x='240' y='280' width='500' height='160' rx='12' fill='#f7efe4' stroke='#8aa0b4' stroke-width='8'/>" +
          "<rect x='860' y='280' width='500' height='160' rx='12' fill='#f7efe4' stroke='#8aa0b4' stroke-width='8'/>" +
          "<rect x='270' y='308' width='70' height='44' fill='#f2c2a0'/>" +
          "<rect x='890' y='308' width='70' height='44' fill='#f2c2a0'/>" +
          "<rect x='680' y='168' width='240' height='64' rx='8' fill='#fff8ee' stroke='#d9a074' stroke-width='5'/>" +
          "<text x='800' y='210' text-anchor='middle' font-size='26' fill='#8a5a4a' font-family='sans-serif'>回程</text>" +
          "<rect x='80' y='500' width='70' height='80' rx='6' fill='#f4a0ae'/>" +
          "<circle cx='260' cy='500' r='7' fill='#ffe7a8'/>" +
          "<circle cx='420' cy='492' r='7' fill='#ffe7a8'/>" +
          "<circle cx='1180' cy='496' r='7' fill='#ffe7a8'/>" +
          "<rect x='1488' y='468' width='42' height='72' rx='6' fill='#d7e6f2' stroke='#8aa0b4' stroke-width='4'/>" +
          "<g opacity='.52'>" +
          "<ellipse cx='340' cy='500' rx='15' ry='18' fill='#ffe4d6'/>" +
          "<path d='M326 516 h28 l7 58 h-42 z' fill='#c9896a'/>" +
          "<rect x='352' y='528' width='22' height='28' rx='4' fill='#fff6ea'/>" +
          "<circle cx='368' cy='522' r='8' fill='#f2d27a'/>" +
          "<ellipse cx='1188' cy='504' rx='14' ry='17' fill='#f6d2c4'/>" +
          "<path d='M1176 520 h26 l6 54 h-38 z' fill='#8aa0b4'/>" +
          "</g>" +
          "<rect x='560' y='548' width='70' height='18' rx='3' fill='#b98462'/>" +
          "<rect x='572' y='530' width='46' height='18' rx='3' fill='#c9a07a'/>" +
          "<circle cx='1540' cy='430' r='8' fill='#ffe7a8' opacity='.8'/>"
      );
    },
    room_night: function (opts) {
      opts = opts || {};
      var flags = opts.flags || {};
      var extras = "";
      if (flags.close === "caramel") {
        extras +=
          "<ellipse cx='560' cy='548' rx='34' ry='12' fill='#d9c4b0'/>" +
          "<ellipse cx='560' cy='534' rx='22' ry='12' fill='#f0c36a'/>" +
          "<ellipse cx='560' cy='528' rx='18' ry='4' fill='#c9843a'/>";
      }
      if (flags.close === "photo") {
        extras +=
          "<rect x='548' y='508' width='52' height='40' rx='4' fill='#fff6ea' stroke='#e2b48a' stroke-width='3'/>" +
          "<rect x='556' y='514' width='36' height='22' fill='#f2a888'/>";
      }
      if (flags.clip === "on") {
        extras +=
          "<ellipse cx='620' cy='536' rx='12' ry='8' fill='#f4e2c8' stroke='#d9a074' stroke-width='2'/>" +
          "<circle cx='620' cy='536' r='2.2' fill='#e07a8a'/>";
      }
      if (flags.seat === "water") {
        extras +=
          "<rect x='640' y='512' width='18' height='34' rx='5' fill='#d7e6f2' stroke='#8aa0b4' stroke-width='2'/>" +
          "<rect x='664' y='516' width='18' height='30' rx='5' fill='#d7e6f2' stroke='#8aa0b4' stroke-width='2'/>";
      }
      if (flags.corn === "eat") {
        extras += "<rect x='600' y='552' width='40' height='8' rx='3' fill='#e8b45a'/>";
      }
      if (flags.squid === "eat") {
        extras +=
          "<g transform='translate(648,548) rotate(-10) scale(.92)'>" +
          squidskewer() +
          "</g>";
      }
      if (flags.fan === "buy") {
        extras +=
          "<g transform='translate(700,540) rotate(-18) scale(.52)'>" +
          uchiwa("#fff6ea", "#e07a8a") +
          "</g>";
      }
      if (flags.card === "buy") {
        extras += postcard(668, 512, 8);
      }
      if (flags.lemon === "share") {
        extras +=
          "<rect x='688' y='524' width='16' height='26' rx='4' fill='#f7e7a0' stroke='#d9a074' stroke-width='2'/>";
      }
      if (flags.pin === "buy") {
        extras +=
          "<g transform='translate(736,528)'><g class='pin-spin'>" +
          pinwheel("#f4a0ae", "#f2d27a") +
          "</g></g>";
      }
      if (flags.hat === "buy") {
        extras +=
          "<g transform='translate(768,536) rotate(-8) scale(.4)'>" +
          sunhat(false) +
          "</g>";
      }
      if (flags.cloth === "buy") {
        extras += "<g transform='translate(792,512) rotate(6) scale(.9)'>" + hanky("#fff8ee") + "</g>";
      }
      if (flags.chime === "buy") {
        extras +=
          "<g transform='translate(848,468)'><g class='chime-sway'>" + windchime() + "</g></g>";
      }
      if (flags.bag === "buy") {
        extras += "<g transform='translate(812,508) rotate(-8) scale(.92)'>" + tote("#f4e2c8") + "</g>";
      }
      if (flags.mark === "buy") {
        extras += "<g transform='translate(868,500) rotate(-8) scale(1.08)'>" + bookmark("#fff8ee") + "</g>";
      }
      if (flags.stone === "keep") {
        extras += "<g transform='translate(900,548) scale(1.32)'>" + pebble("#d8c09a") + "</g>";
      }
      if (flags.boat === "keep") {
        extras +=
          "<g transform='translate(936,536) rotate(-8) scale(1.12)'>" +
          paperboat("#fff8ee") +
          "</g>";
      }
      if (flags.lantern === "buy") {
        extras +=
          "<g transform='translate(972,518)'><g class='lantern-glow'>" +
          paperlantern(false) +
          "</g></g>";
      }
      return svg(
        "0 0 1600 900",
        "<rect width='1600' height='900' fill='#2c3144'/>" +
          "<rect x='980' y='80' width='460' height='420' rx='8' fill='#1c2740' stroke='#d9c4a4' stroke-width='18'/>" +
          "<circle cx='1280' cy='180' r='28' fill='#f4e2b0'/>" +
          "<circle cx='1180' cy='220' r='3' fill='#f4e2b0'/>" +
          "<circle cx='1340' cy='260' r='2' fill='#f4e2b0'/>" +
          "<circle class='lamp-glow' cx='1188' cy='168' r='4' fill='#ffe7a8'/>" +
          "<circle class='lamp-glow delay' cx='1360' cy='210' r='3' fill='#ffe7a8'/>" +
          "<rect x='0' y='620' width='1600' height='280' fill='#4a3d38'/>" +
          "<rect x='160' y='430' width='520' height='210' rx='16' fill='#6a5348'/>" +
          "<rect x='720' y='500' width='160' height='140' rx='10' fill='#8a5a48'/>" +
          "<circle class='lamp-glow' cx='800' cy='470' r='36' fill='#ffe7a8' opacity='.85'/>" +
          "<circle cx='800' cy='470' r='70' fill='#ffe7a8' opacity='.16'/>" +
          extras +
          "<rect x='1240' y='500' width='90' height='60' rx='6' fill='#f4e6d0'/>" +
          "<circle cx='1284' cy='528' r='10' fill='none' stroke='#e07a8a' stroke-width='4'/>" +
          "<rect x='300' y='250' width='70' height='90' rx='6' fill='#f4e6d0' stroke='#d9c4a4'/>" +
          "<ellipse cx='430' cy='560' rx='28' ry='10' fill='#d9c4b0'/>" +
          "<ellipse cx='500' cy='560' rx='28' ry='10' fill='#d9c4b0'/>" +
          "<rect x='414' y='528' width='32' height='28' rx='8' fill='#f4e6d0'/>" +
          "<rect x='484' y='528' width='32' height='28' rx='8' fill='#f4e6d0'/>"
      );
    }
  };

  var CGS = {
    empty: function () {
      var g = sky("#2c3144", "#3a3348", "#4a3d38");
      return svg(
        "0 0 1600 900",
        "<defs>" +
          g.def +
          "</defs><rect width='1600' height='900' fill='url(#" +
          g.id +
          ")'/>" +
          "<circle cx='1280' cy='150' r='34' fill='#f4e2b0'/>" +
          "<circle cx='1188' cy='188' r='3' fill='#f4e2b0'/>" +
          "<rect x='0' y='700' width='1600' height='200' fill='#4a3d38'/>" +
          "<rect x='360' y='160' width='880' height='520' rx='18' fill='#fff6ea' stroke='#e2b48a' stroke-width='10'/>" +
          "<rect x='420' y='220' width='90' height='90' rx='10' fill='#ffeede'/>" +
          "<rect x='530' y='220' width='90' height='90' rx='10' fill='#ffeede'/>" +
          "<rect x='640' y='220' width='90' height='90' rx='10' fill='#ffeede'/>" +
          "<rect x='750' y='220' width='90' height='90' rx='10' fill='#fff4c8' stroke='#e07a8a' stroke-width='6'/>" +
          "<circle cx='795' cy='262' r='16' fill='none' stroke='#e07a8a' stroke-width='5'/>" +
          "<path d='M786 278 l8 12 16 -18' fill='none' stroke='#e07a8a' stroke-width='4'/>" +
          "<rect x='860' y='220' width='90' height='90' rx='10' fill='#ffeede'/>" +
          "<rect x='970' y='220' width='90' height='90' rx='10' fill='#ffeede'/>" +
          "<rect x='1080' y='220' width='90' height='90' rx='10' fill='#ffeede'/>" +
          "<rect x='420' y='340' width='90' height='90' rx='10' fill='#ffeede'/>" +
          "<rect x='530' y='340' width='90' height='90' rx='10' fill='#ffeede'/>" +
          "<rect x='640' y='340' width='90' height='90' rx='10' fill='#ffeede'/>" +
          "<rect x='750' y='340' width='90' height='90' rx='10' fill='#ffeede'/>" +
          "<rect x='860' y='340' width='90' height='90' rx='10' fill='#ffeede'/>" +
          "<rect x='970' y='340' width='90' height='90' rx='10' fill='#ffeede'/>" +
          "<rect x='1080' y='340' width='90' height='90' rx='10' fill='#ffeede'/>" +
          "<rect x='420' y='460' width='90' height='90' rx='10' fill='#ffeede'/>" +
          "<rect x='530' y='460' width='90' height='90' rx='10' fill='#ffeede'/>" +
          "<rect x='640' y='460' width='90' height='90' rx='10' fill='#ffeede'/>" +
          "<text x='800' y='610' text-anchor='middle' font-size='28' fill='#8a5a4a' font-family='sans-serif'>格子还空着。这样就好。</text>" +
          "<circle cx='800' cy='760' r='46' fill='#ffe7a8' opacity='.85'/>" +
          "<circle cx='800' cy='760' r='78' fill='#ffe7a8' opacity='.16'/>" +
          "<ellipse cx='560' cy='748' rx='34' ry='12' fill='#d9c4b0'/>" +
          "<ellipse cx='1040' cy='748' rx='34' ry='12' fill='#d9c4b0'/>" +
          "<rect x='542' y='712' width='36' height='30' rx='8' fill='#f4e6d0'/>" +
          "<rect x='1022' y='712' width='36' height='30' rx='8' fill='#f4e6d0'/>"
      );
    },
    caramel: function () {
      var g = sky("#f2a07a", "#f0c08a", "#7ea0b8");
      return svg(
        "0 0 1600 900",
        "<defs>" +
          g.def +
          "</defs><rect width='1600' height='900' fill='url(#" +
          g.id +
          ")'/>" +
          "<circle cx='1180' cy='200' r='64' fill='#ffe1a0'/>" +
          "<ellipse cx='800' cy='500' rx='900' ry='80' fill='#6f97b0'/>" +
          "<rect x='0' y='620' width='1600' height='280' fill='#d8b48a'/>" +
          "<ellipse cx='800' cy='640' rx='520' ry='70' fill='#c9a07a'/>" +
          "<ellipse cx='620' cy='560' rx='130' ry='38' fill='#fff6ea'/>" +
          "<ellipse cx='980' cy='560' rx='130' ry='38' fill='#fff6ea'/>" +
          "<ellipse cx='620' cy='528' rx='82' ry='50' fill='#f0c36a'/>" +
          "<ellipse cx='980' cy='528' rx='82' ry='50' fill='#f0c36a'/>" +
          "<ellipse cx='620' cy='504' rx='74' ry='18' fill='#c9843a'/>" +
          "<ellipse cx='980' cy='504' rx='74' ry='18' fill='#c9843a'/>" +
          "<ellipse cx='640' cy='498' rx='18' ry='8' fill='#e8b45a' opacity='.7'/>" +
          "<rect x='700' y='500' width='18' height='96' rx='6' fill='#d9a074'/>" +
          "<rect x='880' y='500' width='18' height='96' rx='6' fill='#d9a074'/>" +
          "<rect x='742' y='690' width='116' height='70' rx='8' fill='#fff8ee' stroke='#e0b48a'/>" +
          "<circle cx='800' cy='722' r='12' fill='none' stroke='#e07a8a' stroke-width='4'/>" +
          "<path d='M788 722 h24' stroke='#e07a8a' stroke-width='3'/>"
      );
    },
    photo: function () {
      return svg(
        "0 0 1600 900",
        "<rect width='1600' height='900' fill='#3a3348'/>" +
          "<rect x='250' y='620' width='220' height='140' rx='10' fill='#fff6ea' stroke='#e2b48a' stroke-width='8'/>" +
          "<circle cx='360' cy='680' r='16' fill='none' stroke='#e07a8a' stroke-width='4'/>" +
          "<rect x='470' y='90' width='660' height='700' rx='12' fill='#fff8ee' stroke='#e2b48a' stroke-width='10'/>" +
          "<rect x='520' y='140' width='560' height='500' fill='#f2a888'/>" +
          "<circle cx='980' cy='220' r='36' fill='#ffe1a0'/>" +
          "<ellipse cx='800' cy='470' rx='260' ry='46' fill='#6f97b0'/>" +
          "<rect x='520' y='500' width='560' height='140' fill='#d8b48a'/>" +
          "<ellipse cx='710' cy='360' rx='42' ry='52' fill='#ffe4d6'/>" +
          "<ellipse cx='890' cy='364' rx='40' ry='50' fill='#f6d2c4'/>" +
          "<path d='M668 330 C 676 282, 744 276, 752 330' fill='#f0b4c8'/>" +
          "<path d='M854 336 C 862 294, 918 290, 926 336' fill='#4a3d38'/>" +
          "<circle cx='748' cy='292' r='7' fill='none' stroke='#c43d55' stroke-width='3'/>" +
          "<path d='M668 400 h84 l16 130 h-116 z' fill='#fff6ee'/>" +
          "<path d='M854 404 h76 l14 126 h-104 z' fill='#d9c4b0'/>" +
          "<path d='M688 378 q22 14 44 0' fill='none' stroke='#c45b6a' stroke-width='5'/>" +
          "<path d='M870 380 q20 14 40 0' fill='none' stroke='#c45b6a' stroke-width='5'/>" +
          "<circle cx='692' cy='352' r='4' fill='#5a3a32'/>" +
          "<circle cx='728' cy='352' r='4' fill='#5a3a32'/>" +
          "<circle cx='874' cy='356' r='4' fill='#5a3a32'/>" +
          "<circle cx='908' cy='356' r='4' fill='#5a3a32'/>" +
          "<rect x='620' y='680' width='360' height='18' rx='6' fill='#e2b48a'/>" +
          "<text x='800' y='740' text-anchor='middle' font-size='26' fill='#8a5a4a' font-family='sans-serif'>不用倒数</text>"
      );
    },
    stay: function () {
      var g = sky("#f2a07a", "#c9a0b8", "#5d6f8a");
      return svg(
        "0 0 1600 900",
        "<defs>" +
          g.def +
          "</defs><rect width='1600' height='900' fill='url(#" +
          g.id +
          ")'/>" +
          "<circle cx='300' cy='180' r='8' fill='#ffe7a8'/>" +
          "<circle cx='420' cy='140' r='5' fill='#ffe7a8'/>" +
          "<circle cx='980' cy='160' r='4' fill='#ffe7a8'/>" +
          "<circle cx='1180' cy='200' r='40' fill='#ffe1a0' opacity='.7'/>" +
          "<ellipse cx='800' cy='500' rx='900' ry='90' fill='#5d7f98'/>" +
          "<rect x='0' y='600' width='1600' height='300' fill='#c9a07a'/>" +
          "<rect x='500' y='548' width='600' height='28' rx='8' fill='#b98462'/>" +
          "<ellipse cx='700' cy='528' rx='40' ry='52' fill='#ffe4d6'/>" +
          "<ellipse cx='900' cy='528' rx='40' ry='52' fill='#f6d2c4'/>" +
          "<path d='M660 500 C 668 448, 732 444, 740 500' fill='#f0b4c8'/>" +
          "<path d='M868 504 C 876 458, 924 456, 932 504' fill='#4a3d38'/>" +
          "<path d='M668 568 h64 l10 70 h-84 z' fill='#fff6ee'/>" +
          "<path d='M872 572 h56 l10 66 h-76 z' fill='#d9c4b0'/>" +
          "<rect x='742' y='600' width='116' height='78' rx='8' fill='#fff8ee' stroke='#e0b48a'/>" +
          "<circle cx='800' cy='636' r='12' fill='none' stroke='#e07a8a' stroke-width='4'/>" +
          "<ellipse cx='800' cy='820' rx='220' ry='18' fill='#b98462' opacity='.35'/>"
      );
    }
  };

  function eyes(kind) {
    if (kind === "closed") {
      return (
        "<path d='M164 252 q18 -12 36 0' fill='none' stroke='#5a3a32' stroke-width='6' stroke-linecap='round'/>" +
        "<path d='M240 252 q18 -12 36 0' fill='none' stroke='#5a3a32' stroke-width='6' stroke-linecap='round'/>"
      );
    }
    if (kind === "wide") {
      return (
        "<ellipse cx='182' cy='250' rx='16' ry='22' fill='#fff'/>" +
        "<ellipse cx='258' cy='250' rx='16' ry='22' fill='#fff'/>" +
        "<circle cx='184' cy='254' r='10' fill='#c45b78'/>" +
        "<circle cx='260' cy='254' r='10' fill='#c45b78'/>" +
        "<circle cx='184' cy='254' r='5' fill='#d4922e'/>" +
        "<circle cx='260' cy='254' r='5' fill='#d4922e'/>" +
        "<circle cx='188' cy='248' r='3.5' fill='#fff'/>" +
        "<circle cx='264' cy='248' r='3.5' fill='#fff'/>"
      );
    }
    if (kind === "half") {
      return (
        "<ellipse cx='182' cy='252' rx='14' ry='16' fill='#fff'/>" +
        "<ellipse cx='258' cy='252' rx='14' ry='16' fill='#fff'/>" +
        "<circle cx='184' cy='256' r='8' fill='#c45b78'/>" +
        "<circle cx='260' cy='256' r='8' fill='#c45b78'/>" +
        "<circle cx='184' cy='256' r='3.8' fill='#d4922e'/>" +
        "<circle cx='260' cy='256' r='3.8' fill='#d4922e'/>" +
        "<circle cx='188' cy='251' r='2.6' fill='#fff'/>" +
        "<circle cx='264' cy='251' r='2.6' fill='#fff'/>" +
        "<path d='M166 246 q16 -12 32 0' fill='#ffe4d6'/>" +
        "<path d='M242 246 q16 -12 32 0' fill='#ffe4d6'/>" +
        "<path d='M166 246 q16 -10 32 0' fill='none' stroke='#5a3a32' stroke-width='4' stroke-linecap='round'/>" +
        "<path d='M242 246 q16 -10 32 0' fill='none' stroke='#5a3a32' stroke-width='4' stroke-linecap='round'/>"
      );
    }
    if (kind === "side") {
      return (
        "<ellipse cx='182' cy='250' rx='14' ry='18' fill='#fff'/>" +
        "<ellipse cx='258' cy='250' rx='14' ry='18' fill='#fff'/>" +
        "<circle cx='188' cy='254' r='8' fill='#c45b78'/>" +
        "<circle cx='264' cy='254' r='8' fill='#c45b78'/>" +
        "<circle cx='188' cy='254' r='4' fill='#d4922e'/>" +
        "<circle cx='264' cy='254' r='4' fill='#d4922e'/>" +
        "<circle cx='191' cy='249' r='3' fill='#fff'/>" +
        "<circle cx='267' cy='249' r='3' fill='#fff'/>"
      );
    }
    return (
      "<ellipse cx='182' cy='250' rx='14' ry='18' fill='#fff'/>" +
      "<ellipse cx='258' cy='250' rx='14' ry='18' fill='#fff'/>" +
      "<circle cx='184' cy='254' r='9' fill='#c45b78'/>" +
      "<circle cx='260' cy='254' r='9' fill='#c45b78'/>" +
      "<circle cx='184' cy='254' r='4.4' fill='#d4922e'/>" +
      "<circle cx='260' cy='254' r='4.4' fill='#d4922e'/>" +
      "<circle cx='188' cy='248' r='3.2' fill='#fff'/>" +
      "<circle cx='264' cy='248' r='3.2' fill='#fff'/>"
    );
  }

  function brows(kind) {
    if (kind === "angry") {
      return (
        "<path d='M162 220 l32 8' stroke='#8a5a4a' stroke-width='5' stroke-linecap='round'/>" +
        "<path d='M278 220 l-32 8' stroke='#8a5a4a' stroke-width='5' stroke-linecap='round'/>"
      );
    }
    if (kind === "sad") {
      return (
        "<path d='M164 226 l30 -7' stroke='#8a5a4a' stroke-width='5' stroke-linecap='round'/>" +
        "<path d='M276 226 l-30 -7' stroke='#8a5a4a' stroke-width='5' stroke-linecap='round'/>"
      );
    }
    if (kind === "up") {
      return (
        "<path d='M162 220 q16 -10 34 0' fill='none' stroke='#8a5a4a' stroke-width='5' stroke-linecap='round'/>" +
        "<path d='M244 214 q16 -12 34 2' fill='none' stroke='#8a5a4a' stroke-width='5' stroke-linecap='round'/>"
      );
    }
    return (
      "<path d='M162 224 q16 -7 34 0' fill='none' stroke='#8a5a4a' stroke-width='5' stroke-linecap='round'/>" +
      "<path d='M244 224 q16 -7 34 0' fill='none' stroke='#8a5a4a' stroke-width='5' stroke-linecap='round'/>"
    );
  }

  function mouth(kind) {
    if (kind === "open") return "<ellipse cx='220' cy='314' rx='14' ry='16' fill='#d46a78'/>";
    if (kind === "grin") {
      return (
        "<path d='M194 306 q26 24 52 0' fill='#d46a78'/>" +
        "<path d='M232 318 l4 8' stroke='#fff6ea' stroke-width='3' stroke-linecap='round'/>"
      );
    }
    if (kind === "pout") return "<path d='M202 318 q18 -14 36 0' fill='none' stroke='#c45b6a' stroke-width='6' stroke-linecap='round'/>";
    if (kind === "small") return "<path d='M206 314 q14 8 28 0' fill='none' stroke='#c45b6a' stroke-width='5' stroke-linecap='round'/>";
    if (kind === "o") return "<ellipse cx='220' cy='314' rx='9' ry='11' fill='#d46a78'/>";
    if (kind === "wavy") return "<path d='M200 314 q10 -8 20 0 q10 8 20 0' fill='none' stroke='#c45b6a' stroke-width='5' stroke-linecap='round'/>";
    return "<path d='M198 308 q22 16 44 0' fill='none' stroke='#c45b6a' stroke-width='6' stroke-linecap='round'/>";
  }

  var EXPRESSIONS = {
    smile: { eye: "normal", brow: "normal", mouth: "smile", blush: 0.28 },
    proud: { eye: "half", brow: "up", mouth: "grin", blush: 0.22 },
    pout: { eye: "normal", brow: "angry", mouth: "pout", blush: 0.38 },
    shy: { eye: "side", brow: "sad", mouth: "small", blush: 0.72 },
    surprised: { eye: "wide", brow: "up", mouth: "o", blush: 0.22 },
    gentle: { eye: "normal", brow: "normal", mouth: "small", blush: 0.38 },
    tease: { eye: "half", brow: "up", mouth: "smile", blush: 0.28 },
    flustered: { eye: "wide", brow: "sad", mouth: "wavy", blush: 0.78 },
    think: { eye: "side", brow: "normal", mouth: "small", blush: 0.22 },
    excited: { eye: "wide", brow: "up", mouth: "open", blush: 0.32 },
    look: { eye: "side", brow: "normal", mouth: "small", blush: 0.42 },
    laugh: { eye: "closed", brow: "up", mouth: "grin", blush: 0.36 },
    soft: { eye: "half", brow: "normal", mouth: "small", blush: 0.48 }
  };

  function momo(expr, opts) {
    opts = opts || {};
    var e = EXPRESSIONS[expr] || EXPRESSIONS.smile;
    var wet = !!opts.wet;
    var dusk = !!opts.dusk;
    var hair = wet ? "#d89aaa" : "#f0b4c8";
    var hairLite = wet ? "#e4b0be" : "#f6c4d4";
    var ahoge = wet
      ? "<path d='M214 118 q6 -16 16 -4 q-4 12 -14 14' fill='" + hair + "'/>"
      : "<path d='M214 108 q10 -28 22 -6 q-6 14 -18 16' fill='" + hair + "'/>";
    var drops = wet
      ? "<circle cx='168' cy='210' r='5.2' fill='#f4fbff' opacity='.95'/>" +
        "<circle cx='268' cy='198' r='4.6' fill='#f4fbff' opacity='.92'/>" +
        "<circle cx='150' cy='300' r='4.2' fill='#e8f3fb' opacity='.88'/>" +
        "<circle cx='166' cy='208' r='1.7' fill='#ffffff' opacity='.9'/>" +
        "<path d='M176 268 q4 16 0 26' fill='none' stroke='#f4fbff' stroke-width='3.4' opacity='.86'/>"
      : "";
    var glow = dusk
      ? "<ellipse cx='220' cy='250' rx='78' ry='90' fill='#f2a07a' opacity='.16'/>"
      : "";
    var clip = opts.clip
      ? "<ellipse cx='158' cy='198' rx='11' ry='8' fill='#f4e2c8' stroke='#d9a074' stroke-width='2'/>" +
        "<path d='M150 198 q8 -8 16 0' fill='none' stroke='#c9a07a' stroke-width='2'/>" +
        "<circle cx='158' cy='198' r='2.4' fill='#e07a8a'/>"
      : "";
    var rightArm = opts.fan
      ? "<path d='M286 456 q36 42 42 108' fill='none' stroke='#f6d2c4' stroke-width='22' stroke-linecap='round'/>"
      : opts.bag
        ? "<path d='M286 456 q22 36 18 78' fill='none' stroke='#f6d2c4' stroke-width='22' stroke-linecap='round'/>"
        : "<path d='M286 456 q34 50 16 104' fill='none' stroke='#f6d2c4' stroke-width='22' stroke-linecap='round'/>";
    var leftArm = opts.pin
      ? "<path d='M154 456 q-52 50 -46 116' fill='none' stroke='#f6d2c4' stroke-width='22' stroke-linecap='round'/>"
      : "<path d='M154 456 q-34 50 -16 104' fill='none' stroke='#f6d2c4' stroke-width='22' stroke-linecap='round'/>";
    var fan = opts.fan
      ? "<g transform='translate(356,546) rotate(16) scale(.86)'>" +
        "<g class='fan-sway'>" +
        uchiwa("#f7c1cb", "#c45b6a") +
        "</g></g>" +
        "<ellipse cx='342' cy='572' rx='14' ry='12' fill='#f6d2c4'/>" +
        "<path d='M332 566 q6 -8 14 -2' fill='none' stroke='#f6d2c4' stroke-width='6' stroke-linecap='round'/>" +
        "<path d='M336 570 q8 10 16 2' fill='none' stroke='#e8b8b0' stroke-width='2.2' stroke-linecap='round'/>" +
        "<path d='M334 576 q10 8 18 1' fill='none' stroke='#e8b8b0' stroke-width='2' stroke-linecap='round'/>" +
        "<ellipse cx='354' cy='570' rx='4.2' ry='6.4' fill='#f6d2c4'/>"
      : "";
    var pin = opts.pin
      ? "<g transform='translate(86,518) rotate(-18) scale(1.18)'><g class='pin-spin'>" +
        pinwheel("#f4a0ae", "#f2d27a") +
        "</g></g>" +
        "<ellipse cx='108' cy='568' rx='13' ry='11' fill='#f6d2c4'/>" +
        "<path d='M98 562 q8 -8 16 -1' fill='none' stroke='#f6d2c4' stroke-width='6' stroke-linecap='round'/>"
      : "";
    var hat = opts.hat
      ? "<g transform='translate(212," +
        (opts.wet ? 102 : 110) +
        ") rotate(-12) scale(" +
        (opts.wet ? 1.02 : 0.84) +
        ")'>" +
        sunhat(!!opts.wet) +
        "</g>"
      : "";
    var cloth = opts.cloth
      ? "<g transform='translate(112,498) rotate(-14) scale(1.22)'>" + hanky("#fff8ee") + "</g>"
      : "";
    var chime = opts.chime
      ? "<g transform='translate(78,412) scale(1.16)'><g class='chime-sway'>" + windchime() + "</g></g>"
      : "";
    var bag = opts.bag
      ? "<g transform='translate(338,528) rotate(16) scale(1.18)'><g class='bag-sway'>" +
        tote("#f4e2c8") +
        "</g></g>"
      : "";
    var mark = opts.mark
      ? "<g transform='translate(208,438) rotate(-8) scale(0.98)'><g class='mark-sway'>" +
        bookmark("#fff8ee") +
        "</g></g>"
      : "";
    var lantern = opts.lantern
      ? "<g transform='translate(322,404) scale(1.08)'><g class='lantern-glow'>" +
        paperlantern(true) +
        "</g></g>"
      : "";
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 720" class="sprite-svg" aria-hidden="true">' +
      "<ellipse cx='220' cy='692' rx='118' ry='16' fill='rgba(80,40,40,.16)'/>" +
      "<path d='M118 250 C 78 310, 90 500, 136 600 L 304 600 C 352 500, 364 310, 322 250 C 292 196, 148 196, 118 250 Z' fill='" +
      hair +
      "'/>" +
      "<path d='M140 286 C 118 350, 128 500, 156 585 L 284 585 C 314 500, 324 350, 300 286 Z' fill='" +
      hairLite +
      "'/>" +
      "<path d='M154 430 C 154 392, 286 392, 286 430 L 318 678 L 122 678 Z' fill='#fff6ee'/>" +
      "<path d='M166 430 h108 l20 86 h-148 z' fill='#f4b8c4'/>" +
      "<path d='M180 430 h80' stroke='#d9a74f' stroke-width='4'/>" +
      leftArm +
      rightArm +
      "<path d='M292 548 q10 8 8 22' fill='none' stroke='#c43d55' stroke-width='3'/>" +
      "<rect x='200' y='352' width='40' height='46' rx='16' fill='#f6d2c4'/>" +
      "<ellipse cx='220' cy='250' rx='70' ry='82' fill='#ffe4d6'/>" +
      glow +
      "<ellipse cx='150' cy='258' rx='12' ry='16' fill='#f6d2c4'/>" +
      "<ellipse cx='290' cy='258' rx='12' ry='16' fill='#f6d2c4'/>" +
      "<path d='M150 238 C 146 156, 178 118, 220 114 C 264 118, 296 158, 290 238 C 276 186, 252 168, 220 166 C 188 168, 164 188, 150 238 Z' fill='" +
      hair +
      "'/>" +
      "<path d='M162 232 C 170 184, 194 168, 220 168 C 248 168, 272 186, 278 232 C 264 204, 244 196, 220 196 C 196 196, 176 206, 162 232 Z' fill='" +
      hairLite +
      "'/>" +
      hat +
      ahoge +
      "<rect x='296' y='170' width='14' height='14' rx='3' fill='#d9a74f'/>" +
      "<circle cx='303' cy='177' r='5' fill='none' stroke='#c43d55' stroke-width='3'/>" +
      "<path d='M303 182 q10 18 2 30' fill='none' stroke='#c43d55' stroke-width='3'/>" +
      clip +
      cloth +
      chime +
      lantern +
      bag +
      mark +
      fan +
      pin +
      brows(e.brow) +
      eyes(e.eye) +
      mouth(e.mouth) +
      "<ellipse cx='164' cy='288' rx='13' ry='7' fill='#f0a0a8' opacity='" +
      e.blush +
      "'/>" +
      "<ellipse cx='276' cy='288' rx='13' ry='7' fill='#f0a0a8' opacity='" +
      e.blush +
      "'/>" +
      drops +
      "</svg>"
    );
  }

  function chibi() {
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" class="chibi-svg" aria-hidden="true">' +
      "<ellipse cx='120' cy='214' rx='54' ry='10' fill='rgba(80,40,40,.16)'/>" +
      "<path d='M68 120 C 54 156, 70 198, 120 202 C 170 198, 186 156, 172 120 Z' fill='#f0b4c8'/>" +
      "<ellipse cx='120' cy='112' rx='58' ry='54' fill='#ffe4d6'/>" +
      "<path d='M64 112 C 62 52, 92 30, 120 30 C 152 30, 180 54, 176 112 C 164 74, 144 62, 120 62 C 94 62, 76 76, 64 112 Z' fill='#f0b4c8'/>" +
      "<path d='M116 32 q8 -16 16 -2' fill='#f0b4c8'/>" +
      "<circle cx='166' cy='64' r='5' fill='none' stroke='#c43d55' stroke-width='2'/>" +
      "<ellipse cx='100' cy='114' rx='9' ry='12' fill='#fff'/><ellipse cx='140' cy='114' rx='9' ry='12' fill='#fff'/>" +
      "<circle cx='102' cy='116' r='6' fill='#c45b78'/><circle cx='142' cy='116' r='6' fill='#c45b78'/>" +
      "<circle cx='102' cy='116' r='3' fill='#d4922e'/><circle cx='142' cy='116' r='3' fill='#d4922e'/>" +
      "<path d='M108 140 q12 10 24 0' fill='none' stroke='#c45b6a' stroke-width='4' stroke-linecap='round'/>" +
      "<ellipse cx='88' cy='132' rx='8' ry='4' fill='#f0a0a8' opacity='.5'/>" +
      "<ellipse cx='152' cy='132' rx='8' ry='4' fill='#f0a0a8' opacity='.5'/>" +
      "<path d='M86 168 h68 l10 36 h-88 z' fill='#fff6ee'/>" +
      "</svg>"
    );
  }

  root.MOMO_ART = {
    background: function (id, opts) {
      var fn = BACKGROUNDS[id] || BACKGROUNDS.room_morning;
      return fn(opts || {});
    },
    cg: function (id) {
      var fn = CGS[id];
      return fn ? fn() : "";
    },
    momo: momo,
    chibi: chibi,
    expressions: Object.keys(EXPRESSIONS),
    backgrounds: Object.keys(BACKGROUNDS),
    cgs: Object.keys(CGS)
  };
})(typeof window !== "undefined" ? window : global);
