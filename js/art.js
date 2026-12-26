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
          "<circle cx='115' cy='528' r='10' fill='#fff6ea'/>"
      );
    },
    market: function () {
      var g = sky("#8ec8ea", "#d7eef8", "#f6e2b8");
      return svg(
        "0 0 1600 900",
        "<defs>" +
          g.def +
          "</defs><rect width='1600' height='900' fill='url(#" +
          g.id +
          ")'/>" +
          "<ellipse cx='800' cy='430' rx='900' ry='90' fill='#6aa0c0'/>" +
          "<rect x='0' y='500' width='1600' height='400' fill='#e8c99a'/>" +
          "<path d='M80 500 l80 -120 h180 l80 120z' fill='#f4a0ae'/>" +
          "<path d='M460 500 l80 -120 h180 l80 120z' fill='#f2d27a'/>" +
          "<path d='M840 500 l80 -120 h180 l80 120z' fill='#9fd0b0'/>" +
          "<path d='M1220 500 l80 -120 h180 l80 120z' fill='#c7b0ea'/>" +
          "<rect x='150' y='500' width='220' height='150' fill='#fff6ea'/>" +
          "<rect x='530' y='500' width='220' height='150' fill='#fff6ea'/>" +
          "<rect x='910' y='500' width='220' height='150' fill='#fff6ea'/>" +
          "<rect x='1290' y='500' width='220' height='150' fill='#fff6ea'/>" +
          "<circle cx='260' cy='560' r='22' fill='#f0c36a'/>" +
          "<ellipse cx='260' cy='548' rx='18' ry='8' fill='#c9843a'/>" +
          "<rect x='600' y='545' width='70' height='50' rx='8' fill='#f4b4c4'/>" +
          "<circle cx='1400' cy='250' r='16' fill='#f4a0ae'/>" +
          "<circle cx='1460' cy='280' r='12' fill='#f2d27a'/>" +
          "<path d='M1400 250 l18 -28 l8 30 z' fill='#f2d27a'/>" +
          "<rect x='168' y='470' width='90' height='22' rx='4' fill='#fff8ee'/>" +
          "<text x='213' y='486' text-anchor='middle' font-size='14' fill='#8a5a4a' font-family='sans-serif'>布丁</text>" +
          "<circle cx='80' cy='180' r='28' fill='#ffe7a8' opacity='.7'/>"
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
          "<rect x='100' y='370' width='50' height='70' fill='#9ec4dc' opacity='.45'/>"
      );
    },
    bookstore: function () {
      return svg(
        "0 0 1600 900",
        "<rect width='1600' height='900' fill='#efe0c8'/>" +
          "<rect x='0' y='0' width='1600' height='120' fill='#e2c8a4'/>" +
          "<rect x='80' y='160' width='420' height='620' fill='#c9966a'/>" +
          "<rect x='540' y='160' width='420' height='620' fill='#c08a60'/>" +
          "<rect x='1000' y='160' width='420' height='620' fill='#c9966a'/>" +
          "<g fill='#f6ead6'>" +
          "<rect x='110' y='190' width='50' height='160'/><rect x='170' y='210' width='44' height='140'/>" +
          "<rect x='230' y='180' width='56' height='170'/><rect x='300' y='200' width='40' height='150'/>" +
          "<rect x='360' y='190' width='52' height='160'/><rect x='430' y='205' width='40' height='145'/>" +
          "<rect x='570' y='200' width='48' height='150'/><rect x='630' y='185' width='54' height='165'/>" +
          "<rect x='700' y='210' width='42' height='140'/><rect x='760' y='190' width='50' height='160'/>" +
          "<rect x='830' y='200' width='46' height='150'/><rect x='890' y='188' width='40' height='162'/>" +
          "<rect x='1030' y='190' width='52' height='160'/><rect x='1100' y='205' width='44' height='145'/>" +
          "<rect x='1160' y='180' width='58' height='170'/><rect x='1235' y='200' width='40' height='150'/>" +
          "<rect x='1290' y='190' width='50' height='160'/><rect x='1355' y='208' width='38' height='142'/>" +
          "</g>" +
          "<g fill='#e8c9a0'>" +
          "<rect x='110' y='380' width='50' height='150'/><rect x='180' y='400' width='44' height='130'/>" +
          "<rect x='250' y='370' width='56' height='160'/><rect x='330' y='390' width='42' height='140'/>" +
          "<rect x='570' y='390' width='48' height='140'/><rect x='640' y='375' width='54' height='155'/>" +
          "<rect x='1030' y='380' width='52' height='150'/><rect x='1110' y='395' width='44' height='135'/>" +
          "</g>" +
          "<rect x='0' y='780' width='1600' height='120' fill='#d7b48c'/>" +
          "<rect x='1180' y='80' width='260' height='160' fill='#9ec4dc' opacity='.7'/>" +
          rainLines(0.28) +
          "<rect x='700' y='700' width='180' height='70' rx='8' fill='#b98462'/>" +
          "<rect x='720' y='680' width='50' height='24' rx='4' fill='#fff4e0'/>"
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
          "<rect x='1500' y='250' width='18' height='330' fill='#5a4a40'/>"
      );
    },
    dusk: function () {
      var g = sky("#f2a07a", "#f0c08a", "#7ea0b8");
      return svg(
        "0 0 1600 900",
        "<defs>" +
          g.def +
          "</defs><rect width='1600' height='900' fill='url(#" +
          g.id +
          ")'/>" +
          "<circle cx='1180' cy='250' r='70' fill='#ffe1a0'/>" +
          "<circle cx='1180' cy='250' r='108' fill='#ffe1a0' opacity='.2'/>" +
          "<ellipse cx='800' cy='500' rx='940' ry='110' fill='#6f97b0'/>" +
          "<ellipse cx='800' cy='560' rx='940' ry='90' fill='#4f7f9a'/>" +
          "<ellipse cx='1180' cy='545' rx='70' ry='16' fill='#ffe1a0' opacity='.35'/>" +
          "<rect x='0' y='620' width='1600' height='280' fill='#d8b48a'/>" +
          "<rect x='0' y='600' width='1600' height='28' fill='#c49a74'/>" +
          "<circle cx='260' cy='560' r='8' fill='#ffe7a8'/>" +
          "<circle cx='420' cy='548' r='8' fill='#ffe7a8'/>" +
          "<circle cx='980' cy='552' r='8' fill='#ffe7a8'/>" +
          "<rect x='180' y='640' width='220' height='18' rx='6' fill='#c9896a'/>" +
          "<circle cx='250' cy='628' r='16' fill='#f0c36a'/>" +
          "<ellipse cx='250' cy='620' rx='12' ry='5' fill='#c9843a'/>"
      );
    },
    train_evening: function () {
      return svg(
        "0 0 1600 900",
        "<rect width='1600' height='900' fill='#3f4d63'/>" +
          "<rect x='80' y='80' width='1440' height='740' rx='24' fill='#f3e6d4'/>" +
          "<rect x='140' y='140' width='620' height='360' rx='12' fill='#f2a888'/>" +
          "<rect x='840' y='140' width='620' height='360' rx='12' fill='#e89478'/>" +
          "<circle cx='1180' cy='250' r='46' fill='#ffe1a0'/>" +
          "<ellipse cx='1180' cy='430' rx='80' ry='18' fill='#c45b6a' opacity='.18'/>" +
          "<rect x='140' y='560' width='1320' height='180' rx='16' fill='#d9b48a'/>" +
          "<rect x='200' y='600' width='280' height='100' rx='12' fill='#c9896a'/>" +
          "<rect x='1120' y='600' width='280' height='100' rx='12' fill='#c9896a'/>" +
          "<rect x='700' y='40' width='200' height='28' rx='8' fill='#8aa0b4'/>"
      );
    },
    room_night: function () {
      return svg(
        "0 0 1600 900",
        "<rect width='1600' height='900' fill='#2c3144'/>" +
          "<rect x='980' y='80' width='460' height='420' rx='8' fill='#1c2740' stroke='#d9c4a4' stroke-width='18'/>" +
          "<circle cx='1280' cy='180' r='28' fill='#f4e2b0'/>" +
          "<circle cx='1180' cy='220' r='3' fill='#f4e2b0'/>" +
          "<circle cx='1340' cy='260' r='2' fill='#f4e2b0'/>" +
          "<rect x='0' y='620' width='1600' height='280' fill='#4a3d38'/>" +
          "<rect x='160' y='430' width='520' height='210' rx='16' fill='#6a5348'/>" +
          "<rect x='720' y='500' width='160' height='140' rx='10' fill='#8a5a48'/>" +
          "<circle cx='800' cy='470' r='36' fill='#ffe7a8' opacity='.85'/>" +
          "<circle cx='800' cy='470' r='70' fill='#ffe7a8' opacity='.16'/>" +
          "<rect x='1240' y='500' width='90' height='60' rx='6' fill='#f4e6d0'/>" +
          "<circle cx='1284' cy='528' r='10' fill='none' stroke='#e07a8a' stroke-width='4'/>" +
          "<rect x='300' y='250' width='70' height='90' rx='6' fill='#f4e6d0' stroke='#d9c4a4'/>"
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
          "<circle cx='1280' cy='160' r='34' fill='#f4e2b0'/>" +
          "<rect x='420' y='220' width='760' height='480' rx='18' fill='#fff6ea' stroke='#e2b48a' stroke-width='10'/>" +
          "<rect x='470' y='280' width='90' height='90' rx='10' fill='#ffeede'/>" +
          "<rect x='580' y='280' width='90' height='90' rx='10' fill='#ffeede'/>" +
          "<rect x='690' y='280' width='90' height='90' rx='10' fill='#ffeede'/>" +
          "<rect x='800' y='280' width='90' height='90' rx='10' fill='#fff4c8' stroke='#e07a8a' stroke-width='6'/>" +
          "<circle cx='845' cy='325' r='16' fill='none' stroke='#e07a8a' stroke-width='5'/>" +
          "<rect x='910' y='280' width='90' height='90' rx='10' fill='#ffeede'/>" +
          "<rect x='1020' y='280' width='90' height='90' rx='10' fill='#ffeede'/>" +
          "<rect x='470' y='400' width='90' height='90' rx='10' fill='#ffeede'/>" +
          "<rect x='580' y='400' width='90' height='90' rx='10' fill='#ffeede'/>" +
          "<rect x='690' y='400' width='90' height='90' rx='10' fill='#ffeede'/>" +
          "<rect x='800' y='400' width='90' height='90' rx='10' fill='#ffeede'/>" +
          "<rect x='910' y='400' width='90' height='90' rx='10' fill='#ffeede'/>" +
          "<rect x='1020' y='400' width='90' height='90' rx='10' fill='#ffeede'/>" +
          "<circle cx='800' cy='760' r='46' fill='#ffe7a8' opacity='.8'/>"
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
          "<ellipse cx='800' cy='620' rx='520' ry='80' fill='#d8b48a'/>" +
          "<ellipse cx='620' cy='560' rx='120' ry='36' fill='#fff6ea'/>" +
          "<ellipse cx='980' cy='560' rx='120' ry='36' fill='#fff6ea'/>" +
          "<ellipse cx='620' cy='530' rx='78' ry='48' fill='#f0c36a'/>" +
          "<ellipse cx='980' cy='530' rx='78' ry='48' fill='#f0c36a'/>" +
          "<ellipse cx='620' cy='508' rx='70' ry='18' fill='#c9843a'/>" +
          "<ellipse cx='980' cy='508' rx='70' ry='18' fill='#c9843a'/>" +
          "<rect x='700' y='500' width='18' height='90' rx='6' fill='#d9a074'/>" +
          "<rect x='880' y='500' width='18' height='90' rx='6' fill='#d9a074'/>" +
          "<circle cx='1180' cy='220' r='60' fill='#ffe1a0'/>"
      );
    },
    photo: function () {
      return svg(
        "0 0 1600 900",
        "<rect width='1600' height='900' fill='#3a3348'/>" +
          "<rect x='470' y='120' width='660' height='660' rx='12' fill='#fff8ee' stroke='#e2b48a' stroke-width='10'/>" +
          "<rect x='520' y='170' width='560' height='470' fill='#f2a888'/>" +
          "<circle cx='980' cy='250' r='36' fill='#ffe1a0'/>" +
          "<ellipse cx='800' cy='500' rx='260' ry='46' fill='#6f97b0'/>" +
          "<rect x='520' y='530' width='560' height='110' fill='#d8b48a'/>" +
          "<ellipse cx='710' cy='390' rx='42' ry='52' fill='#ffe4d6'/>" +
          "<ellipse cx='890' cy='394' rx='40' ry='50' fill='#f6d2c4'/>" +
          "<path d='M668 360 C 676 312, 744 306, 752 360' fill='#f0b4c8'/>" +
          "<path d='M854 366 C 862 324, 918 320, 926 366' fill='#4a3d38'/>" +
          "<path d='M668 430 h84 l16 120 h-116 z' fill='#fff6ee'/>" +
          "<path d='M854 434 h76 l14 116 h-104 z' fill='#d9c4b0'/>" +
          "<path d='M688 408 q22 14 44 0' fill='none' stroke='#c45b6a' stroke-width='5'/>" +
          "<path d='M870 410 q20 14 40 0' fill='none' stroke='#c45b6a' stroke-width='5'/>" +
          "<rect x='620' y='670' width='360' height='18' rx='6' fill='#e2b48a'/>"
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
          "<circle cx='1180' cy='200' r='40' fill='#ffe1a0' opacity='.7'/>" +
          "<ellipse cx='800' cy='520' rx='900' ry='90' fill='#5d7f98'/>" +
          "<rect x='0' y='600' width='1600' height='300' fill='#c9a07a'/>" +
          "<rect x='520' y='560' width='560' height='28' rx='8' fill='#b98462'/>" +
          "<ellipse cx='700' cy='540' rx='40' ry='52' fill='#ffe4d6'/>" +
          "<ellipse cx='900' cy='540' rx='40' ry='52' fill='#f6d2c4'/>" +
          "<path d='M660 512 C 668 460, 732 456, 740 512' fill='#f0b4c8'/>" +
          "<path d='M868 516 C 876 470, 924 468, 932 516' fill='#4a3d38'/>"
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
    laugh: { eye: "closed", brow: "up", mouth: "grin", blush: 0.36 }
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
      ? "<circle cx='168' cy='210' r='4' fill='#d7e6f2' opacity='.85'/>" +
        "<circle cx='268' cy='198' r='3.4' fill='#d7e6f2' opacity='.8'/>" +
        "<circle cx='150' cy='300' r='3' fill='#d7e6f2' opacity='.7'/>" +
        "<path d='M176 268 q4 14 0 22' fill='none' stroke='#d7e6f2' stroke-width='3' opacity='.7'/>"
      : "";
    var glow = dusk
      ? "<ellipse cx='220' cy='250' rx='78' ry='90' fill='#f2a07a' opacity='.16'/>"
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
      "<path d='M154 456 q-34 50 -16 104' fill='none' stroke='#f6d2c4' stroke-width='22' stroke-linecap='round'/>" +
      "<path d='M286 456 q34 50 16 104' fill='none' stroke='#f6d2c4' stroke-width='22' stroke-linecap='round'/>" +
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
      ahoge +
      "<rect x='282' y='156' width='14' height='14' rx='3' fill='#d9a74f'/>" +
      "<circle cx='289' cy='163' r='5' fill='none' stroke='#c43d55' stroke-width='3'/>" +
      "<path d='M289 168 q10 18 2 30' fill='none' stroke='#c43d55' stroke-width='3'/>" +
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
    background: function (id) {
      var fn = BACKGROUNDS[id] || BACKGROUNDS.room_morning;
      return fn();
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
