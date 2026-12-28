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

  resetOverlays();

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const themeToggle = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");
  const syncThemeLabel = (theme) => {
    if (themeLabel) themeLabel.textContent = theme === "light" ? "Escuro" : "Claro";
  };
  syncThemeLabel(root.getAttribute("data-theme") || "light");

  themeToggle?.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("diasz-theme", next);
    syncThemeLabel(next);
  });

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
      { passive: true }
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
        setTimeout(() => { window.location.href = href; }, 240);
        setTimeout(resetOverlays, 1800);
      });
    });
  }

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
      (entries) => entries.forEach((entry) => entry.target.classList.toggle("is-visible", entry.isIntersecting)),
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  document.getElementById("openPrivacy")?.addEventListener("click", () => document.getElementById("privacyModal")?.showModal());
  document.getElementById("openTerms")?.addEventListener("click", () => document.getElementById("termsModal")?.showModal());
  document.querySelectorAll("[data-close-modal]").forEach((btn) => btn.addEventListener("click", () => btn.closest("dialog")?.close()));
});