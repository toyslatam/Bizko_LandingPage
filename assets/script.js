/* =========================================================
   BIZKO — Landing interactions
   Lightweight, no dependencies.
   ========================================================= */
(function () {
  "use strict";

  /* ---- Sticky header shadow ---- */
  var header = document.querySelector(".header");
  var onScroll = function () {
    if (window.scrollY > 8) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Mobile nav ---- */
  var nav = document.getElementById("nav");
  var toggle = document.getElementById("navToggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("mobile-open");
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll(".nav__links a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("mobile-open");
        toggle.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---- FAQ accordion ---- */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var q = item.querySelector(".faq-q");
    var a = item.querySelector(".faq-a");
    q.setAttribute("aria-expanded", "false");
    q.addEventListener("click", function () {
      var isOpen = item.classList.contains("open");
      // close others
      document.querySelectorAll(".faq-item.open").forEach(function (o) {
        if (o !== item) {
          o.classList.remove("open");
          o.querySelector(".faq-a").style.maxHeight = null;
          o.querySelector(".faq-q").setAttribute("aria-expanded", "false");
        }
      });
      if (isOpen) {
        item.classList.remove("open");
        a.style.maxHeight = null;
        q.setAttribute("aria-expanded", "false");
      } else {
        item.classList.add("open");
        a.style.maxHeight = a.scrollHeight + "px";
        q.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ---- Demo module switcher (with ARIA tabs) ---- */
  var tabs = document.querySelectorAll(".demo__tab");
  tabs.forEach(function (tab) {
    var target = tab.getAttribute("data-demo");
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", target);
    tab.setAttribute("aria-selected", tab.classList.contains("active") ? "true" : "false");
    var panel = document.getElementById(target);
    if (panel) panel.setAttribute("role", "tabpanel");
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) { t.classList.remove("active"); t.setAttribute("aria-selected", "false"); });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      document.querySelectorAll(".demo__panel").forEach(function (p) {
        p.classList.toggle("active", p.id === target);
      });
    });
  });

  /* ---- Pricing: single source of truth (config) + month/year toggle ---- */
  var PLANS = (window.BIZKO_CONFIG && window.BIZKO_CONFIG.plans) || null;
  function applyPrices(cycle) {
    var key = cycle === "year" ? "y" : "m";
    // Big plan numbers (cards)
    document.querySelectorAll(".plan__price .amt[data-plan]").forEach(function (amt) {
      var plan = amt.getAttribute("data-plan");
      var v = (PLANS && PLANS[plan]) ? PLANS[plan][key]
            : amt.getAttribute(cycle === "year" ? "data-y" : "data-m");
      if (v != null) amt.textContent = v;
    });
    // Comparison-table headers — kept in sync so prices never diverge
    document.querySelectorAll(".pprice[data-plan]").forEach(function (p) {
      var plan = p.getAttribute("data-plan");
      if (PLANS && PLANS[plan]) p.textContent = "US$" + PLANS[plan][key] + "/mes";
    });
    document.querySelectorAll("[data-note-month]").forEach(function (n) {
      n.style.display = cycle === "year" ? "none" : "";
    });
    document.querySelectorAll("[data-note-year]").forEach(function (n) {
      n.style.display = cycle === "year" ? "" : "none";
    });
  }
  applyPrices("month"); // on load: prices come from config
  var cycleBtns = document.querySelectorAll(".pricing-toggle button");
  cycleBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var cycle = btn.getAttribute("data-cycle");
      cycleBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      applyPrices(cycle);
    });
  });

  /* ---- Reveal on scroll ---- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (r) { io.observe(r); });
  } else {
    reveals.forEach(function (r) { r.classList.add("in"); });
  }

  /* ---- Product gallery lightbox ---- */
  (function () {
    var lb = document.getElementById("lightbox");
    if (!lb) return;
    var items = Array.prototype.slice.call(document.querySelectorAll(".gal-item"));
    var stage = document.getElementById("lbStage");
    var lbNum = document.getElementById("lbNum");
    var lbTitle = document.getElementById("lbTitle");
    var lbTag = document.getElementById("lbTag");
    var current = 0;

    function render(i) {
      current = (i + items.length) % items.length;
      var item = items[current];
      var frame = item.querySelector(".frame");
      stage.innerHTML = "";
      if (frame) stage.appendChild(frame.cloneNode(true));
      lbNum.textContent = item.getAttribute("data-n") || "";
      lbTitle.textContent = item.getAttribute("data-title") || "";
      var demo = item.querySelector(".gal-badge.is-demo");
      lbTag.style.display = demo ? "" : "none";
      stage.scrollTop = 0;
    }
    function open(i) {
      render(i);
      lb.classList.add("open");
      document.body.classList.add("lb-open");
    }
    function close() {
      lb.classList.remove("open");
      document.body.classList.remove("lb-open");
      stage.innerHTML = "";
    }

    items.forEach(function (item, i) {
      item.addEventListener("click", function () { open(i); });
    });
    document.getElementById("lbClose").addEventListener("click", close);
    document.getElementById("lbNext").addEventListener("click", function () { render(current + 1); });
    document.getElementById("lbPrev").addEventListener("click", function () { render(current - 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") render(current + 1);
      else if (e.key === "ArrowLeft") render(current - 1);
    });
  })();

  /* ---- Contact: WhatsApp + email + form ----
     Values come from assets/config.js (window.BIZKO_CONFIG).        */
  var CFG = window.BIZKO_CONFIG || {};
  var BIZKO_WA = CFG.whatsapp || "573116521878";          // fallback por si falta config
  var BIZKO_EMAIL = CFG.email || "holabizkoapp@outlook.com";

  (function () {
    function waLink(text) {
      return "https://wa.me/" + BIZKO_WA + "?text=" + encodeURIComponent(text || CFG.waText || "Hola bizko 👋 Quiero empezar con mi negocio.");
    }
    function mailLink(subject, body) {
      return "mailto:" + BIZKO_EMAIL +
        "?subject=" + encodeURIComponent(subject || CFG.mailSubject || "Quiero conocer bizko") +
        "&body=" + encodeURIComponent(body || CFG.mailBody || "Hola, me interesa bizko para mi negocio.");
    }
    // Wire direct-contact links
    document.querySelectorAll(".js-wa").forEach(function (a) { a.setAttribute("href", waLink()); a.setAttribute("target", "_blank"); a.setAttribute("rel", "noopener"); });
    document.querySelectorAll(".js-mail, .js-mail-text").forEach(function (a) { a.setAttribute("href", mailLink()); });

    var form = document.getElementById("contactForm");
    if (!form) return;
    var okBox = document.getElementById("formOk");

    function val(id) { var el = document.getElementById(id); return el ? el.value.trim() : ""; }
    function markInvalid(id, bad) {
      var el = document.getElementById(id);
      if (el) el.classList.toggle("invalid", !!bad);
      return el;
    }
    function compose() {
      var name = val("cf-name"), biz = val("cf-biz"), type = val("cf-type"),
          wa = val("cf-wa"), email = val("cf-mail"), msg = val("cf-msg");
      var lines = ["Hola bizko 👋 Quiero empezar con mi negocio.", ""];
      lines.push("Nombre: " + name);
      if (biz) lines.push("Negocio: " + biz);
      if (type) lines.push("Tipo: " + type);
      if (wa) lines.push("WhatsApp: " + wa);
      if (email) lines.push("Correo: " + email);
      if (msg) lines.push("Mensaje: " + msg);
      return lines.join("\n");
    }
    function openUrl(url) {
      var w = window.open(url, "_blank");
      if (!w) window.location.href = url;
    }
    function showOk() {
      if (okBox) { form.style.display = "none"; okBox.classList.add("show"); }
    }
    function send(via) {
      var name = val("cf-name"), wa = val("cf-wa"), email = val("cf-mail");
      var ok = true;
      if (!name) { markInvalid("cf-name", true); ok = false; } else markInvalid("cf-name", false);
      if (via === "whatsapp") {
        if (!wa) { markInvalid("cf-wa", true); ok = false; } else markInvalid("cf-wa", false);
      } else {
        // email path: need an email, else fall back to whatsapp number requirement
        if (!email) { markInvalid("cf-mail", true); ok = false; } else markInvalid("cf-mail", false);
      }
      if (!ok) { var bad = form.querySelector(".invalid"); if (bad) bad.focus(); return; }

      var body = compose();
      if (via === "whatsapp") openUrl(waLink(body));
      else openUrl(mailLink("Quiero empezar con bizko — " + name, body));
      showOk();
    }

    form.addEventListener("submit", function (e) { e.preventDefault(); send("whatsapp"); });
    var emailBtn = form.querySelector('[data-send="email"]');
    if (emailBtn) emailBtn.addEventListener("click", function () { send("email"); });
    form.querySelectorAll(".field").forEach(function (f) {
      f.addEventListener("input", function () { f.classList.remove("invalid"); });
    });
  })();

  /* ---- Smooth-scroll offset for sticky header on anchor clicks ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href");
      if (id === "#" || id.length < 2) return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      var y = el.getBoundingClientRect().top + window.scrollY - 74;
      window.scrollTo({ top: y, behavior: "smooth" });
    });
  });
})();
