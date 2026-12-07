(function () {
  var $ = function (s) { return document.querySelector(s); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  $("#gun").src = "assets/gun.webp";
  $("#lvd").href = LINES.vd; $("#lmp").href = LINES.mp;
  $("#years").dataset.to = new Date().getFullYear() - 2000;

  var cards = CATS.map(function (c, k) {
    return '<a class="cat" href="https://www.wimpel.com.br/produtos/' + c.s + '" target="_blank" rel="noopener"><em>0' + (k + 1) + '</em><div class="ph"><img src="' + c.i + '" alt="" loading="lazy"></div><h3>' + c.n + "</h3><span>Ver linha →</span></a>";
  }).join("");
  $("#track").innerHTML = cards + cards;

  $("#grid").innerHTML = PRODS.map(function (p) {
    var q = encodeURIComponent("Olá! Quero um orçamento: " + p.n);
    return '<article class="prod rv"><div class="ph"><img src="' + p.i + '" alt="' + p.n + '" loading="lazy"></div><h3>' + p.n + "</h3><p>" + p.d + '</p><a class="btn sm ghost" href="produto.html?id=' + PRODS.indexOf(p) + '">Ver detalhes</a> <a class="btn sm" href="' + WA + q + '" target="_blank" rel="noopener">Pedir orçamento</a></article>';
  }).join("");

  $("#form").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, t = "Olá! Sou " + f.n.value + " (" + f.t.value + (f.e.value ? ", " + f.e.value : "") + "). Conheci a Wimpel por: " + f.o.value + ". " + f.m.value;
    window.open(WA + encodeURIComponent(t), "_blank", "noopener");
    $("#ok").hidden = false;
  });

  function count(el) {
    var to = +el.dataset.to, pre = el.dataset.pre || "", t0 = performance.now();
    (function step(t) {
      var k = Math.min((t - t0) / 1400, 1), e = 1 - Math.pow(1 - k, 3);
      el.textContent = pre + Math.round(to * e);
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (x) {
      if (!x.isIntersecting) return;
      x.target.classList.add("in");
      x.target.querySelectorAll("[data-to]").forEach(count);
      io.unobserve(x.target);
    });
  }, { threshold: 0.2 });
  document.querySelectorAll(".rv").forEach(function (el, k) { el.style.transitionDelay = (k % 3) * 90 + "ms"; io.observe(el); });

  // Scroll: --p (0 a 1) percorre o hero; a pistola continua descendo e o conteúdo sobe por cima
  var hero = $("#home"), hd = $("#hd"), bar = $("#bar"), tick = false;
  function onScroll() {
    var r = hero.getBoundingClientRect(), p = Math.min(Math.max(-r.top / (r.height - innerHeight), 0), 1);
    if (!reduce) hero.style.setProperty("--p", p.toFixed(3));
    hd.classList.toggle("small", scrollY > 40);
    bar.style.transform = "scaleX(" + scrollY / (document.documentElement.scrollHeight - innerHeight) + ")";
    tick = false;
  }
  addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
})();
