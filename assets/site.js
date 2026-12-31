(function () {
  "use strict";
  var cfg = window.SITE || {};

  // ---- 頁內連結：只捲動，不在網址後面加 #；重新整理時回到最上方 ----
  function cleanUrl() {
    if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
  }
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest("a[href]");
    if (!a || !a.hash || a.target || a.origin !== location.origin || a.pathname !== location.pathname) return;
    var to = document.getElementById(decodeURIComponent(a.hash.slice(1)));
    if (!to) return;
    e.preventDefault();
    if (to.id === "main" && !a.classList.contains("skip")) { window.scrollTo(0, 0); return; }  // 左上角的標誌
    to.scrollIntoView();
    if (!to.hasAttribute("tabindex")) to.setAttribute("tabindex", "-1");   // 用鍵盤操作的人，接下來從這一區繼續
    to.focus({ preventScroll: true });
  });
  var nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
  if (nav && nav.type === "reload") {
    history.scrollRestoration = "manual";
    cleanUrl();
    window.scrollTo({ top: 0, behavior: "instant" });
    addEventListener("load", function () { setTimeout(function () { history.scrollRestoration = "auto"; }, 0); });
  } else {
    // 從別頁連過來的（例如 index.html#download）：瀏覽器先捲到那一區，再把 # 拿掉
    addEventListener("load", function () { setTimeout(cleanUrl, 0); });
  }

  // ---- 作業簿格子：data-line="字/注音 …"；「!」＝螢光筆，「~」＝打錯的音，沒有「/」＝英文 ----
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  document.querySelectorAll("[data-line]").forEach(function (p) {
    var text = p.textContent.trim(), box = el("span", "cells");
    box.setAttribute("aria-hidden", "true");
    p.dataset.line.split(" ").forEach(function (t) {
      var cut = t.indexOf("/");
      if (cut < 0) { box.append(el("span", "cell word", t)); return; }
      var zy = t.slice(cut + 1), cell = el("span", "cell");
      if (zy.slice(-1) === "!") { cell.classList.add("hl"); zy = zy.slice(0, -1); }
      if (zy.slice(-1) === "~") { cell.classList.add("wrong"); zy = zy.slice(0, -1); }
      var m = zy.match(/^(.*?)([ˊˇˋ˙]?)$/), col = el("span", "zy"), syl = el("span", "syl");
      if (m[2] === "˙") syl.append(el("i", "", "˙"));
      m[1].split("").forEach(function (c) { syl.append(el("i", "", c)); });
      col.append(syl);
      if (m[2] && m[2] !== "˙") col.append(el("b", "", m[2]));
      cell.append(el("span", "ch", t.slice(0, cut)), col);
      box.append(cell);
    });
    p.textContent = "";
    if (text) p.append(el("span", "sr", text));
    p.append(box);
  });

  // ---- 首頁示範：先出現「他」，打到「妹妹」才改成「她」（系統設定減少動態時直接顯示結果） ----
  var fix = document.getElementById("fix");
  if (fix && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var cells = fix.querySelectorAll(".cell"), first = cells[0].querySelector(".ch"), i = 0;
    fix.classList.add("typing");
    first.textContent = "他";
    (function next() {
      if (i < cells.length) { cells[i++].classList.add("on"); setTimeout(next, 420); return; }
      first.textContent = "她";
      fix.classList.add("done");
    })();
  } else if (fix) { fix.classList.add("done"); }

  // ---- 統計（只有網站主人登入 GoatCounter 看得到，頁面上不顯示） ----
  if (cfg.goatcounter) {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://gc.zgo.at/count.js";
    s.dataset.goatcounter = "https://" + cfg.goatcounter + ".goatcounter.com/count";
    document.head.append(s);
  }
  function count(path, title) {
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: path, title: title, event: true });
    }
  }

  // ---- 安裝檔的檢查碼 ----
  var hash = document.getElementById("hash");
  if (hash && cfg.sha256) {
    document.getElementById("sha").textContent = cfg.sha256;
    hash.hidden = false;
  }

  // ---- 意見回饋、贊助：config.js 有填網址才顯示 ----
  function reveal(name, url) {
    if (!url) return;
    document.querySelectorAll("[data-" + name + "]").forEach(function (box) {
      var a = box.querySelector("a");
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
      box.hidden = false;
    });
  }
  reveal("feedback", cfg.feedbackUrl);
  reveal("donate", cfg.donateUrl);

  // ---- 下載按鈕 ----
  var soon = document.getElementById("soon");
  document.querySelectorAll("[data-download]").forEach(function (b) {
    b.addEventListener("click", function (e) {
      if (cfg.downloadUrl) {
        e.preventDefault();
        count("download", "按下載");
        location.href = cfg.downloadUrl;
      } else {
        count("download-soon", "按下載（還沒有檔案）");
        soon.textContent = cfg.soonText || "安裝檔準備中。";
      }
    });
  });

  // ---- 影片播放次數（每次開頁面只算一次） ----
  var v = document.getElementById("promo");
  if (v) v.addEventListener("play", function () { count("video-play", "播放影片"); }, { once: true });
})();
