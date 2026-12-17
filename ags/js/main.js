/* A.G.S SARL — scripts du site. Aucune dépendance obligatoire :
   Lenis (défilement fluide) est utilisé s'il est chargé. */
(function () {
  "use strict";

  var WA_NUMBER = "237657240163";   // WhatsApp principal (Douala)
  var OPEN_H = 8, CLOSE_H = 18;     // horaires, heure de Douala
  var OPEN_DAYS = [1, 2, 3, 4, 5, 6]; // 0 = dimanche … 6 = samedi : jours d'ouverture (À CONFIRMER)
  // Jours fériés fixes au Cameroun (MM-JJ). Les fêtes religieuses à date variable sont à ajouter chaque année.
  var HOLIDAYS = ["01-01", "02-11", "05-01", "05-20", "08-15", "12-25"];
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
  var html = document.documentElement;

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function sstore(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }

  /* ---------- Préchargement (une fois par visite) ---------- */
  var loader = document.querySelector(".loader");
  function ready() { document.body.classList.add("ready"); }
  if (loader && !sstore("ags-seen") && !reduce) {
    var bar = loader.querySelector(".loader-bar i"), p = 0;
    var iv = setInterval(function () { p = Math.min(p + 12 + Math.random() * 18, 92); bar.style.width = p + "%"; }, 120);
    var finish = function () {
      clearInterval(iv); bar.style.width = "100%"; sstore("ags-seen", "1");
      setTimeout(function () { loader.classList.add("done"); ready(); }, 250);
      setTimeout(function () { loader.remove(); }, 1500);
    };
    if (document.readyState === "complete") setTimeout(finish, 700);
    else { window.addEventListener("load", function () { setTimeout(finish, 300); }); setTimeout(finish, 2600); }
  } else {
    if (loader) loader.remove();
    requestAnimationFrame(function () { setTimeout(ready, 60); });
  }

  /* ---------- Défilement fluide ---------- */
  var lenis = null;
  if (window.Lenis && !reduce && fine) {
    lenis = new window.Lenis({ duration: 1.15, smoothWheel: true });
    var raf = function (t) { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var id = a.getAttribute("href");
        if (id.length > 1 && document.querySelector(id)) { e.preventDefault(); lenis.scrollTo(id, { offset: -90 }); }
      });
    });
  }

  /* ---------- Transition entre pages ---------- */
  var veil = document.querySelector(".veil");
  if (veil && !reduce) {
    document.addEventListener("click", function (e) {
      var a = e.target.closest("a");
      if (!a || a.target || e.metaKey || e.ctrlKey || e.shiftKey) return;
      var href = a.getAttribute("href") || "";
      if (!/^[a-z0-9-]+\.html(#.*)?$/i.test(href)) return;
      e.preventDefault(); veil.classList.add("on");
      setTimeout(function () { location.href = href; }, 480);
    });
    window.addEventListener("pageshow", function () { veil.classList.remove("on"); });
  }

  /* ---------- Horloges + statut ---------- */
  function fmt(zone, opts) { try { return new Intl.DateTimeFormat(opts.lang || "fr-FR", Object.assign({ timeZone: zone }, opts.o)).format(new Date()); } catch (e) { return ""; } }
  function tick() {
    document.querySelectorAll("[data-clock]").forEach(function (el) { el.textContent = fmt(el.dataset.clock, { o: { hour: "2-digit", minute: "2-digit" } }) || "--:--"; });
    var h = parseInt(fmt("Africa/Douala", { lang: "en-GB", o: { hour: "2-digit", hour12: false } }), 10);
    var parts = {};
    try { new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Douala", weekday: "short", month: "2-digit", day: "2-digit" }).formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; }); } catch (e) {}
    var day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.weekday);
    var holiday = HOLIDAYS.indexOf(parts.month + "-" + parts.day) > -1;
    var open = h >= OPEN_H && h < CLOSE_H && (day < 0 || OPEN_DAYS.indexOf(day) > -1) && !holiday;
    document.querySelectorAll(".status").forEach(function (el) {
      el.classList.toggle("is-open", open);
      var t = el.querySelector("em");
      if (t) t.textContent = open ? "Bureau ouvert, on vous répond maintenant" : "Bureau fermé, laissez un message WhatsApp";
    });
  }
  tick(); setInterval(tick, 15000);

  /* ---------- Menu ---------- */
  var burger = document.querySelector(".burger");
  if (burger) burger.addEventListener("click", function () {
    var o = document.body.classList.toggle("nav-open");
    burger.setAttribute("aria-expanded", o ? "true" : "false");
  });

  /* ---------- En-tête qui se cache au défilement ---------- */
  var head = document.querySelector(".site-head"), lastY = 0;
  addEventListener("scroll", function () {
    var y = scrollY;
    if (head && !document.body.classList.contains("nav-open")) head.classList.toggle("hide", y > 300 && y > lastY);
    lastY = y;
  }, { passive: true });

  /* ---------- Apparitions ---------- */
  var watch = document.querySelectorAll(".reveal,.clip,.mapbox,.phone");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.05 });
    watch.forEach(function (el) { io.observe(el); });
  } else watch.forEach(function (el) { el.classList.add("in"); });

  /* ---------- Mot qui tourne (accueil) ---------- */
  document.querySelectorAll(".rotator").forEach(function (r) {
    var items = r.querySelectorAll("span"), i = 0;
    if (!items.length) return;
    items[0].classList.add("on");
    if (reduce) return;
    setInterval(function () {
      var cur = items[i]; cur.classList.remove("on"); cur.classList.add("out");
      setTimeout(function () { cur.classList.remove("out"); }, 850);
      i = (i + 1) % items.length; items[i].classList.add("on");
    }, 2300);
  });

  /* ---------- Parallaxe ---------- */
  var par = document.querySelectorAll("[data-parallax]");
  function parallax() {
    par.forEach(function (el) {
      var r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      var p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      el.style.transform = "translate3d(0," + (p * -70 - 50) + "px,0)";
    });
  }
  if (par.length && !reduce) { addEventListener("scroll", parallax, { passive: true }); parallax(); }

  /* ---------- Vidéos : lecture à l'écran seulement ---------- */
  // Connexion lente ou mode économie de données : on garde l'image fixe, sans télécharger la vidéo.
  var conn = navigator.connection || {};
  var slow = conn.saveData || /(^|-)2g|3g/.test(conn.effectiveType || "");
  document.querySelectorAll("video[data-autoplay]").forEach(function (v) {
    if (reduce || slow) { v.removeAttribute("autoplay"); v.preload = "none"; return; }
    v.muted = true;
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.isIntersecting ? v.play().catch(function () {}) : v.pause(); });
    }).observe(v);
  });

  /* ---------- Défilement horizontal des pays ---------- */
  var hs = document.querySelector(".hscroll");
  if (hs) {
    var track = hs.querySelector(".hs-track"), prog = hs.querySelector(".hs-progress i");
    var size = function () {
      if (innerWidth <= 900) { hs.style.height = ""; return; }
      hs.style.height = (track.scrollWidth - innerWidth + innerHeight + 80) + "px";
    };
    var move = function () {
      if (innerWidth <= 900) return;
      var r = hs.getBoundingClientRect();
      var max = track.scrollWidth - innerWidth + 64;
      var t = Math.min(Math.max(-r.top / (hs.offsetHeight - innerHeight), 0), 1);
      track.style.transform = "translate3d(" + (-t * max) + "px,0,0)";
      if (prog) prog.style.width = (t * 100) + "%";
    };
    size(); move();
    addEventListener("resize", function () { size(); move(); });
    addEventListener("load", function () { size(); move(); });
    addEventListener("scroll", move, { passive: true });
  }

  /* ---------- Carte du monde ---------- */
  document.querySelectorAll(".mapbox").forEach(function (box) {
    box.querySelectorAll(".arc").forEach(function (p) { try { p.style.setProperty("--len", Math.ceil(p.getTotalLength())); } catch (e) {} });
    box.querySelectorAll(".seg button").forEach(function (b) {
      b.addEventListener("click", function () {
        box.querySelectorAll(".seg button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        box.dataset.show = b.dataset.show;
      });
    });
    var tip = box.querySelector(".map-tip");
    box.querySelectorAll(".city").forEach(function (c) {
      var show = function () {
        var br = box.getBoundingClientRect(), cr = c.getBoundingClientRect();
        tip.innerHTML = "";
        var b = document.createElement("b"); b.textContent = c.dataset.name;
        var s = document.createElement("span"); s.textContent = c.dataset.info;
        tip.appendChild(b); tip.appendChild(s);
        tip.style.left = Math.min(Math.max(cr.left - br.left + cr.width / 2, 130), br.width - 130) + "px";
        tip.style.top = (cr.top - br.top) + "px";
        tip.classList.add("on");
      };
      c.addEventListener("mouseenter", show); c.addEventListener("focus", show); c.addEventListener("click", show);
      c.addEventListener("mouseleave", function () { tip.classList.remove("on"); });
      c.addEventListener("blur", function () { tip.classList.remove("on"); });
    });
  });

  /* ---------- Boutons magnétiques ---------- */
  if (fine && !reduce) document.querySelectorAll("[data-mag]").forEach(function (b) {
    b.addEventListener("mousemove", function (e) {
      var r = b.getBoundingClientRect();
      b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * 0.22) + "px," + ((e.clientY - r.top - r.height / 2) * 0.3) + "px)";
    });
    b.addEventListener("mouseleave", function () { b.style.transform = ""; });
  });

  /* ---------- Ouvrir WhatsApp ---------- */
  function openWA(msg) {
    var a = document.createElement("a");
    a.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
    a.target = "_blank"; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
  }

  /* ---------- Composeur de message ---------- */
  function buildMessage(form) {
    var lines = [form.dataset.wa], seen = {};
    form.querySelectorAll("[data-label]").forEach(function (el) {
      var label = el.dataset.label, val = "";
      if (el.type === "radio" || el.type === "checkbox") {
        if (seen[el.name]) return; seen[el.name] = true;
        val = Array.prototype.map.call(form.querySelectorAll('[name="' + el.name + '"]:checked'), function (c) { return c.value; }).join(", ");
      } else val = (el.value || "").trim();
      if (val) lines.push("• " + label + " : " + val);
    });
    lines.push("", form.dataset.close || "Merci de me recontacter.");
    return lines.join("\n");
  }
  document.querySelectorAll("form[data-wa]").forEach(function (form) {
    var row = form.querySelector(".send-row");
    if (row && !form.querySelector(".consent")) {
      var note = document.createElement("p"); note.className = "consent";
      note.innerHTML = 'Le message est envoyé par vous, depuis WhatsApp ou votre messagerie. Ce que vous nous confiez sert uniquement à votre demande&nbsp;: <a href="confidentialite.html">confidentialité</a>.';
      row.parentNode.insertBefore(note, row.nextSibling);
    }
    var prev = form.querySelector(".preview");
    var up = function () { if (prev) prev.textContent = buildMessage(form); };
    form.addEventListener("input", up); form.addEventListener("change", up); up();
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var via = (e.submitter && e.submitter.value) || "wa", msg = buildMessage(form);
      if (via === "mail") location.href = "mailto:agssarl237@gmail.com?subject=" + encodeURIComponent(form.dataset.subject || "Demande depuis le site") + "&body=" + encodeURIComponent(msg);
      else openWA(msg);
    });
  });

  /* ---------- Calculateur de délais ----------
     Fourchettes INDICATIVES en jours, à ajuster par AGS.     */
  var ROUTES = {
    DXB: { code: "DXB", name: "Dubaï", air: [[2, 5], [4, 8], [3, 7]], sea: [[3, 7], [25, 40], [5, 12]] },
    CHN: { code: "CAN", name: "Chine (Guangzhou)", air: [[4, 10], [6, 12], [3, 7]], sea: [[5, 12], [40, 55], [5, 12]] },
    IND: { code: "BOM", name: "Inde (Mumbai)", air: [[4, 10], [5, 10], [3, 7]], sea: [[5, 12], [30, 45], [5, 12]] },
    PAK: { code: "KHI", name: "Pakistan (Karachi)", air: [[4, 10], [5, 10], [3, 7]], sea: [[5, 12], [30, 45], [5, 12]] },
    TUR: { code: "IST", name: "Turquie (Istanbul)", air: [[3, 8], [4, 8], [3, 7]], sea: [[4, 10], [20, 35], [5, 12]] }
  };
  var calc = document.querySelector("[data-calc]");
  if (calc) {
    var q = function (s) { return calc.querySelector(s); };
    var out = function () {
      var o = ROUTES[q('[name="origin"]:checked').value], mode = q('[name="mode"]:checked').value, r = o[mode];
      var min = r[0][0] + r[1][0] + r[2][0], max = r[0][1] + r[1][1] + r[2][1];
      q("[data-from]").textContent = o.code;
      q("[data-route]").textContent = o.name + " → Douala, " + (mode === "air" ? "fret aérien" : "conteneur maritime");
      q("[data-total]").textContent = min + " à " + max + " jours";
      q("[data-s]").textContent = r[0][0] + "–" + r[0][1] + " j";
      q("[data-t]").textContent = r[1][0] + "–" + r[1][1] + " j";
      q("[data-c]").textContent = r[2][0] + "–" + r[2][1] + " j";
      var d = new Date(); d.setDate(d.getDate() + max);
      q("[data-date]").textContent = d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
      q("[data-ref]").textContent = "AGS-" + o.code + "-DLA-" + (mode === "air" ? "AF" : "SF");
    };
    calc.addEventListener("change", out); out();
  }

  /* ---------- Liste de pièces visa ----------
     Listes INDICATIVES : chaque ambassade fixe ses exigences. */
  var VISAS = {
    "canada-visiteur": { t: "Canada · visiteur", items: [
      ["Passeport valide", "Avec des pages vierges, valide pendant tout le séjour"],
      ["Photos d'identité aux normes", "Format exigé par le Canada"],
      ["Formulaires remplis en ligne", "Par vous, sur votre compte IRCC"],
      ["Relevés bancaires récents", "Preuve que vous pouvez financer le séjour"],
      ["Preuve d'activité", "Attestation de travail, registre de commerce, carte d'étudiant…"],
      ["Lettre d'invitation", "Si vous rendez visite à de la famille ou à une entreprise"],
      ["Plan de voyage", "Dates, réservations envisagées"],
      ["Biométrie", "Empreintes et photo au centre de réception des demandes"],
      ["Frais gouvernementaux payés", "Reçu de paiement à conserver"]
    ]},
    "canada-etudes": { t: "Canada · études", items: [
      ["Lettre d'acceptation", "D'un établissement d'enseignement désigné (EED)"],
      ["Attestation de la province", "CAQ pour le Québec, ou lettre d'attestation provinciale selon le cas"],
      ["Preuve de fonds", "Frais de scolarité et frais de subsistance"],
      ["Passeport valide", ""],
      ["Diplômes et relevés de notes", "Avec traductions si nécessaire"],
      ["Lettre d'explication", "Votre projet d'études, rédigée par vous"],
      ["Biométrie", "Au centre de réception des demandes"],
      ["Examen médical", "S'il est demandé"]
    ]},
    "schengen": { t: "Europe · Schengen court séjour", items: [
      ["Formulaire de demande signé", "Pour le pays de destination principale"],
      ["Passeport", "Délivré il y a moins de 10 ans, valide 3 mois après le retour"],
      ["Photos d'identité récentes", ""],
      ["Assurance voyage", "Couverture d'au moins 30 000 € dans l'espace Schengen"],
      ["Réservation de vol aller-retour", ""],
      ["Justificatif d'hébergement", "Hôtel ou attestation d'accueil"],
      ["Relevés bancaires", "Généralement des trois derniers mois"],
      ["Attestation d'emploi ou registre de commerce", "Avec autorisation de congé si salarié"],
      ["Lettre d'invitation", "Le cas échéant"],
      ["Rendez-vous de dépôt et frais de visa", "Auprès du centre désigné par le consulat"]
    ]},
    "chine": { t: "Chine", items: [
      ["Formulaire de demande", "Rempli en ligne et imprimé"],
      ["Passeport", "Valide au moins 6 mois, avec pages vierges"],
      ["Photo d'identité", "Au format chinois"],
      ["Billet aller-retour et hôtel", "Pour un visa tourisme (L)"],
      ["Lettre d'invitation d'une entreprise", "Pour un visa affaires (M)"],
      ["Admission et formulaire JW201/JW202", "Pour un visa études (X)"],
      ["Ancien visa chinois", "Copie, si vous en avez eu un"]
    ]},
    "emirats": { t: "Émirats arabes unis", items: [
      ["Passeport", "Valide au moins 6 mois"],
      ["Photo sur fond blanc", ""],
      ["Billet d'avion", "Aller-retour"],
      ["Réservation d'hôtel ou adresse d'accueil", ""],
      ["Copie de la pièce d'identité", "Selon le type de visa demandé"]
    ]}
  };
  var tool = document.querySelector("[data-visa-tool]");
  if (tool) {
    var list = tool.querySelector(".checks"), title = tool.querySelector("[data-vt]"), barI = tool.querySelector(".prog i"), cnt = tool.querySelector(".prog b");
    var cur = tool.dataset.default || "canada-visiteur";
    var key = function () { return "ags-visa-" + cur; };
    var load = function () { try { return JSON.parse(store(key()) || "[]"); } catch (e) { return []; } };
    var save = function () {
      var done = Array.prototype.map.call(list.querySelectorAll("input:checked"), function (i) { return +i.dataset.i; });
      store(key(), JSON.stringify(done)); count();
    };
    var count = function () {
      var all = list.querySelectorAll("input").length, ok = list.querySelectorAll("input:checked").length;
      barI.style.width = (all ? ok / all * 100 : 0) + "%"; cnt.textContent = ok + " / " + all;
    };
    var render = function () {
      var v = VISAS[cur], done = load(); title.textContent = v.t; list.innerHTML = "";
      v.items.forEach(function (it, i) {
        var li = document.createElement("li"), lab = document.createElement("label"), inp = document.createElement("input"), sp = document.createElement("span"), b = document.createElement("b");
        inp.type = "checkbox"; inp.dataset.i = i; inp.id = "chk-" + cur + "-" + i; inp.checked = done.indexOf(i) > -1;
        lab.setAttribute("for", inp.id); b.textContent = it[0]; sp.appendChild(b);
        if (it[1]) { var s = document.createElement("small"); s.textContent = it[1]; sp.appendChild(s); }
        lab.appendChild(inp); lab.appendChild(sp); li.appendChild(lab); list.appendChild(li);
      });
      count();
      tool.querySelectorAll("[data-v]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.v === cur ? "true" : "false"); });
    };
    list.addEventListener("change", save);
    tool.querySelectorAll("[data-v]").forEach(function (b) { b.addEventListener("click", function () { cur = b.dataset.v; render(); }); });
    var missing = function () {
      return Array.prototype.filter.call(list.querySelectorAll("input"), function (i) { return !i.checked; })
        .map(function (i) { return "• " + VISAS[cur].items[+i.dataset.i][0]; });
    };
    tool.querySelector("[data-send]").addEventListener("click", function () {
      var m = missing();
      openWA("Bonjour AGS, je prépare un dossier de visa : " + VISAS[cur].t + ".\n" +
        (m.length ? "Il me manque encore :\n" + m.join("\n") : "J'ai toutes les pièces de la liste.") + "\n\nPouvez-vous vérifier mon dossier ?");
    });
    var copyBtn = tool.querySelector("[data-copy]");
    copyBtn.addEventListener("click", function () {
      var txt = VISAS[cur].t + "\n" + VISAS[cur].items.map(function (it) { return "☐ " + it[0] + (it[1] ? " (" + it[1] + ")" : ""); }).join("\n");
      var done = function () { copyBtn.textContent = "Liste copiée"; setTimeout(function () { copyBtn.textContent = "Copier la liste"; }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, function () {});
    });
    tool.querySelector("[data-reset]").addEventListener("click", function () { store(key(), "[]"); render(); });
    render();
  }

  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
