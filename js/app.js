(function () {
  const S = window.SITE;
  const ORDER = ["profile", "energy", "sports", "build", "log", "contact"];
  let lang = localStorage.getItem("mp-lang") || ((navigator.language || "en").startsWith("es") ? "es" : "en");

  const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
  const get = (obj, path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), obj);
  const chips = (arr) => `<ul class="chips">${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const badgeClass = (s) => (/SHIPPED|ENTREGADO|PUBLISHED|PUBLICADA/.test(s) ? "up" : /PROGRESS|CURSO|STEP|PASO/.test(s) ? "flat" : "new");
  const kpis = (arr) => arr.length ? `<div class="kpis">${arr.map(([k, v, s]) =>
    `<div class="kpi"><div class="kpi-k">${esc(k)}</div><div class="kpi-v">${esc(v)}</div><div class="kpi-s">${esc(s)}</div></div>`).join("")}</div>` : "";
  const head = (id, d) => {
    const fn = document.getElementById(id).dataset.fn;
    return `<header class="panel-head"><span class="panel-fn">${fn}</span><h2 class="panel-title">${esc(d.title)}</h2><span class="panel-sub">${esc(d.sub)}</span></header>`;
  };
  const link = (url, note, label) => url
    ? `<a class="item-link" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a>`
    : (note ? `<span class="item-link muted">${esc(note)}</span>` : "");
  const watch = (title, arr) => `<div class="watch"><h3>${esc(title)}</h3><ul>${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`;

  function project(p, repoLabel) {
    const body = `<div class="item-top"><span class="item-tag">${esc(p.tag)}</span><span class="badge ${badgeClass(p.status)}">${esc(p.status)}</span></div>
      <h4 class="item-name">${esc(p.name)}</h4>
      <p>${esc(p.desc)}</p>
      ${p.mine ? `<p class="mine">${esc(p.mine)}</p>` : ""}
      ${kpis(p.kpis || [])}
      <div class="item-foot">${chips(p.stack || [])}${link(p.link, p.linkNote, repoLabel)}</div>`;
    return p.soon
      ? `<article class="item soon"><div class="soon-body" aria-hidden="true">${body}</div><div class="soon-label">${esc(p.soon)} · ${esc(p.name)}</div></article>`
      : `<article class="item">${body}</article>`;
  }

  /* Bar chart of yearly hotspots, drawn as inline SVG in the site's palette */
  function hotspotChart(data, title, note, locale) {
    const W = 640, H = 300, L = 70, R = 8, T = 16, B = 44;
    const max = 110000, bw = (W - L - R) / data.length;
    const y = (v) => T + (H - T - B) * (1 - v / max);
    const fmt = (v) => v.toLocaleString(locale);
    const grid = [0, 50000, 100000].map((v) =>
      `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="hs-grid"/><text x="${L - 10}" y="${y(v) + 8}" class="hs-ax" text-anchor="end">${v / 1000}k</text>`).join("");
    const bars = data.map(([yr, v], i) => {
      const x = L + i * bw + bw * 0.15, h = y(0) - y(v);
      const label = ([2000, 2005, 2010, 2016, 2022].includes(yr)) ? `<text x="${x + bw * 0.35}" y="${H - 10}" class="hs-ax" text-anchor="middle">${yr}</text>` : "";
      return `<rect x="${x}" y="${y(v)}" width="${bw * 0.7}" height="${h}" class="${yr >= 2016 ? "hs-hot" : "hs-bar"}"><title>${yr}: ${fmt(v)}</title></rect>${label}`;
    }).join("");
    return `<figure class="hs"><figcaption>${esc(title)}</figcaption>
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}">${grid}${bars}</svg>
      <p class="hs-note">${esc(note)}</p></figure>`;
  }

  function render() {
    const T = S[lang];
    const repo = lang === "es" ? "Ver repositorio" : "View repository";
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-k]").forEach((el) => { el.textContent = get(T, el.dataset.k) || ""; });
    document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));

    document.querySelector(".nav").innerHTML = ORDER.map((id, i) =>
      `<a href="#${id}" data-id="${id}"><span class="fn">${i + 1}</span><span class="lbl">${esc(T.nav[id])}</span></a>`).join("");

    const tapeHtml = S.tape.map(([k, v, c]) => `<span class="tape-item"><b>${esc(k)}</b><span class="${c}">${esc(v)}</span></span>`).join("");
    document.getElementById("tape").innerHTML = tapeHtml + tapeHtml;

    const P = T.profile;
    document.getElementById("profile").innerHTML = head("profile", P) + `<div class="panel-body">
      <div class="profile-top">
        <figure class="portrait"><img src="img/mateo.jpg" width="480" height="480" alt="${esc(lang === "es" ? "Foto de Mateo Peñuela" : "Photo of Mateo Peñuela")}"></figure>
        <div class="prose">${P.body.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
      </div>
      <div class="grid" style="margin:20px 0">${P.stats.map(([k, v]) => `<div class="stat"><div class="stat-k">${esc(k)}</div><div class="stat-v">${esc(v)}</div></div>`).join("")}</div>
      <h3>${esc(P.toolsTitle)}</h3>${chips(P.tools)}</div>`;

    const E = T.energy;
    document.getElementById("energy").innerHTML = head("energy", E) + `<div class="panel-body">
      ${E.items.map((p) => project(p, repo)).join("")}${watch(E.watchTitle, E.watch)}</div>`;

    const SP = T.sports, it = SP.item;
    document.getElementById("sports").innerHTML = head("sports", SP) + `<div class="panel-body">
      <batalla-replay lang="${lang}"></batalla-replay>
      <p class="lead">${esc(SP.lead)}</p>
      <article class="item">
        <div class="item-top"><span class="item-tag">${esc(it.tag)}</span><span class="badge flat">${esc(it.status)}</span></div>
        <h4 class="item-name">${esc(it.name)}</h4>
        <div class="two">
          <div><p>${esc(it.desc)}</p>${kpis(it.kpis)}<p class="mine">${esc(it.note)}</p></div>
          <div><h3>${esc(it.roadmapTitle)}</h3><ul class="roadmap">${it.roadmap.map(([d, s]) => `<li class="${d ? "done" : ""}">${esc(s)}</li>`).join("")}</ul></div>
        </div>
        <div class="item-foot">${chips(["Python", "pandas", "scikit-learn", "Colab"])}${link(it.link, null, repo)}</div>
      </article>
      ${watch(SP.watchTitle, SP.watch)}</div>`;

    const B = T.build;
    const F = B.feature;
    const featureHtml = F ? `<article class="item">
      <div class="item-top"><span class="item-tag">${esc(F.tag)}</span><span class="badge ${badgeClass(F.status)}">${esc(F.status)}</span></div>
      <h4 class="item-name">${esc(F.name)}</h4>
      <div class="two">
        <div><p>${esc(F.desc)}</p><p class="mine">${esc(F.mine)}</p></div>
        <div>${hotspotChart(S.hotspots, F.chartTitle, F.chartNote, lang === "es" ? "es-CO" : "en-GB")}</div>
      </div>
      ${kpis(F.kpis)}
      <div class="item-foot">${chips(F.stack)}${link(S.thesisPdf, null, F.linkLabel)}</div>
    </article>` : "";
    document.getElementById("build").innerHTML = head("build", B) + `<div class="panel-body">${featureHtml}<div class="grid">
      ${B.items.map((b) => `<article class="item" style="margin:0"><h4 class="item-name" style="font-size:22px">${esc(b.name)}</h4><p>${esc(b.desc)}</p>
        <div class="item-foot">${chips(b.stack)}${link(b.link, B.privateNote, repo)}</div></article>`).join("")}</div></div>`;

    const L = T.log;
    const rows = (arr) => `<table class="rows"><tbody>${arr.map((r) =>
      `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}${r[2] ? `<span class="org">${esc(r[2])}</span>` : ""}</td></tr>`).join("")}</tbody></table>`;
    document.getElementById("log").innerHTML = head("log", L) + `<div class="panel-body">
      <div class="two"><div><h3>${esc(L.expTitle)}</h3>${rows(L.exp)}</div><div><h3>${esc(L.hlTitle)}</h3>${rows(L.hl)}</div></div></div>`;

    const C = T.contact;
    document.getElementById("contact").innerHTML = head("contact", C) + `<div class="panel-body">
      <p class="lead">${esc(C.body)}</p>
      <div class="contact-lines">
        <div><span>EMAIL</span><a href="mailto:${esc(S.links.email)}">${esc(S.links.email)}</a></div>
        <div><span>LINKEDIN</span><a href="${esc(S.links.linkedin)}" target="_blank" rel="noopener">mateo-peñuela ↗</a></div>
        <div><span>GITHUB</span><a href="${esc(S.links.github)}" target="_blank" rel="noopener">mateo-penuela ↗</a></div>
        <div><span>LOC</span>${esc(C.loc)}</div>
      </div></div>`;

    onScroll();
    clock();
  }

  /* ---- command bar ---- */
  const ALIASES = { PROFILE: "profile", PERFIL: "profile", ENERGY: "energy", ENERGIA: "energy", ENERGÍA: "energy", SPORTS: "sports", DEPORTES: "sports", MATCH: "sports", FOOTBALL: "sports", BUILD: "build", PROJ: "build", LOG: "log", CV: "log", CONTACT: "contact", CONTACTO: "contact" };
  function go(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  document.getElementById("cmd").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("cmd-in");
    const hint = document.getElementById("cmd-hint");
    const word = input.value.trim().toUpperCase().split(/\s+/)[0];
    const id = ALIASES[word] || (/^[1-6]$/.test(word) ? ORDER[+word - 1] : null);
    if (id) { hint.classList.remove("err"); hint.textContent = S[lang].cmdHint; input.value = ""; input.blur(); go(id); }
    else { hint.classList.add("err"); hint.textContent = word === "HELP" || word === "AYUDA" ? S[lang].cmdHint : S[lang].cmdUnknown; }
  });

  /* ---- keyboard ---- */
  document.addEventListener("keydown", (e) => {
    const typing = /INPUT|TEXTAREA/.test(document.activeElement.tagName);
    if (e.key === "/" && !typing) { e.preventDefault(); window.scrollTo({ top: 0 }); document.getElementById("cmd-in").focus(); return; }
    if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^[1-6]$/.test(e.key)) { go(ORDER[+e.key - 1]); return; }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const i = ORDER.indexOf(current);
      const n = e.key === "ArrowDown" ? Math.min(ORDER.length - 1, i + 1) : i - 1;
      n < 0 ? window.scrollTo({ top: 0, behavior: "smooth" }) : go(ORDER[n]);
    }
    if (e.key === "Escape") window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---- status bar ---- */
  let current = "profile";
  function onScroll() {
    const y = window.scrollY + window.innerHeight * 0.35;
    let cur = null;
    ORDER.forEach((id) => { const el = document.getElementById(id); if (el && el.offsetTop <= y) cur = id; });
    current = cur || "profile";
    const max = document.documentElement.scrollHeight - window.innerHeight;
    document.getElementById("st-prog").style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
    document.getElementById("st-sec").textContent = cur ? S[lang].nav[cur].toUpperCase() : "—";
    document.querySelectorAll(".nav a").forEach((a) => a.setAttribute("aria-current", String(a.dataset.id === cur)));
  }
  function clock() {
    const now = new Date();
    const t = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", hour: "2-digit", minute: "2-digit", weekday: "short" }).formatToParts(now);
    const p = Object.fromEntries(t.map((x) => [x.type, x.value]));
    const h = +p.hour, wk = !["Sat", "Sun"].includes(p.weekday);
    const open = wk && h >= 8 && h < 17;
    document.getElementById("st-clock").textContent = `${p.hour}:${p.minute}`;
    const m = document.getElementById("st-mkt");
    m.textContent = open ? S[lang].status.open : S[lang].status.closed;
    m.className = "mkt " + (open ? "open" : "closed");
  }

  document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => {
    lang = b.dataset.lang; localStorage.setItem("mp-lang", lang); render();
  }));
  window.addEventListener("scroll", onScroll, { passive: true });
  setInterval(clock, 30000);
  render();
})();
