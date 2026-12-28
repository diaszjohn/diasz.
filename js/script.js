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

document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP_NUMBER = "5586995884824";
  const root = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  resetOverlays();

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* Tema claro / escuro com ícones sol e lua */
  const themeToggle = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");
  const themeIcon = document.getElementById("themeIcon");

  const SUN_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>';
  const MOON_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

  const syncThemeUI = (theme) => {
    const isDark = theme === "dark";
    if (themeIcon) themeIcon.innerHTML = isDark ? SUN_SVG : MOON_SVG;
    if (themeLabel) themeLabel.textContent = isDark ? "Tema claro" : "Tema escuro";
  };

  syncThemeUI(root.getAttribute("data-theme") || "dark");

  themeToggle?.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("diasz-theme", next); } catch (e) {}
    syncThemeUI(next);
  });

  /* Iluminação e parallax sutil no background */
  const heroMesh = document.querySelector(".hero-mesh");
  const pcbBg = document.querySelector(".pcb-bg");
  const glow = document.querySelector(".pcb-cursor-glow");

  if (!reduced && window.matchMedia("(pointer: fine)").matches) {
    let rafId = 0;
    let nx = 0.5;
    let ny = 0.44;

    const applyPointer = () => {
      rafId = 0;
      if (heroMesh) {
        heroMesh.style.setProperty("--mx", `${(nx * 100).toFixed(1)}%`);
        heroMesh.style.setProperty("--my", `${(ny * 100).toFixed(1)}%`);
      }
      if (pcbBg) {
        pcbBg.style.setProperty("--px", `${((nx - 0.5) * -10).toFixed(2)}px`);
        pcbBg.style.setProperty("--py", `${((ny - 0.5) * -10).toFixed(2)}px`);
      }
      if (glow) {
        glow.setAttribute("cx", (nx * 1440).toFixed(1));
        glow.setAttribute("cy", (ny * 900).toFixed(1));
      }
    };

    window.addEventListener(
      "pointermove",
      (e) => {
        nx = e.clientX / window.innerWidth;
        ny = e.clientY / window.innerHeight;
        if (!rafId) rafId = requestAnimationFrame(applyPointer);
      },
      { passive: true }
    );
  }

  /* Scroll suave para âncoras */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      const target = id && document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  /* Transição entre páginas */
  const transition = document.getElementById("pageTransition");
  if (transition) {
    document.querySelectorAll("a[data-transition]").forEach((link) => {
      link.addEventListener("click", (e) => {
        const href = link.getAttribute("href");
        if (!href || href.startsWith("#") || link.target === "_blank") return;
        e.preventDefault();
        transition.classList.add("is-entering");
        setTimeout(() => { window.location.href = href; }, 240);
        setTimeout(resetOverlays, 1800);
      });
    });
  }

  /* Grid de projetos */
  const PROJETOS = [
    { numero: "01", categoria: "Delivery", nome: "Morais e Massa", resumo: "Cardápio digital sem taxa por pedido com envio estruturado no WhatsApp." },
    { numero: "02", categoria: "Vitrine", nome: "Lagunna Boutique", resumo: "Catálogo mobile com controle simples de peças e reserva direta." },
    { numero: "03", categoria: "Institucional", nome: "Future Energy Plus", resumo: "Landing page comercial com simulador e orçamento direto." },
    { numero: "04", categoria: "Engenharia", nome: "Soares Engenharia", resumo: "Portfólio técnico de projetos elétricos, subestações e energia solar." }
  ];
  const grid = document.getElementById("projectsGrid");
  if (grid) {
    grid.innerHTML = PROJETOS.map(
      (p) =>
        `<article class="project-card reveal"><div class="project-body"><div class="project-meta mono"><span>${p.numero}</span><span>${p.categoria}</span></div><h3>${p.nome}</h3><p>${p.resumo}</p></div></article>`
    ).join("");
  }

  /* Cartão 3D flip */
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

  /* Formulário de orçamento */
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

  /* Estado ativo do dock inferior */
  const dockLinks = [...document.querySelectorAll(".glass-dock__item")];
  if (dockLinks.length) {
    const currentPage = location.pathname.split("/").pop() || "inicio.html";

    const setActiveDock = (targetHref) => {
      dockLinks.forEach((link) => {
        const href = link.getAttribute("href") || "";
        const active = href === targetHref;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      });
    };

    if (location.hash) setActiveDock(location.hash);
    else setActiveDock(currentPage);

    window.addEventListener("hashchange", () => {
      setActiveDock(location.hash || currentPage);
    });

    const sections = ["sobre", "faq"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length && "IntersectionObserver" in window) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          const hit = entries.find((entry) => entry.isIntersecting);
          if (hit) setActiveDock(`#${hit.target.id}`);
        },
        { threshold: 0.35 }
      );
      sections.forEach((sec) => navObserver.observe(sec));
    }
  }

  /* Reveal no scroll */
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length > 0) {
    if (reduced || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => entries.forEach((entry) => entry.target.classList.toggle("is-visible", entry.isIntersecting)),
        { threshold: 0.12 }
      );
      reveals.forEach((el) => observer.observe(el));
    }
  }

  /* Modais legais */
  document.getElementById("openPrivacy")?.addEventListener("click", () => document.getElementById("privacyModal")?.showModal());
  document.getElementById("openTerms")?.addEventListener("click", () => document.getElementById("termsModal")?.showModal());
  document.querySelectorAll("[data-close-modal]").forEach((btn) => btn.addEventListener("click", () => btn.closest("dialog")?.close()));
});