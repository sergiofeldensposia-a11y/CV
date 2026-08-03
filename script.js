(() => {
  const printBtn = document.getElementById("btn-print");
  const themeBtn = document.getElementById("btn-theme");
  const themeLabel = themeBtn?.querySelector(".theme-label");
  const skills = document.querySelectorAll("#skills [data-skill]");
  const root = document.documentElement;
  const canvas = document.getElementById("fx-net");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function syncThemeButton() {
    const isDark = currentTheme() === "dark";
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", String(isDark));
      themeBtn.title = isDark ? "Ativar modo claro" : "Ativar modo escuro";
    }
    if (themeLabel) themeLabel.textContent = isDark ? "Claro" : "Escuro";
  }

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("cv-theme", theme);
    syncThemeButton();
  }

  themeBtn?.addEventListener("click", () => {
    setTheme(currentTheme() === "dark" ? "light" : "dark");
  });

  syncThemeButton();

  printBtn?.addEventListener("click", () => window.print());

  skills.forEach((skill) => {
    skill.addEventListener("click", () => skill.classList.toggle("is-active"));
  });

  window.addEventListener("beforeprint", () => {
    document.getElementById("cv")?.scrollIntoView({ block: "start" });
  });

  /* Rede de pontos — movimento discreto */
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext("2d");
    let nodes = [];
    let raf = 0;
    let w = 0;
    let h = 0;

    function strokeColor() {
      return currentTheme() === "dark"
        ? "rgba(58, 208, 216, 0.35)"
        : "rgba(13, 143, 154, 0.28)";
    }

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(22, Math.floor((w * h) / 52000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
      }));
    }

    function tick() {
      ctx.clearRect(0, 0, w, h);
      const color = strokeColor();

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.strokeStyle = color;
            ctx.globalAlpha = (1 - dist / 130) * 0.45;
            ctx.lineWidth = 0.7;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      ctx.globalAlpha = 1;
      for (const n of nodes) {
        ctx.beginPath();
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.55;
        ctx.arc(n.x, n.y, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    }

    resize();
    tick();
    window.addEventListener("resize", resize);

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else raf = requestAnimationFrame(tick);
    });
  }
})();
