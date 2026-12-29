{
  const d = document,
    $ = (s) => d.querySelector(s),
    calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const top = $(".top"),
    up = $(".up"),
    sc = () => {
      top.classList.toggle("on", scrollY > 40);
      up.classList.toggle("on", scrollY > innerHeight);
    };
  addEventListener("scroll", sc, { passive: true });
  sc();
  up.onclick = () => {
    scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
    $(".logo").focus({ preventScroll: true });
  };
  const b = $(".burger");
  b.onclick = () => {
    const o = d.documentElement.classList.toggle("open");
    b.setAttribute("aria-expanded", o);
    b.textContent = o ? b.dataset.c : b.dataset.o;
  };
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && d.documentElement.classList.contains("open")) {
      b.click();
      b.focus();
    }
  });
  const words = [...d.querySelectorAll(".hand span")];
  if (words.length && !calm) {
    let i = 0;
    const go = () => {
      words.forEach((w, k) => w.classList.toggle("w", k === i));
      i = (i + 1) % words.length;
    };
    go();
    setInterval(() => {
      if (!d.hidden) go();
    }, 4700);
  }
  // motion: depth in the hero, the lit sentence and the rolling list (all off with reduced motion)
  const fl = $(".fill");
  let ws = [];
  if (fl) {
    fl.innerHTML = fl.textContent
      .split(" ")
      .map((w) => `<span>${w}</span>`)
      .join(" ");
    ws = [...fl.children];
  }
  const hero = $(".hero"),
    roll = $(".roll"),
    li = [...d.querySelectorAll(".wheel li")],
    im = [...d.querySelectorAll(".rp img")];
  if (!calm) {
    let q = 0;
    const fr = () => {
      q = 0;
      const H = innerHeight;
      if (hero && scrollY < H * 1.2) hero.style.setProperty("--sy", scrollY);
      if (fl) {
        const b = fl.getBoundingClientRect(),
          n = ((H * 0.82 - b.top) / (b.height + H * 0.3)) * ws.length;
        ws.forEach((w, i) => w.classList.toggle("on", i < n));
      }
      if (roll) {
        const b = roll.getBoundingClientRect(),
          p = Math.min(1, Math.max(0, -b.top / (b.height - H))) * (li.length - 1),
          a = Math.round(p),
          s = a + (Math.sign(p - a) * Math.pow(Math.abs(p - a) * 2, 3)) / 2;
        roll.style.setProperty("--at", s);
        li.forEach((e, i) => e.classList.toggle("on", i === a));
        im.forEach((e, i) => e.classList.toggle("seen", i <= a));
      }
    };
    const ask = () => {
      q = q || requestAnimationFrame(fr);
    };
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    fr();
    if (hero && matchMedia("(hover:hover)").matches) {
      let x = 0,
        g = 0,
        on = 0;
      const mv = () => {
        x += (g - x) * 0.08;
        hero.style.setProperty("--px", x.toFixed(3));
        on = Math.abs(g - x) > 0.002 ? requestAnimationFrame(mv) : 0;
      };
      hero.addEventListener("pointermove", (e) => {
        g = (e.clientX / innerWidth) * 2 - 1;
        on = on || requestAnimationFrame(mv);
      });
    }
  }
  const sh = $(".shelf");
  if (sh)
    d.querySelectorAll(".arrows button").forEach(
      (k) =>
        (k.onclick = () =>
          sh.scrollBy({ left: k.dataset.d * sh.clientWidth * 0.6, behavior: calm ? "auto" : "smooth" })),
    );
  const f = $("form");
  if (f) {
    const M = f.dataset,
      ids = ["naam", "org", "email", "datum", "plaats", "soort", "bericht"];
    const check = (e) => {
      const x = d.getElementById(e.id + "-e");
      if (!x) return true;
      const bad = !e.value.trim() ? M.leeg : e.type === "email" && !e.checkValidity() ? M.mail : "";
      x.textContent = bad;
      bad ? e.setAttribute("aria-invalid", "true") : e.removeAttribute("aria-invalid");
      return !bad;
    };
    f.addEventListener("focusout", (e) => {
      if (e.target.value) check(e.target);
    });
    f.onsubmit = (e) => {
      e.preventDefault();
      const bad = ids.map((i) => d.getElementById(i)).filter((x) => !check(x));
      if (bad[0]) return bad[0].focus();
      $(".sent").textContent = M.klaar;
    };
  }
}
