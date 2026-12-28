/* Lista única de projetos: edite aqui e a página inicial e a de Projetos acompanham.
   Os três primeiros aparecem na página inicial. */
(() => {
  const PROJETOS = [
    { nome: "Morais & Massa", categoria: "Delivery", img: "morais.jpg", url: "https://diaszjohn.github.io/Morais-Massa/",
      desafio: "Receber pedidos de sobremesas organizados, sem montar tudo na conversa.",
      solucao: "Cardápio digital com sacola, taxa de entrega visível e pedido enviado pelo WhatsApp." },
    { nome: "Future Energy Plus", categoria: "Energia solar", img: "future.jpg", url: "https://diaszjohn.github.io/futureenergyplus/",
      desafio: "Explicar a economia da energia solar e transformar interesse em orçamento.",
      solucao: "Landing page com antes e depois, obras entregues e simulador que abre o WhatsApp." },
    { nome: "Lagunna Boutique", categoria: "Vitrine", img: "lagunna.jpg", url: "https://diaszjohn.github.io/lagunnaboutique/",
      desafio: "Mostrar as peças disponíveis e controlar o estoque por tamanho.",
      solucao: "Catálogo com filtros, reserva pelo WhatsApp e painel de gestão do estoque." },
    { nome: "Soares Engenharia", categoria: "Engenharia", img: "soares.jpg", url: "https://diaszjohn.github.io/Soares-Engenharia/",
      desafio: "Apresentar serviços e obras de engenharia elétrica com credibilidade.",
      solucao: "Portfólio técnico com áreas de atuação, obras executadas e contato direto." },
  ];
  const card = (p) => `
    <article class="reveal">
      <a class="project-card tilt-card" href="${p.url}" target="_blank" rel="noopener noreferrer">
        <img src="img/projetos/${p.img}" alt="Tela inicial do site ${p.nome}" width="800" height="500" loading="lazy" decoding="async">
        <div class="project-body">
          <span class="project-meta mono">${p.categoria}</span>
          <h3>${p.nome}</h3>
          <p><strong>Desafio:</strong> ${p.desafio}</p>
          <p><strong>Solução:</strong> ${p.solucao}</p>
          <span class="project-open">Abrir o site ↗</span>
        </div>
      </a>
    </article>`;
  const all = document.getElementById("projectsGrid");
  if (all) all.innerHTML = PROJETOS.map(card).join("");
  const top = document.getElementById("featuredGrid");
  if (top) top.innerHTML = PROJETOS.slice(0, 3).map(card).join("");

  // inclinação 3D com o mouse
  if (matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".tilt-card").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--ry", (((e.clientX - r.left) / r.width - 0.5) * 9).toFixed(2) + "deg");
        el.style.setProperty("--rx", ((0.5 - (e.clientY - r.top) / r.height) * 7).toFixed(2) + "deg");
      });
      el.addEventListener("pointerleave", () => { el.style.removeProperty("--rx"); el.style.removeProperty("--ry"); });
    });
  }
})();
