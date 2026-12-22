/*! © 2026 Trubotshow. All rights reserved. Trubot™, the Trubot character and Trubotshow™ belong to Trubotshow. Not open source: no license is granted. https://trubotshow.com/rights.html */
/* Renders the shared list (index.html, apps.html) and one app's page (app.html?id=...) from apps.js. */
(function () {
  var APPS = window.TRUBOT_APPS || [];
  // the device's first language: Korean and Japanese have their own words (lang.js), everyone else reads English
  var lang = (new URLSearchParams(location.search).get("lang") || (navigator.languages && navigator.languages[0]) || navigator.language || "en").slice(0, 2).toLowerCase();
  var words = Object.prototype.hasOwnProperty.call(window.TRUBOT_LANG || {}, lang) ? window.TRUBOT_LANG[lang] : null;
  function t(s) { return (words && words.ui[s]) || s; }
  if (words) {
    document.documentElement.lang = lang;
    document.querySelectorAll(".site nav a, footer nav a").forEach(function (a) { a.textContent = t(a.textContent); });
    APPS.forEach(function (a) {
      var w = words.apps[a.id];
      if (!w) return;
      a.name = w.name; a.tagline = w.tagline; a.desc = "";
      a.detail = { intro: w.intro, sections: w.sections.map(function (s) { return { title: s[0], body: s[1] }; }) };
      if (w.shots) { a.shots = Array.from({ length: w.shots }, function (_, k) { return "apps/" + a.id + "/" + lang + "/" + (k + 1) + ".jpg"; }); }
      a.shotAlts = null;
    });
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function el(text, tag, cls) { tag = tag || "span"; return "<" + tag + (cls ? ' class="' + cls + '"' : "") + ">" + esc(text) + "</" + tag + ">"; }
  function thumb(a) {
    return a.thumb ? '<img class="thumb" src="' + esc(a.thumb) + '" alt="" width="76" height="76">' : "";
  }

  // straight to the App Store; under it, what it runs on
  function get(a) {
    var on = '<small>' + esc((a.platform || "").replace(" & ", ", ")) + '</small>';
    if (a.status !== "live" || !(a.links && a.links.appStore)) return '<span class="get"><span class="soon">' + t("Soon") + '</span>' + on + '</span>';
    return '<span class="get"><a class="store-btn" href="' + esc(a.links.appStore) + '" aria-label="' + (words ? esc(a.name) + " " + t("Get") : "Get " + esc(a.name) + " on the App Store") + '">' + t("Get") + '</a>' + on + '</span>';
  }

  var list = document.querySelector("[data-app-list]");
  if (list) {
    list.innerHTML = APPS.filter(function (a) { return !a.placeholder; }).map(function (a) {
      return '<div class="app"><a class="open" href="app.html?id=' + encodeURIComponent(a.id) + '">' + thumb(a) +
        '<span class="words">' + el(a.name, "span", "app-name") + el(a.tagline, "span", "summary") + el(t("Details"), "span", "more") + '</span></a>' + get(a) + '</div>';
    }).join("");
  }

  var page = document.querySelector("[data-app-page]");
  if (page) {
    var id = new URLSearchParams(location.search).get("id");
    if (id === "truneck") id = "backoff";   // the old address in the Mac app's About window
    var a = APPS.find(function (item) { return !item.placeholder && item.id === id; });
    if (!a) {
      page.innerHTML = '<h1>' + t("App not found") + '</h1><a class="back" href="apps.html">← ' + t("All apps") + '</a>';
      return;
    }
    document.title = a.name + " — Trubotshow";
    // for search engines: this app's own description, address and app details (the page is drawn here, so they are set here too)
    var url = "https://trubotshow.com/app.html?id=" + encodeURIComponent(a.id), desc = a.name + ": " + a.tagline + " " + a.desc;
    function meta(attr, key, val) {
      var m = document.head.querySelector("meta[" + attr + '="' + key + '"]');
      if (!m) { m = document.createElement("meta"); m.setAttribute(attr, key); document.head.appendChild(m); }
      m.setAttribute("content", val);
    }
    meta("name", "description", desc); meta("property", "og:description", desc);
    meta("property", "og:title", document.title); meta("property", "og:url", url);
    var can = document.createElement("link"); can.rel = "canonical"; can.href = url; document.head.appendChild(can);
    if (a.links && a.links.appStore) {
      var ld = document.createElement("script"); ld.type = "application/ld+json";
      ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "SoftwareApplication", name: a.name, description: desc, url: url,
        operatingSystem: a.platform === "Mac" ? "macOS" : "iOS", applicationCategory: "UtilitiesApplication", downloadUrl: a.links.appStore,
        image: a.thumb ? "https://trubotshow.com/" + a.thumb : undefined,
        author: { "@type": "Organization", name: "Trubotshow", url: "https://trubotshow.com/" } });
      document.head.appendChild(ld);
    }
    var d = a.detail || {}, h = "";
    h += '<div class="bar"><a class="back" href="apps.html">← ' + t("All apps") + '</a><button class="share" type="button">' +
      '<svg aria-hidden="true" width="18" height="20" viewBox="0 0 18 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 7.5H2.5v11h13v-11h-3M9 12.5V1.5M5.5 5 9 1.5 12.5 5"/></svg>' +
      '<span aria-live="polite">' + t("Share") + '</span></button></div>';
    h += '<div class="app-hero">' + thumb(a) + '<div>' + el(a.name, "h1") + el(a.tagline, "p", "tag") + '</div>' + get(a) + '</div>';
    h += el(d.intro || a.desc, "p", "lead");
    // screenshots in a row that slides sideways (swipe, trackpad, or the arrows)
    if (a.shots && a.shots.length) {
      h += '<div class="shots-wrap"><div class="shots' + (a.wideShots ? " wide" : "") + '" tabindex="0" aria-label="' + t("Screenshots") + '">' +
        a.shots.map(function (src, k) {
          var alt = (a.shotAlts && a.shotAlts[k]) || a.name + " " + t("screenshot") + " " + (k + 1);
          return '<div class="shot"><img alt="' + esc(alt) + '">' +
            '<button class="shot-retry" hidden aria-label="' + t("Try again") + " " + (k + 1) + '">' + t("Try again") + '</button></div>';
        }).join("") +
        '</div><button class="shot-nav prev" aria-label="' + t("Previous screenshot") + '">‹</button><button class="shot-nav next" aria-label="' + t("Next screenshot") + '">›</button></div>';
    }
    if (d.sections) {
      h += '<h2>' + t("What it does") + '</h2><div class="features">';
      d.sections.forEach(function (s) {
        h += '<div class="feature">' + el(s.title, "h3") + el(s.body, "p") + '</div>';
      });
      h += '</div>';
    }
    // this app's own support and privacy pages (each app has its own privacy policy: the address given to the App Store)
    var L = a.links || {}, more = [];
    if (L.privacy) more.push('<a href="' + esc(L.privacy) + '">' + t("Privacy Policy") + '</a>');
    if (L.support) more.push('<a href="' + esc(L.support) + '">' + t("Support") + '</a>');
    if (more.length) h += '<p class="app-links">' + more.join("") + '</p>';
    page.innerHTML = h;
    page.querySelector(".share").addEventListener("click", function () {
      if (navigator.share) { navigator.share({ title: a.name, text: a.name + ": " + a.tagline, url: url }).catch(function () {}); return; }   // closing the sheet also rejects
      var label = this.querySelector("span");
      navigator.clipboard.writeText(url).then(function () {
        label.textContent = t("Link copied");
        setTimeout(function () { label.textContent = t("Share"); }, 2000);
      }).catch(function () { prompt(t("Copy this link"), url); });
    });
    var strip = page.querySelector(".shots");
    if (!strip) return;
    // Reserve each slot before loading. Retry a failed request once, then let the visitor retry.
    strip.querySelectorAll(".shot").forEach(function (slot, i) {
      var img = slot.querySelector("img"), retry = slot.querySelector("button");
      var url = new URL(a.shots[i], document.baseURI);
      var tried = false;
      function reload() {
        retry.hidden = true;
        url.searchParams.set("retry", Date.now());
        img.src = url.href;
      }
      img.addEventListener("error", function () {
        img.hidden = true;
        if (!tried) {
          tried = true;
          setTimeout(reload, 800);
        } else {
          retry.hidden = false;
        }
      });
      img.addEventListener("load", function () { img.hidden = false; });
      retry.addEventListener("click", reload);
      img.src = url.href;
    });
    page.querySelectorAll(".shot-nav").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var step = strip.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(strip).columnGap);
        strip.scrollBy({ left: btn.classList.contains("next") ? step : -step, behavior: "auto" });
      });
    });
  }
})();
