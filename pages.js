/*! © 2026 Trubotshow. All rights reserved. Trubot™, the Trubot character and Trubotshow™ belong to Trubotshow. Not open source: no license is granted. https://trubotshow.com/rights.html */
/* Renders the shared list (index.html, apps.html) and one app's page (app.html?id=...) from apps.js. */
(function () {
  var APPS = window.TRUBOT_APPS || [];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function el(text, tag, cls) { tag = tag || "span"; return "<" + tag + (cls ? ' class="' + cls + '"' : "") + ">" + esc(text) + "</" + tag + ">"; }
  function status(a) { return a.status === "live" ? "" : "Coming soon"; }
  function thumb(a) {
    return a.thumb ? '<img class="thumb" src="' + esc(a.thumb) + '" alt="" width="76" height="76">' : "";
  }

  var list = document.querySelector("[data-app-list]");
  if (list) {
    var apps = APPS.filter(function (a) { return !a.placeholder; });
    var filters = document.querySelector(".filters");
    function render(platform) {
      list.innerHTML = apps.filter(function (a) {
        return platform === "All" || (a.platform || "").split(" & ").includes(platform);
      }).sort(function (a, b) {
        return Number(b.status === "live") - Number(a.status === "live");
      }).map(function (a) {
        var name = el(a.name, "span", "app-name");
        var availability = a.status === "live" ? "" : el(status(a), "small", "soon");
        var row = '<span class="app-title">' + name + availability + '</span>' +
          el(a.tagline, "span", "summary") + el(a.platform || "", "span", "device");
        if (!a.detail) return '<div class="app-row">' + row + '</div>';
        return '<a class="app-row" href="app.html?id=' + encodeURIComponent(a.id) + '">' + row +
          '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 10h15m-6-6 6 6-6 6"/></svg></a>';
      }).join("");
    }
    render("All");
    filters.hidden = false;
    filters.addEventListener("click", function (event) {
      var button = event.target.closest("button");
      if (!button) return;
      filters.querySelectorAll("button").forEach(function (item) {
        item.setAttribute("aria-pressed", String(item === button));
      });
      render(button.textContent);
    });
  }

  var page = document.querySelector("[data-app-page]");
  if (page) {
    var id = new URLSearchParams(location.search).get("id");
    var a = APPS.find(function (item) { return !item.placeholder && item.id === id; });
    if (!a) {
      page.innerHTML = '<h1>App not found</h1><a class="back" href="apps.html">← All apps</a>';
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
    h += '<a class="back" href="apps.html">← All apps</a>';
    h += '<div class="app-hero">' + thumb(a) + '<div>' + el(a.name, "h1") + el([a.platform, status(a)].filter(Boolean).join(" · "), "p", "tag") + '</div></div>';
    h += el(d.intro || a.desc, "p", "lead");
    if (a.links && a.links.appStore) h += '<p class="get"><a class="store-btn" href="' + esc(a.links.appStore) + '" target="_blank" rel="noopener">' +
      (a.platform === "Mac" ? "Mac App Store" : "App Store") + ' ↗</a></p>';
    // screenshots in a row that slides sideways (swipe, trackpad, or the arrows)
    if (a.shots && a.shots.length) {
      h += '<div class="shots-wrap"><div class="shots' + (a.wideShots ? " wide" : "") + '" tabindex="0" aria-label="Screenshots">' +
        a.shots.map(function (src, k) {
          var alt = (a.shotAlts && a.shotAlts[k]) || a.name + " screenshot " + (k + 1);
          return '<div class="shot"><img alt="' + esc(alt) + '">' +
            '<button class="shot-retry" hidden aria-label="Retry screenshot ' + (k + 1) + '">Try again</button></div>';
        }).join("") +
        '</div><button class="shot-nav prev" aria-label="Previous screenshot">‹</button><button class="shot-nav next" aria-label="Next screenshot">›</button></div>';
    }
    if (d.sections) {
      h += '<h2>What it does</h2><div class="features">';
      d.sections.forEach(function (s) {
        h += '<div class="feature">' + el(s.title, "h3") + el(s.body, "p") + '</div>';
      });
      h += '</div>';
    }
    // this app's own support and privacy pages (each app has its own privacy policy: the address given to the App Store)
    var L = a.links || {}, more = [];
    if (L.support) more.push('<a href="' + esc(L.support) + '">Support</a>');
    if (L.privacy) more.push('<a href="' + esc(L.privacy) + '">Privacy Policy</a>');
    if (more.length) h += '<p class="app-links">' + more.join("") + '</p>';
    page.innerHTML = h;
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
