/* Grupo Primo Importaciones — comportamiento del sitio */
(function () {
  "use strict";
  var C = window.GPI_CONFIG || {};
  var SKUS = window.GPI_SKUS || [];
  var RECETAS = window.GPI_RECETAS || [];
  var DIST = window.GPI_DISTRIBUIDORES || [];
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var store = {
    get: function (k, t) { try { return (t || localStorage).getItem(k); } catch (e) { return null; } },
    set: function (k, v, t) { try { (t || localStorage).setItem(k, v); } catch (e) {} }
  };
  var ss = (function () { try { return sessionStorage; } catch (e) { return null; } })();
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function bi(es, en) { return '<span lang="es">' + esc(es) + '</span><span lang="en">' + esc(en == null ? es : en) + "</span>"; }
  function img(id) { return "assets/img/botellas/" + id + ".webp"; }
  var params = new URLSearchParams(location.search);

  /* ---------- idioma ---------- */
  function setLang(l) {
    l = l === "en" ? "en" : "es";
    root.setAttribute("data-lang", l);
    root.setAttribute("lang", l === "en" ? "en" : "es-MX");
    store.set("gpi_lang", l);
    $$(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === l)); });
    var t = root.getAttribute("data-title-" + l); if (t) document.title = t;
    $$("[data-ph-es]").forEach(function (el) { el.placeholder = el.getAttribute("data-ph-" + l) || ""; });
    $$("option[data-en]").forEach(function (o) { if (!o.dataset.es) o.dataset.es = o.textContent; o.textContent = l === "en" ? o.dataset.en : o.dataset.es; });
  }
  var startLang = params.get("lang") || store.get("gpi_lang") || ((navigator.language || "es").toLowerCase().indexOf("en") === 0 ? "en" : "es");
  setLang(startLang);
  $$(".lang button").forEach(function (b) { b.addEventListener("click", function () { setLang(b.dataset.lang); }); });

  /* ---------- filtro de edad ---------- */
  var gate = $("#gate");
  if (gate) {
    var ok = store.get("gpi_edad", ss) === "1" || store.get("gpi_edad") === "1";
    if (!ok) { gate.hidden = false; document.body.classList.add("no-scroll"); var y = $("#gate-yes"); if (y) y.focus(); }
    $("#gate-yes").addEventListener("click", function () {
      store.set("gpi_edad", "1", ss); store.set("gpi_edad", "1");
      gate.hidden = true; document.body.classList.remove("no-scroll");
    });
    $("#gate-no").addEventListener("click", function () { $("#gate-msg").hidden = false; });
  }

  /* ---------- menú móvil ---------- */
  var menuBtn = $(".menu-btn"), nav = $("#nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("no-scroll", open);
    });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); document.body.classList.remove("no-scroll"); }); });
  }

  /* ---------- datos de contacto en todo el sitio ---------- */
  $$("[data-email]").forEach(function (a) { a.href = "mailto:" + C.email; a.textContent = C.email; });
  $$("[data-whatsapp]").forEach(function (el) {
    if (!C.whatsapp) { (el.closest("li") || el).hidden = true; return; }
    var num = C.whatsapp.replace(/^52(1)?/, "");
    el.href = "https://wa.me/" + C.whatsapp;
    el.textContent = "(" + num.slice(0, 2) + ") " + num.slice(2, 6) + " " + num.slice(6) + (el.hasAttribute("data-con-nombre") && C.whatsappNombre ? ", " + C.whatsappNombre : "");
  });
  $$("[data-ig-gpi]").forEach(function (el) {
    if (!C.instagramGPI) { (el.closest("li") || el).hidden = true; return; }
    el.href = "https://instagram.com/" + C.instagramGPI; el.textContent = "@" + C.instagramGPI;
  });
  $$("[data-ig-giffard]").forEach(function (el) { el.href = "https://instagram.com/" + C.instagramGiffard; });
  $$("[data-wa-nombre]").forEach(function (el) { el.textContent = C.whatsappNombre || ""; });
  $$("[data-horario]").forEach(function (el) { el.innerHTML = bi(C.horarioEs || "", C.horarioEn || C.horarioEs || ""); });
  var cuentas = $("#cuentas");
  if (cuentas) cuentas.innerHTML = (window.GPI_CUENTAS || []).map(function (c) { return "<li><b>" + esc(c.nombre) + "</b><span>" + bi(c.es, c.en) + "</span></li>"; }).join("");
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- barra de botellas ---------- */
  var shelf = $("#shelf");
  if (shelf) {
    var order = ["menthe-pastille","violette","sureau","cassis-bourgogne","banane","mandarine","rose","passion","abricot","rhubarbe","gingembre","marasquin","lichi","vanille","cacao-blanc","curacao-triple-sec","framboise","grenade","mangue","poire","ananas","espelette"];
    var item = function (id, i, dup) {
      var s = SKUS.filter(function (x) { return x.id === id; })[0]; if (!s) return "";
      return '<a href="giffard.html#' + id + '" style="--c:' + (s.c || "#e9e4dc") + '"' + (dup ? ' aria-hidden="true" tabindex="-1"' : "") + '><span class="disc"></span><img src="' + img(id) + '" alt="' + (dup ? "" : "Giffard " + esc(s.fr)) + '" loading="lazy" decoding="async"><em>' + bi(s.es, s.en) + "</em></a>";
    };
    shelf.innerHTML = order.map(function (id, i) { return item(id, i, false); }).join("") + order.map(function (id, i) { return item(id, i, true); }).join("");
  }

  /* ---------- catálogo ---------- */
  var cat = $("#catalogo-grid");
  if (cat) {
    var tiers = [
      { k: "esencial", es: "Esenciales de barra", en: "Bar essentials", des: "Los sabores que sostienen una carta de coctelería. Siempre en inventario.", den: "The flavours a cocktail list is built on. Always in stock." },
      { k: "firma", es: "Licores de firma", en: "Signature liqueurs", des: "Para cocteles de autor y cartas que buscan diferenciarse.", den: "For signature serves and menus that want to stand out." },
      { k: "especialidad", es: "Especialidades", en: "Specialities", des: "Disponibles bajo pedido para proyectos específicos.", den: "Available on request for specific projects." }
    ];
    cat.innerHTML = tiers.map(function (t) {
      var items = SKUS.filter(function (s) { return s.grupo === t.k; });
      return '<section class="tier" data-tier="' + t.k + '"><div class="tier-title"><h3>' + bi(t.es, t.en) + "</h3><p>" + bi(t.des, t.den) + '</p></div><div class="skus">' +
        items.map(function (s) {
          return '<article class="sku" id="' + s.id + '" data-grupo="' + s.grupo + '"' + (s.nuevo ? ' data-nuevo="1"' : "") + '><div class="vis" style="--c:' + (s.c || "#e9e4dc") + '">' +
            (s.nuevo ? '<span class="tag nuevo">' + bi("Nuevo", "New") + "</span>" : "") +
            '<img src="' + img(s.id) + '" alt="Botella Giffard ' + esc(s.fr) + '" loading="lazy" decoding="async"></div><div class="body"><h3>' + bi(s.es, s.en) +
            '</h3><p class="fr">' + bi(s.fr, s.frEn || s.fr) + '</p><p class="notes">' + bi(s.nes, s.nen) + '</p><div class="meta"><span><b>' + s.abv + "%</b> " + bi("alc. vol.", "ABV") + "</span><span>700 ml</span></div>" + (s.ficha ? '<a class="ficha" href="assets/fichas/giffard-' + s.id + '-ficha-tecnica.pdf" target="_blank" rel="noopener">' + bi("Ficha técnica (PDF)", "Spec sheet (PDF)") + "</a>" : "") + "</div></article>";
        }).join("") + "</div></section>";
    }).join("");
    var fbtns = $$(".filters button");
    fbtns.forEach(function (b) {
      b.addEventListener("click", function () {
        var f = b.dataset.f;
        fbtns.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        $$(".tier", cat).forEach(function (t) {
          var vis = 0;
          $$(".sku", t).forEach(function (s) {
            var show = f === "todos" || (f === "nuevo" ? s.dataset.nuevo === "1" : s.dataset.grupo === f);
            s.hidden = !show; if (show) vis++;
          });
          t.hidden = vis === 0;
        });
      });
    });
    $$(".filters [data-count]").forEach(function (el) {
      var f = el.dataset.count;
      el.textContent = SKUS.filter(function (s) { return f === "todos" || (f === "nuevo" ? s.nuevo : s.grupo === f); }).length;
    });
  }

  /* ---------- recetas ---------- */
  function recetaHTML(r) {
    var s = SKUS.filter(function (x) { return x.id === r.bottle; })[0] || {};
    return '<article class="ck" id="' + r.id + '"><div class="ck-visual" style="--tint:' + r.tint + '"><span class="uses">' + bi("Con Giffard " + s.es, "With Giffard " + s.en) +
      '</span><img src="' + img(r.bottle) + '" alt="Botella Giffard ' + esc(s.fr) + '" loading="lazy" decoding="async"></div><h3>' + bi(r.es, r.en) + '</h3><p class="style">' + bi(r.ses, r.sen) +
      "</p><dl>" + r.ing.map(function (i) { return "<dt>" + (Array.isArray(i[0]) ? bi(i[0][0], i[0][1]) : esc(i[0])) + "</dt><dd>" + bi(i[1], i[2]) + "</dd>"; }).join("") + '</dl><p class="method">' + bi(r.mes, r.men) + "</p></article>";
  }
  var ckHome = $("#cocteles-home");
  if (ckHome) ckHome.innerHTML = RECETAS.filter(function (r) { return r.home; }).map(recetaHTML).join("");
  var ckAll = $("#cocteles-todos");
  if (ckAll) ckAll.innerHTML = RECETAS.map(recetaHTML).join("");

  /* ---------- ciudades (portada) ---------- */
  var cities = $("#ciudades");
  if (cities) {
    var seen = {};
    DIST.forEach(function (d) { d.plazas.forEach(function (p) { seen[p[0]] = true; }); });
    cities.innerHTML = Object.keys(seen).map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("");
    $$("[data-n-ciudades]").forEach(function (el) { el.textContent = Object.keys(seen).length; });
    $$("[data-n-dist]").forEach(function (el) { el.textContent = DIST.length; });
  }

  /* ---------- dónde comprar ---------- */
  var list = $("#dist-list");
  if (list) {
    $$("[data-n-dist]").forEach(function (el) { el.textContent = DIST.length; });
    var map = null, markers = {};
    function contactos(d) {
      var out = [];
      if (d.web) out.push('<a href="' + esc(d.web) + '" target="_blank" rel="noopener">' + bi("Sitio web", "Website") + "</a>");
      if (d.telefono) out.push('<a href="tel:' + esc(d.telefono.replace(/\s/g, "")) + '">' + esc(d.telefono) + "</a>");
      if (d.whatsapp) out.push('<a href="https://wa.me/' + esc(d.whatsapp) + '" target="_blank" rel="noopener">WhatsApp</a>');
      if (d.email) out.push('<a href="mailto:' + esc(d.email) + '">' + esc(d.email) + "</a>");
      if (d.instagram) out.push('<a href="https://instagram.com/' + esc(d.instagram) + '" target="_blank" rel="noopener">@' + esc(d.instagram) + "</a>");
      if (out.length) return '<div class="cts">' + out.join("") + "</div>";
      return '<p class="pend">' + bi("Te conectamos con este distribuidor.", "We'll put you in touch with this distributor.") + ' <a href="contacto.html?distribuidor=' + encodeURIComponent(d.nombre) + '">' + bi("Solicitar contacto", "Request contact") + "</a></p>";
    }
    function render(q) {
      q = (q || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      var rows = DIST.filter(function (d) {
        var hay = (d.nombre + " " + d.region + " " + d.plazas.map(function (p) { return p[0]; }).join(" ")).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
        return hay.indexOf(q) > -1;
      });
      list.innerHTML = rows.length ? rows.map(function (d, i) {
        return '<div class="d-item" tabindex="0" data-i="' + DIST.indexOf(d) + '"><h4>' + esc(d.nombre) + '</h4><p class="plazas">' + esc(d.plazas.map(function (p) { return p[0]; }).join(", ")) + "</p>" + contactos(d) + "</div>";
      }).join("") : '<p class="d-empty">' + bi("Aún no tenemos distribuidor en esa plaza. Escríbenos y te atendemos directamente.", "No distributor there yet. Write to us and we'll serve you directly.") + ' <a class="link" href="contacto.html">' + bi("Contactar a GPI", "Contact GPI") + "</a></p>";
      $$(".d-item", list).forEach(function (el) {
        function go() {
          $$(".d-item", list).forEach(function (x) { x.classList.toggle("active", x === el); });
          var d = DIST[+el.dataset.i]; if (!map) return;
          var b = L.latLngBounds(d.plazas.map(function (p) { return [p[1], p[2]]; }));
          map.flyToBounds(b.pad(.6), { maxZoom: 9, duration: .6 });
        }
        el.addEventListener("click", function (e) { if (e.target.closest("a")) return; go(); });
        el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
      });
    }
    render("");
    $("#dist-q").addEventListener("input", function (e) { render(e.target.value); });

    if (window.L && $("#map")) {
      map = L.map("map", { scrollWheelZoom: false, zoomControl: true }).setView([22.5, -101.5], 5);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>', maxZoom: 18
      }).addTo(map);
      var icon = L.divIcon({ className: "", html: '<div class="pin"></div>', iconSize: [22, 22], iconAnchor: [11, 22], popupAnchor: [0, -22] });
      var byCity = {};
      DIST.forEach(function (d) { d.plazas.forEach(function (p) { (byCity[p[0]] = byCity[p[0]] || { ll: [p[1], p[2]], d: [] }).d.push(d.nombre); }); });
      var all = [];
      Object.keys(byCity).forEach(function (c) {
        var o = byCity[c]; all.push(o.ll);
        L.marker(o.ll, { icon: icon, title: c }).addTo(map).bindPopup("<b>" + esc(c) + "</b><br>" + o.d.map(esc).join("<br>"));
      });
      map.fitBounds(L.latLngBounds(all).pad(.15));
    }
  }

  /* ---------- aparición suave ---------- */
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var rvEls = $$(".aud, .ck, .sku, .steps li, .pillars > div, .cuentas li, .head, .gf-intro, .acc-head, .split > *, .facts4, .soon, .finder");
    rvEls.forEach(function (el) { el.classList.add("rv"); });
    var rio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); rio.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    rvEls.forEach(function (el, i) { el.style.transitionDelay = ((i % 4) * 70) + "ms"; rio.observe(el); });
  }

  /* ---------- formulario ---------- */
  var form = $("#lead-form");
  if (form) {
    var st = $("#status");
    // Prellenado desde enlaces de campañas: ?tipo=hotel&ciudad=Cancun&distribuidor=Berima
    var tipoMap = { hotel: "Hotel o resort", cadena: "Cadena hotelera", bar: "Bar o restaurante", distribuidor: "Distribuidor", bartender: "Bartender" };
    if (params.get("tipo") && tipoMap[params.get("tipo")]) form.tipo.value = tipoMap[params.get("tipo")];
    if (params.get("ciudad")) form.ciudad.value = params.get("ciudad");
    if (params.get("distribuidor")) form.mensaje.value = (root.dataset.lang === "en" ? "I'd like the contact details for distributor " : "Me interesa el contacto del distribuidor ") + params.get("distribuidor") + ".";
    ["utm_source", "utm_medium", "utm_campaign"].forEach(function (k) { if (form[k]) form[k].value = params.get(k) || ""; });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var en = root.dataset.lang === "en";
      st.className = "status"; st.textContent = "";
      $$("[aria-invalid]", form).forEach(function (x) { x.removeAttribute("aria-invalid"); });
      if (!form.checkValidity()) {
        var bad = $$(":invalid", form).filter(function (x) { return x.name; });
        bad.forEach(function (x) { x.setAttribute("aria-invalid", "true"); });
        var first = bad[0];
        st.textContent = first && first.name === "acepto"
          ? (en ? "Please accept the privacy notice to send your request." : "Acepta el aviso de privacidad para enviar tu solicitud.")
          : (en ? "Please fill in your name, company, business type and a valid email." : "Completa tu nombre, empresa, tipo de negocio y un correo válido.");
        st.classList.add("err"); if (first) first.focus(); return;
      }
      var fd = new FormData(form);
      var intereses = fd.getAll("interes"); fd.delete("interes"); fd.delete("acepto");
      fd.append("interes", intereses.join(", ") || "—");
      fd.append("idioma", en ? "Inglés" : "Español");
      fd.append("_subject", "Nuevo prospecto GPI: " + fd.get("empresa") + " (" + fd.get("tipo") + ", " + (fd.get("ciudad") || "sin ciudad") + ")");
      fd.append("_template", "table");
      fd.append("_captcha", "false");
      var btn = $("button[type=submit]", form);
      btn.disabled = true; var label = btn.innerHTML; btn.textContent = en ? "Sending…" : "Enviando…";
      fetch("https://formsubmit.co/ajax/" + C.email, { method: "POST", headers: { Accept: "application/json" }, body: fd })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function () {
          form.reset();
          st.textContent = en ? "Request sent. We'll reply within 2 business days." : "Solicitud enviada. Te respondemos en menos de 2 días hábiles.";
          st.classList.add("ok");
        })
        .catch(function () {
          st.innerHTML = (en ? "We couldn't send your request. Please email us at " : "No se pudo enviar. Escríbenos directo a ") + '<a href="mailto:' + esc(C.email) + '">' + esc(C.email) + "</a>.";
          st.classList.add("err");
        })
        .then(function () { btn.disabled = false; btn.innerHTML = label; });
    });
  }
})();
