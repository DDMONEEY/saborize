(function () {
  var C = window.SABORIZE || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function wa(msg) {
    return "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(msg || "Olá! Vim pelo site.");
  }

  // WhatsApp links
  $$("[data-wa]").forEach(function (a) {
    a.href = wa(a.getAttribute("data-wa"));
    a.target = "_blank";
    a.rel = "noopener";
  });
  // Social links
  $$("[data-href]").forEach(function (a) {
    var k = a.getAttribute("data-href");
    if (C[k]) a.href = C[k];
  });
  // Texts
  $$("[data-cfg]").forEach(function (el) {
    var v = C[el.getAttribute("data-cfg")];
    if (v) el.textContent = v;
  });
  // Optional sections
  var show = {
    premiado: C.premiadoAtivo !== false,
    vagas: !!(C.vagas && C.vagas.length),
    horario: !!C.horario
  };
  $$("[data-if]").forEach(function (el) {
    if (!show[el.getAttribute("data-if")]) el.remove();
  });

  // Flavors
  var icons = { "Água de Coco": "🥥", "Maracujá": "🟡", "Novos sabores": "✨" };
  var fl = $("#flavors");
  if (fl && C.sabores) {
    fl.innerHTML = C.sabores.map(function (s) {
      var ic = icons[s.nome] || "🧊";
      if (s.nome === "Maracujá") ic = "🍹";
      var cta = s.confirmado
        ? '<a class="link" target="_blank" rel="noopener" href="' + wa("Olá! Quero pedir Gelo Saborize sabor " + s.nome + ".") + '">Pedir este sabor →</a>'
        : '<a class="link" target="_blank" rel="noopener" href="' + wa("Olá! Quais sabores de Gelo Saborize estão disponíveis na minha cidade?") + '">Ver sabores disponíveis →</a>';
      return '<article class="flavor reveal">' +
        '<span class="flavor__tag">' + s.selo + '</span>' +
        (s.img ? '<div class="flavor__pack flavor__pack--img" style="--c:' + s.cor + '"><img src="' + s.img + '" alt="Sachê sabor ' + s.nome + '" loading="lazy"></div>' : '<div class="flavor__pack" style="--c:' + s.cor + '"><span>' + ic + '</span></div>') +
        '<h3>' + s.nome + '</h3><p>' + s.texto + '</p>' + cta + '</article>';
    }).join("");
  }

  // Jobs
  var jobs = $("#jobs");
  if (jobs && C.vagas) jobs.innerHTML = C.vagas.map(function (v) { return "<li>" + v + "</li>"; }).join("");

  // Year
  var ano = $("#ano"); if (ano) ano.textContent = new Date().getFullYear();

  // Nav
  var nav = $(".nav"), burger = $(".nav__burger");
  function onScroll() { nav.classList.toggle("is-solid", window.scrollY > 30); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", open);
  });
  $$(".nav__links a").forEach(function (a) {
    a.addEventListener("click", function () { nav.classList.remove("is-open"); burger.setAttribute("aria-expanded", false); });
  });

  // Reveal
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    $$(".reveal").forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      io.observe(el);
    });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  }

  // Form -> WhatsApp
  var form = $("#form");
  if (form) form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var f = form.elements, err = $(".form__err", form), ok = true;
    ["nome", "cidade"].forEach(function (n) {
      var bad = !f[n].value.trim();
      f[n].classList.toggle("is-bad", bad);
      if (bad) ok = false;
    });
    err.hidden = ok;
    if (!ok) return;
    var lines = [
      "Olá! Quero um orçamento de Gelo Saborize.",
      "",
      "*Nome:* " + f.nome.value.trim(),
      f.loja.value.trim() ? "*Estabelecimento:* " + f.loja.value.trim() : "",
      "*Tipo:* " + f.tipo.value,
      "*Cidade:* " + f.cidade.value.trim(),
      f.qtd.value.trim() ? "*Quantidade/sabores:* " + f.qtd.value.trim() : "",
      f.msg.value.trim() ? "*Mensagem:* " + f.msg.value.trim() : ""
    ].filter(function (l, i) { return l || i === 1; });
    window.open(wa(lines.join("\n")), "_blank", "noopener");
  });
})();
