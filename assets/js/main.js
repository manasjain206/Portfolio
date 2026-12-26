/* Renders the page from content/data.js. No build step, no dependencies. */
(function () {
  "use strict";
  var D = window.PORTFOLIO;
  if (!D) { console.error("content/data.js did not load"); return; }

  var $  = function (s, r) { return (r || document).querySelector(s); };
  var el = function (tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  var dig = function (path) {
    return path.split(".").reduce(function (o, k) { return o && o[k]; }, D);
  };

  /* simple text bindings */
  document.querySelectorAll("[data-bind]").forEach(function (n) {
    var v = dig(n.getAttribute("data-bind"));
    if (typeof v === "string") n.textContent = v;
  });

  document.title = D.meta.siteTitle || document.title;

  /* ── hero ledger ───────────────────────────────────────── */
  var led = $("#heroLedger");
  (D.hero.register || []).forEach(function (r) {
    var row = el("div", "lrow");
    row.appendChild(el("dt", null, r.k));
    var dd = el("dd", "lval", r.v);
    row.appendChild(dd);
    row.appendChild(el("p", "lnote", r.n));
    led.appendChild(row);
  });

  /* ── practice ──────────────────────────────────────────── */
  var ab = $("#aboutProse");
  (D.about.columns || []).forEach(function (p) { ab.appendChild(el("p", null, p)); });

  /* ── work entries ──────────────────────────────────────── */
  var TYPE_LABEL = {
    platform: "Platform", product: "Products", data: "Data & reporting",
    ai: "AI systems", infra: "Infrastructure"
  };
  var entries = $("#workEntries");
  var openId = 0;

  (D.work || []).forEach(function (w, i) {
    var wrap = el("article", "entry");
    wrap.dataset.type = w.type || "";
    wrap.dataset.open = "false";

    var id = "entry-" + i;
    var head = el("button", "entry__head");
    head.type = "button";
    head.setAttribute("aria-expanded", "false");
    head.setAttribute("aria-controls", id);

    head.appendChild(el("span", "entry__year", w.year || ""));

    var mid = el("span", "entry__mid");
    mid.appendChild(el("span", "entry__name", w.name));
    mid.appendChild(el("span", "entry__summary", w.summary));
    if (w.role) mid.appendChild(el("span", "entry__role", w.role));
    head.appendChild(mid);
    head.appendChild(el("span", "entry__sign", "+"));

    var panel = el("div", "entry__panel");
    panel.id = id;
    var pin = el("div", "entry__panelIn");
    var body = el("div", "entry__body");
    body.appendChild(el("div"));             /* spacer under the year column */

    var right = el("div");
    var ul = el("ul", "entry__detail");
    (w.detail || []).forEach(function (d) { ul.appendChild(el("li", null, d)); });
    right.appendChild(ul);

    if (w.figures && w.figures.length) {
      var figs = el("div", "entry__figs");
      w.figures.forEach(function (f) {
        var fg = el("div", "entry__fig");
        fg.appendChild(el("b", null, f[1]));
        fg.appendChild(el("span", null, f[0]));
        figs.appendChild(fg);
      });
      right.appendChild(figs);
    }
    if (w.stack && w.stack.length) {
      var st = el("div", "stack");
      w.stack.forEach(function (s) { st.appendChild(el("span", null, s)); });
      right.appendChild(st);
    }

    body.appendChild(right);
    pin.appendChild(body);
    panel.appendChild(pin);

    head.addEventListener("click", function () {
      var open = wrap.dataset.open === "true";
      wrap.dataset.open = open ? "false" : "true";
      head.setAttribute("aria-expanded", String(!open));
      head.querySelector(".entry__sign").textContent = open ? "+" : "\u2212";
    });

    wrap.appendChild(head);
    wrap.appendChild(panel);
    entries.appendChild(wrap);
  });

  /* open the first entry so the page never reads as a bare list */
  var first = entries.querySelector(".entry");
  if (first) {
    first.dataset.open = "true";
    first.querySelector(".entry__head").setAttribute("aria-expanded", "true");
    first.querySelector(".entry__sign").textContent = "\u2212";
  }

  /* ── filters ───────────────────────────────────────────── */
  var types = [];
  (D.work || []).forEach(function (w) { if (w.type && types.indexOf(w.type) < 0) types.push(w.type); });
  var fbox = $("#workFilters");
  var makeBtn = function (label, value) {
    var b = el("button", null, label);
    b.type = "button";
    b.dataset.value = value;
    b.setAttribute("aria-pressed", value === "all" ? "true" : "false");
    b.addEventListener("click", function () {
      fbox.querySelectorAll("button").forEach(function (o) {
        o.setAttribute("aria-pressed", String(o === b));
      });
      entries.querySelectorAll(".entry").forEach(function (e) {
        e.hidden = !(value === "all" || e.dataset.type === value);
      });
    });
    return b;
  };
  fbox.appendChild(makeBtn("Everything", "all"));
  types.forEach(function (t) { fbox.appendChild(makeBtn(TYPE_LABEL[t] || t, t)); });

  /* ── incidents ─────────────────────────────────────────── */
  var inc = $("#incidentList");
  ((D.incidents && D.incidents.rows) || []).forEach(function (r) {
    var row = el("div", "inc");
    row.appendChild(el("div", "inc__date", r.date || ""));
    var mid = el("div");
    mid.appendChild(el("p", "inc__problem", r.problem));
    if (r.cause) {
      var c = el("p", "inc__cause");
      c.appendChild(el("i", null, "Cause. "));
      c.appendChild(document.createTextNode(r.cause));
      mid.appendChild(c);
    }
    if (r.fix) {
      var f = el("p", "inc__fix");
      f.appendChild(el("i", null, "Fix. "));
      f.appendChild(document.createTextNode(r.fix));
      mid.appendChild(f);
    }
    row.appendChild(mid);
    row.appendChild(el("div", "inc__result", r.result || ""));
    inc.appendChild(row);
  });

  /* ── tools ─────────────────────────────────────────────── */
  var tl = $("#toolList");
  ((D.skills && D.skills.groups) || []).forEach(function (g) {
    var row = el("div", "tgroup");
    row.appendChild(el("dt", null, g.label));
    var dd = el("dd");
    g.items.forEach(function (it) { dd.appendChild(el("span", null, it)); });
    row.appendChild(dd);
    tl.appendChild(row);
  });

  /* ── experience ────────────────────────────────────────── */
  var ex = $("#expList");
  (D.experience || []).forEach(function (j) {
    var box = el("div", "job");
    var head = el("div", "job__head");
    head.appendChild(el("h3", "job__title", j.title));
    if (j.org) head.appendChild(el("span", "job__org", j.org));
    var when = [j.from, j.to].filter(Boolean).join(" — ");
    if (when) head.appendChild(el("span", "job__when", when + (j.place ? ", " + j.place : "")));
    box.appendChild(head);
    if (j.points && j.points.length) {
      var ul = el("ul", "job__points");
      j.points.forEach(function (p) { ul.appendChild(el("li", null, p)); });
      box.appendChild(ul);
    }
    ex.appendChild(box);
  });
  if ((D.education || []).length) {
    var ed = el("dl", "edu");
    ed.appendChild(el("dt", null, "Education"));
    var edd = el("dd");
    D.education.forEach(function (e) {
      edd.appendChild(el("div", null, [e.title, e.org, e.year].filter(Boolean).join(", ")));
    });
    ed.appendChild(edd);
    ex.appendChild(ed);
  }

  /* ── contact ───────────────────────────────────────────── */
  var cl = $("#contactList");
  var add = function (label, value, href) {
    if (!value) return;
    var li = el("li");
    var node = href ? el("a") : el("span", "c");
    if (href) { node.href = href; if (/^https?:/.test(href)) { node.target = "_blank"; node.rel = "noopener"; } }
    node.appendChild(el("span", null, value));
    node.appendChild(el("b", null, label));
    li.appendChild(node);
    cl.appendChild(li);
  };
  add("Email", D.meta.email, "mailto:" + D.meta.email);
  add("Phone", D.meta.phone, "tel:" + String(D.meta.phone).replace(/\s/g, ""));
  if (D.meta.linkedin) add("LinkedIn", D.meta.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""), D.meta.linkedin);
  if (D.meta.github)   add("GitHub",   D.meta.github.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""), D.meta.github);
  add("Based in", D.meta.location, null);

  /* ── foot ──────────────────────────────────────────────── */
  $("#footName").textContent = D.meta.name;
  $("#footYear").textContent = "Updated " + new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" });
})();
