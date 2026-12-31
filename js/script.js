const resetOverlays = () => {
  const transitionEl = document.getElementById("pageTransition");

  if (transitionEl) {
    transitionEl.classList.remove("is-entering");
    transitionEl.style.opacity = "";
    transitionEl.style.transform = "";
  }
};

window.addEventListener("pageshow", resetOverlays);
window.addEventListener("popstate", resetOverlays);

function diaszPagina() {
  const sinal = window.diaszSinal; // solta os eventos globais ao trocar de página
  const WHATSAPP_NUMBER = "5586995884824";
  const root = document.documentElement;

  resetOverlays();

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const themeToggle = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");
  const themeIcon = document.getElementById("themeIcon");
  const svg = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const SUN = svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>');
  const MOON = svg('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>');
  // o botão mostra o tema que você pode escolher
  const syncThemeButton = (theme) => {
    const toLight = theme === "dark";
    if (themeLabel) themeLabel.textContent = toLight ? "Tema claro" : "Tema escuro";
    if (themeIcon) themeIcon.innerHTML = toLight ? SUN : MOON;
    themeToggle?.setAttribute("aria-label", toLight ? "Mudar para o tema claro" : "Mudar para o tema escuro");
  };
  syncThemeButton(root.getAttribute("data-theme") || "dark");

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("diasz-theme", next); } catch (e) {}
    syncThemeButton(next);
  });

  // parallax bem leve no fundo
  const pcb = document.querySelector(".pcb-bg");
  if (pcb && matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    addEventListener("pointermove", (e) => {
      pcb.style.setProperty("--px", ((0.5 - e.clientX / innerWidth) * 14).toFixed(1) + "px");
      pcb.style.setProperty("--py", ((0.5 - e.clientY / innerHeight) * 10).toFixed(1) + "px");
    }, { passive: true, signal: sinal });
  }

  // marca no menu a seção que está na tela
  const dockLinks = [...document.querySelectorAll('.glass-dock__item[href^="#"]')];
  if (dockLinks.length) {
    const mark = () => {
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      let current = null;
      dockLinks.forEach((link) => {
        const section = document.querySelector(link.getAttribute("href"));
        if (section && section.getBoundingClientRect().top <= innerHeight * 0.45) current = link;
      });
      if (atEnd) current = dockLinks[dockLinks.length - 1];
      dockLinks.forEach((link) => {
        link.classList.toggle("is-active", link === current);
        if (link === current) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };
    addEventListener("scroll", mark, { passive: true, signal: sinal });
    addEventListener("resize", mark, { signal: sinal });
    mark();
  }

  const glow = document.querySelector(".pcb-cursor-glow");
  if (glow && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener(
      "pointermove",
      (e) => {
        const x = (e.clientX / window.innerWidth) * 1440;
        const y = (e.clientY / window.innerHeight) * 900;
        glow.setAttribute("cx", x.toFixed(1));
        glow.setAttribute("cy", y.toFixed(1));
      },
      { passive: true, signal: sinal }
    );
  }

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      const target = id && document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  const transition = document.getElementById("pageTransition");
  if (transition) {
    document.querySelectorAll("a[data-transition]").forEach((link) => {
      link.addEventListener("click", (e) => {
        const href = link.getAttribute("href");
        if (!href || href.startsWith("#") || link.target === "_blank") return;
        e.preventDefault();
        transition.classList.add("is-entering");
        setTimeout(() => { window.diaszIr ? window.diaszIr(href) : (window.location.href = href); }, 240);
        setTimeout(resetOverlays, 1800);
      });
    });
  }

  const card = document.getElementById("diaszCard");
  const cardFront = document.getElementById("cardFront");
  const flipBackBtn = document.getElementById("flipBackBtn");
  cardFront?.addEventListener("click", () => card?.classList.add("is-flipped"));
  cardFront?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      card?.classList.add("is-flipped");
    }
  });
  flipBackBtn?.addEventListener("click", () => card?.classList.remove("is-flipped"));

  const budgetForm = document.getElementById("budgetForm");
  const preview = document.getElementById("waPreviewText");
  const nameInput = document.getElementById("clientName");
  if (budgetForm && preview) {
    const state = { tipo: "Landing Page", prazo: "Até 15 dias" };
    const buildMsg = () => {
      const nome = (nameInput?.value || "").trim() || "[seu nome / marca]";
      return `Olá, diasz.! Sou ${nome}. Quero orçamento de ${state.tipo} (${state.prazo}).`;
    };
    const updatePreview = () => { preview.textContent = buildMsg(); };

    document.querySelectorAll(".chip-group").forEach((group) => {
      const key = group.dataset.group;
      group.querySelectorAll(".chip").forEach((btn) => {
        btn.addEventListener("click", () => {
          group.querySelectorAll(".chip").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          state[key] = btn.dataset.value;
          updatePreview();
        });
      });
    });

    nameInput?.addEventListener("input", updatePreview);
    updatePreview();

    budgetForm.addEventListener("submit", (e) => {
      e.preventDefault();
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMsg())}`, "_blank", "noopener");
    });
  }

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target); // aparece uma vez e fica
      }),
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  document.getElementById("openPrivacy")?.addEventListener("click", () => document.getElementById("privacyModal")?.showModal());
  document.getElementById("openTerms")?.addEventListener("click", () => document.getElementById("termsModal")?.showModal());
  document.querySelectorAll("[data-close-modal]").forEach((btn) => btn.addEventListener("click", () => btn.closest("dialog")?.close()));
}

document.addEventListener("DOMContentLoaded", diaszPagina);
