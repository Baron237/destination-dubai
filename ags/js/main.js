/* A.G.S SARL — scripts du site (aucune dépendance) */
(function () {
  "use strict";

  var WA_NUMBER = "237657240163"; // numéro WhatsApp principal (Douala)
  var OPEN_H = 8, CLOSE_H = 18;   // horaires d'ouverture, heure de Douala

  document.documentElement.classList.add("js");
  window.addEventListener("load", function () { document.body.classList.add("loaded"); });
  setTimeout(function () { document.body.classList.add("loaded"); }, 600);

  /* ---------- Horloges Douala / Dubaï + statut ouvert ---------- */
  function timeIn(zone) {
    try {
      return new Intl.DateTimeFormat("fr-FR", { timeZone: zone, hour: "2-digit", minute: "2-digit" }).format(new Date());
    } catch (e) { return "--:--"; }
  }
  function hourIn(zone) {
    try {
      return parseInt(new Intl.DateTimeFormat("en-GB", { timeZone: zone, hour: "2-digit", hour12: false }).format(new Date()), 10);
    } catch (e) { return -1; }
  }
  function tick() {
    document.querySelectorAll("[data-clock]").forEach(function (el) { el.textContent = timeIn(el.dataset.clock); });
    var h = hourIn("Africa/Douala");
    var open = h >= OPEN_H && h < CLOSE_H;
    document.querySelectorAll(".status").forEach(function (el) {
      el.classList.toggle("is-open", open);
      var t = el.querySelector("em");
      if (t) t.textContent = open ? "Bureau ouvert, on répond maintenant" : "Bureau fermé, laissez un message WhatsApp";
    });
  }
  tick();
  setInterval(tick, 15000);

  /* ---------- Menu mobile ---------- */
  var burger = document.querySelector(".burger");
  if (burger) {
    burger.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.querySelectorAll(".nav a").forEach(function (a) {
      a.addEventListener("click", function () { document.body.classList.remove("nav-open"); });
    });
  }

  /* ---------- Apparition au défilement ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Image qui suit le curseur (index des métiers) ---------- */
  var hov = document.querySelector(".hover-img");
  if (hov && window.matchMedia("(hover:hover)").matches) {
    var img = hov.querySelector("img");
    var x = 0, y = 0, cx = 0, cy = 0, raf;
    function loop() {
      cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
      hov.style.left = cx + "px"; hov.style.top = cy + "px";
      raf = requestAnimationFrame(loop);
    }
    document.querySelectorAll("[data-hover-img]").forEach(function (a) {
      a.addEventListener("mouseenter", function () {
        img.src = a.dataset.hoverImg; hov.classList.add("on");
        if (!raf) loop();
      });
      a.addEventListener("mouseleave", function () { hov.classList.remove("on"); });
      a.addEventListener("mousemove", function (e) { x = e.clientX + 170; y = e.clientY; });
    });
  }

  /* ---------- Parallaxe douce ---------- */
  var par = document.querySelectorAll("[data-parallax]");
  if (par.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var onScroll = function () {
      par.forEach(function (el) {
        var r = el.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        var p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        el.style.transform = "translate3d(0," + (p * -60 - 40) + "px,0)";
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Vidéos : lecture seulement à l'écran ---------- */
  document.querySelectorAll("video[data-autoplay]").forEach(function (v) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.muted = true;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) { e.isIntersecting ? v.play().catch(function () {}) : v.pause(); });
      }).observe(v);
    } else { v.play().catch(function () {}); }
  });

  /* ---------- Composeur de message WhatsApp ----------
     Chaque <form data-wa> construit un message lisible à partir
     des champs (attribut data-label) et ouvre WhatsApp.          */
  function buildMessage(form) {
    var lines = [form.dataset.wa];
    var seen = {};
    form.querySelectorAll("[data-label]").forEach(function (el) {
      var label = el.dataset.label, val = "";
      if (el.type === "radio" || el.type === "checkbox") {
        if (seen[el.name]) return;
        seen[el.name] = true;
        var checked = form.querySelectorAll('[name="' + el.name + '"]:checked');
        val = Array.prototype.map.call(checked, function (c) { return c.value; }).join(", ");
      } else { val = (el.value || "").trim(); }
      if (val) lines.push("• " + label + " : " + val);
    });
    lines.push("");
    lines.push("Merci de me recontacter.");
    return lines.join("\n");
  }
  document.querySelectorAll("form[data-wa]").forEach(function (form) {
    var prev = form.querySelector(".preview");
    var update = function () { if (prev) prev.textContent = buildMessage(form); };
    form.addEventListener("input", update);
    form.addEventListener("change", update);
    update();
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var via = (e.submitter && e.submitter.value) || "wa";
      var msg = buildMessage(form);
      if (via === "mail") {
        location.href = "mailto:agssarl237@gmail.com?subject=" + encodeURIComponent(form.dataset.subject || "Demande depuis le site") + "&body=" + encodeURIComponent(msg);
      } else {
        var a = document.createElement("a");
        a.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
        a.target = "_blank"; a.rel = "noopener";
        document.body.appendChild(a); a.click(); a.remove();
      }
    });
  });

  /* ---------- Calculateur de délais (sourcing) ----------
     Fourchettes INDICATIVES, à ajuster par l'équipe AGS
     dans l'objet ROUTES ci-dessous.                        */
  var ROUTES = {
    "DXB-air": { from: "DXB", label: "Dubaï → Douala, fret aérien", sourcing: [2, 5], transit: [4, 8], customs: [3, 7] },
    "DXB-sea": { from: "DXB", label: "Dubaï → Douala, conteneur maritime", sourcing: [3, 7], transit: [25, 40], customs: [5, 12] },
    "CHN-air": { from: "CAN", label: "Chine → Douala, fret aérien", sourcing: [4, 10], transit: [6, 12], customs: [3, 7] },
    "CHN-sea": { from: "CAN", label: "Chine → Douala, conteneur maritime", sourcing: [5, 12], transit: [40, 55], customs: [5, 12] }
  };
  var calc = document.querySelector("[data-calc]");
  if (calc) {
    var out = function () {
      var origin = calc.querySelector('[name="origin"]:checked').value;
      var mode = calc.querySelector('[name="mode"]:checked').value;
      var r = ROUTES[origin + "-" + mode];
      var min = r.sourcing[0] + r.transit[0] + r.customs[0];
      var max = r.sourcing[1] + r.transit[1] + r.customs[1];
      calc.querySelector("[data-from]").textContent = r.from;
      calc.querySelector("[data-route]").textContent = r.label;
      calc.querySelector("[data-total]").textContent = min + " à " + max + " jours";
      calc.querySelector("[data-s]").textContent = r.sourcing[0] + "–" + r.sourcing[1] + " j";
      calc.querySelector("[data-t]").textContent = r.transit[0] + "–" + r.transit[1] + " j";
      calc.querySelector("[data-c]").textContent = r.customs[0] + "–" + r.customs[1] + " j";
      var d = new Date(); d.setDate(d.getDate() + max);
      calc.querySelector("[data-date]").textContent = d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
      var ref = calc.querySelector("[data-ref]");
      if (ref) ref.textContent = "AGS-" + r.from + "-DLA-" + (mode === "air" ? "AF" : "SF");
    };
    calc.addEventListener("change", out);
    out();
  }

  /* ---------- Année du pied de page ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
