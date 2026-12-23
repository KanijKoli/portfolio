/* Kanij Fatema — portfolio interactions. No libraries, no tracking.
   Every block checks its elements exist, so it is safe on any page. */
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const lerp = (a, b, t) => a + (b - a) * t;
  const t = (k, fallback) => (window.i18n ? window.i18n.t(k) : fallback);

  /* ---------- Year + Germany clock ---------- */
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
  const clock = $("#clock");
  if (clock) {
    const tick = () => {
      clock.textContent = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Berlin" }).format(new Date());
    };
    tick(); setInterval(tick, 15000);
  }

  /* ---------- Back to top ---------- */
  $$("[data-to-top]").forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    history.replaceState(null, "", location.pathname);
  }));

  /* ---------- Split headings: words slide up when they come into view ---------- */
  const splitIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      $$(".word", e.target).forEach((w, i) => { w.style.transitionDelay = `${0.1 + i * 0.09}s`; w.classList.add("is-in"); });
      splitIO.unobserve(e.target);
    });
  }, { threshold: 0.2 });
  $$(".split").forEach((el) => splitIO.observe(el));

  /* ---------- Scroll reveals (staggered per group) ---------- */
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const siblings = $$(":scope > .reveal", el.parentElement);
      el.style.setProperty("--d", `${Math.min(Math.max(siblings.indexOf(el), 0), 6) * 0.07}s`);
      el.classList.add("is-in");
      revealIO.unobserve(el);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  $$(".reveal").forEach((el) => revealIO.observe(el));

  /* ---------- Count-up stats ---------- */
  const countUp = (el, dur = reduce ? 0 : 1600) => {
    const end = +el.dataset.count, t0 = performance.now();
    const step = (now) => {
      const p = dur ? Math.min((now - t0) / dur, 1) : 1;
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      countUp(e.target);
      countIO.unobserve(e.target);
    });
  }, { threshold: 0.6 });
  $$("[data-count]").forEach((el) => {
    countIO.observe(el);
    // hover a stat: count it up again (quickly)
    const stat = el.closest(".stat");
    if (stat && fine && !reduce) stat.addEventListener("mouseenter", () => countUp(el, 700));
  });

  /* ---------- Nav: always visible (sticky); background once scrolled; progress line ---------- */
  const nav = $(".nav");
  const onNav = () => {
    nav.classList.toggle("is-scrolled", scrollY > 40);
    const max = document.documentElement.scrollHeight - innerHeight;
    nav.style.setProperty("--progress", max > 0 ? Math.min(scrollY / max, 1).toFixed(4) : 0);
  };
  if (nav) { addEventListener("scroll", onNav, { passive: true }); onNav(); }

  const hashLinks = $$('.nav__links a[href^="#"]');
  if (hashLinks.length) {
    const secIO = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) hashLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${e.target.id}`));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach((s) => secIO.observe(s));
  }

  /* ---------- Experience: job cards that flip up over the top (ARIA tabs) ---------- */
  $$("[data-flip]").forEach((deck) => {
    const tabs = $$('[role="tab"]', deck);
    const cards = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));
    const no = $("[data-flip-no]", deck);
    let cur = 0;
    const show = (a, focus) => {
      cur = (a + cards.length) % cards.length;
      cards.forEach((card, i) => {
        const p = i - cur; // < 0: already flipped over, 0: front, > 0: waiting underneath
        card.classList.toggle("is-gone", p < 0);
        card.classList.toggle("is-top", p === 0);
        card.classList.toggle("is-far", p > 3);
        card.style.setProperty("--p", Math.max(0, Math.min(p, 3)));
        card.inert = p !== 0; // only the front card is read out and focusable
      });
      tabs.forEach((tab, i) => {
        tab.setAttribute("aria-selected", i === cur);
        tab.tabIndex = i === cur ? 0 : -1;
      });
      if (no) no.textContent = String(cur + 1).padStart(2, "0");
      if (focus) tabs[cur].focus();
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => show(i));
      tab.addEventListener("keydown", (e) => {
        const next = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (next === undefined) return;
        e.preventDefault();
        show(next, true);
      });
    });
    cards.forEach((card) => card.addEventListener("click", () => show(cur + 1)));
    const prev = $("[data-flip-prev]", deck), next = $("[data-flip-next]", deck);
    if (prev) prev.addEventListener("click", () => show(cur - 1));
    if (next) next.addEventListener("click", () => show(cur + 1));
    show(0);
  });

  /* ---------- Copy email (with a small confetti burst) ---------- */
  const burst = (el) => {
    if (reduce || !el.animate) return;
    const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const css = getComputedStyle(document.documentElement);
    const colors = [css.getPropertyValue("--accent").trim(), css.getPropertyValue("--ink").trim(), "#FFB37A", "#7A7570"];
    for (let i = 0; i < 28; i++) {
      const p = document.createElement("span");
      p.className = "confetti";
      p.style.left = `${cx}px`; p.style.top = `${cy}px`;
      p.style.background = colors[i % colors.length];
      if (i % 3 === 0) p.style.borderRadius = "50%";
      if (i % 4 === 1) p.style.width = "4px";
      document.body.appendChild(p);
      const a = Math.random() * Math.PI * 2, d = 80 + Math.random() * 140;
      const dx = Math.cos(a) * d, dy = Math.sin(a) * d * 0.7 - 60;
      p.animate([
        { transform: "translate(-50%, -50%) rotate(0)", opacity: 1 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${Math.random() * 540}deg)`, opacity: 1, offset: 0.6 },
        { transform: `translate(calc(-50% + ${dx * 1.1}px), calc(-50% + ${dy + 120}px)) rotate(${Math.random() * 720}deg)`, opacity: 0 }
      ], { duration: 1100 + Math.random() * 500, easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => p.remove();
    }
  };
  $$(".email").forEach((btn) => btn.addEventListener("click", async () => {
    const done = $(".email__done", btn);
    try {
      await navigator.clipboard.writeText(btn.dataset.email);
      done.textContent = t("contact.copied", "Copied to clipboard ✓");
      burst(btn);
    } catch {
      location.href = `mailto:${btn.dataset.email}`;
    }
    setTimeout(() => (done.textContent = ""), 2200);
  }));

  if (reduce) return; // everything below is decorative motion

  /* ---------- Parallax ---------- */
  const para = $$("[data-parallax]");
  if (para.length) addEventListener("scroll", () => {
    para.forEach((el) => { el.style.translate = `0 ${scrollY * -el.dataset.parallax}px`; });
  }, { passive: true });

  /* ---------- Stacking project cards: earlier cards shrink as the next one covers them ---------- */
  $$("[data-stack]").forEach((list) => {
    const cards = [...list.children];
    const onStack = () => {
      const sticky = getComputedStyle(cards[0]).position === "sticky"; // not on small screens
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next || !sticky) { card.style.transform = ""; card.style.filter = ""; return; }
        const gap = next.getBoundingClientRect().top - card.getBoundingClientRect().top;
        const p = Math.min(Math.max(1 - gap / card.offsetHeight, 0), 1); // 0 = apart, 1 = fully covered
        card.style.transform = `scale(${1 - p * 0.06})`;
        card.style.filter = `brightness(${1 - p * 0.35})`;
      });
    };
    addEventListener("scroll", onStack, { passive: true });
    addEventListener("resize", onStack);
    onStack();
  });

  /* ---------- Marquee: drifts on its own, speeds up and changes direction with scrolling ---------- */
  $$(".marquee").forEach((mq) => {
    const track = $(".marquee__track", mq);
    if (!track) return;
    mq.classList.add("is-js");
    let x = 0, dir = -1, boost = 0, lastY = scrollY, hover = false;
    mq.addEventListener("mouseenter", () => (hover = true));
    mq.addEventListener("mouseleave", () => (hover = false));
    addEventListener("scroll", () => {
      const dy = scrollY - lastY; lastY = scrollY;
      if (dy) dir = dy > 0 ? -1 : 1;
      boost = Math.min(boost + Math.abs(dy) * 0.08, 14);
    }, { passive: true });
    const run = () => {
      const half = track.scrollWidth / 2;
      boost *= 0.92;
      if (!hover) x += dir * (0.6 + boost);
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      track.style.transform = `translateX(${x}px) skewX(${-dir * Math.min(boost, 10) * 0.8}deg)`;
      requestAnimationFrame(run);
    };
    run();
  });

  /* ---------- Hero sticker: drag it, it springs back ---------- */
  $$("[data-drag]").forEach((el) => {
    let sx = 0, sy = 0, on = false;
    el.addEventListener("pointerdown", (e) => {
      on = true; sx = e.clientX; sy = e.clientY;
      el.setPointerCapture(e.pointerId);
      el.classList.add("is-dragging");
    });
    el.addEventListener("pointermove", (e) => {
      if (!on) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      el.style.setProperty("--dx", `${dx}px`);
      el.style.setProperty("--dy", `${dy}px`);
      el.style.setProperty("--dr", `${Math.max(-25, Math.min(25, dx * 0.08))}deg`);
    });
    const end = () => {
      if (!on) return;
      on = false;
      el.classList.remove("is-dragging");
      ["--dx", "--dy", "--dr"].forEach((v) => el.style.removeProperty(v));
    };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
  });

  if (!fine) return; // pointer effects only for mouse/trackpad

  /* ---------- Figma-style selection frame on headings ---------- */
  const sel = document.createElement("div");
  sel.className = "sel";
  sel.setAttribute("aria-hidden", "true");
  // Frame with handles, a text-style name, a size tag and a "multiplayer" cursor named Kanij
  sel.innerHTML = '<i></i><i></i><i></i><i></i><span class="sel__name"></span><span class="sel__size"></span>' +
    '<span class="sel__who"><svg viewBox="0 0 16 16"><path d="M2 1.5 14 7l-5.4 1.6L6.4 14z"/></svg><b>Kanij</b></span>';
  document.body.appendChild(sel);
  let selFor = null;
  const placeSel = () => {
    if (!selFor) return;
    let r = selFor.getBoundingClientRect();
    // Hero h1 is a block spanning the page: hug the text (widest word line) instead
    if (selFor.tagName === "H1") {
      const right = Math.max(...$$(".word", selFor).map((w) => w.getBoundingClientRect().right));
      r = { left: r.left, top: r.top, width: right - r.left, height: r.height };
    }
    Object.assign(sel.style, { left: `${r.left - 6}px`, top: `${r.top - 6}px`, width: `${r.width + 12}px`, height: `${r.height + 12}px` });
    $(".sel__size", sel).textContent = `${Math.round(r.width)} × ${Math.round(r.height)}`;
  };
  $$(".hero__title, .section__title, .ab-edu__title, .contact__title").forEach((h) => {
    h.addEventListener("mouseenter", () => {
      selFor = h;
      $(".sel__name", sel).textContent = h.tagName === "H1" ? "Display / XL" : "Heading / Large";
      placeSel();
      sel.classList.add("is-on");
    });
    h.addEventListener("mouseleave", () => { selFor = null; sel.classList.remove("is-on"); });
  });
  addEventListener("scroll", placeSel, { passive: true });

  /* ---------- Custom cursor ---------- */
  const cursor = $(".cursor"), label = $(".cursor__label");
  const m = { x: innerWidth / 2, y: innerHeight / 2 }, c = { ...m };
  addEventListener("mousemove", (e) => { m.x = e.clientX; m.y = e.clientY; }, { passive: true });

  const loop = () => {
    c.x = lerp(c.x, m.x, 0.35); c.y = lerp(c.y, m.y, 0.35);
    if (cursor) { cursor.style.left = `${c.x}px`; cursor.style.top = `${c.y}px`; }
    requestAnimationFrame(loop);
  };
  if (cursor) loop();

  if (cursor) document.addEventListener("mouseover", (e) => {
    const el = e.target.closest("a, button, summary, [data-cursor]");
    const text = el && el.dataset.cursor;
    cursor.classList.toggle("is-label", !!text);
    cursor.classList.toggle("is-link", !!el && !text);
    label.textContent = text || "";
  });

  /* ---------- Magnetic buttons ---------- */
  $$("[data-magnetic]").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate(${x * 0.3}px, ${y * 0.4}px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transition = "transform .6s cubic-bezier(.2,.7,.1,1)";
      el.style.transform = "";
      setTimeout(() => (el.style.transition = ""), 600);
    });
  });

  /* ---------- 3D tilt + light on cards ---------- */
  $$("[data-tilt]").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      el.style.transform = `rotateX(${(0.5 - py) * 8}deg) rotateY(${(px - 0.5) * 10}deg) translateY(-4px)`;
      el.style.setProperty("--mx", `${px * 100}%`);
      el.style.setProperty("--my", `${py * 100}%`);
    });
    el.addEventListener("mouseleave", () => { el.style.transform = ""; });
  });
})();
