/* Troca de página sem recarregar, para a música não parar.
   Cada .html continua completo; se algo falhar, o navegador abre a página do jeito normal. */
(() => {
  if (!window.fetch || !window.DOMParser || !history.pushState) return;
  const PAGINAS = ["", "index.html", "orcamento.html", "pos-venda.html", "projetos.html"];
  const FIXOS = /(^|\/)js\/(script|som|nav|intro)\.js/; // carregados uma vez só
  const pasta = location.pathname.replace(/[^/]*$/, "");
  const nome = (url) => (url.pathname.startsWith(pasta) ? url.pathname.slice(pasta.length) : null);
  const chave = (url) => (nome(url) || "index.html") + url.search;
  let controle = new AbortController(), atual = chave(new URL(location.href)), vez = 0;
  window.diaszSinal = controle.signal; // os scripts da página soltam seus eventos por aqui
  history.scrollRestoration = "manual";
  // os estilos precisam ficar no <head>: o <body> é trocado a cada página (a prévia os coloca no body)
  document.body.querySelectorAll('link[rel="stylesheet"]').forEach((l) => document.head.append(l));

  const carregarCss = (doc) => Promise.all([...doc.querySelectorAll('link[rel="stylesheet"]')].map((novo) => {
    const href = novo.getAttribute("href");
    if (document.querySelector(`link[rel="stylesheet"][href="${href}"]`)) return null;
    const link = novo.cloneNode();
    return new Promise((ok, erro) => { link.onload = ok; link.onerror = erro; document.head.append(link); });
  }));

  const rodar = (src) => new Promise((ok, erro) => {
    const s = document.createElement("script");
    s.src = src; s.onload = () => { s.remove(); ok(); }; s.onerror = erro;
    document.body.append(s);
  });

  async function abrir(url, { empurrar = true, y = 0 } = {}) {
    const minha = ++vez;
    try {
      const resposta = await fetch(url.pathname + url.search);
      if (!resposta.ok) throw new Error(resposta.status);
      const doc = new DOMParser().parseFromString(await resposta.text(), "text/html");
      if (!doc.querySelector("main")) throw new Error("página sem conteúdo");
      await carregarCss(doc);
      if (minha !== vez) return; // a pessoa já pediu outra página

      if (empurrar) {
        history.replaceState({ y: scrollY }, "");
        history.pushState({ y: 0 }, "", url.href);
      }
      controle.abort();
      controle = new AbortController();
      window.diaszSinal = controle.signal;

      // anotar antes de limpar o documento: na prévia os estilos vêm dentro do body
      const css = [...doc.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.getAttribute("href"));
      const scripts = [...doc.body.querySelectorAll("script[src]")].map((s) => s.getAttribute("src")).filter((s) => !FIXOS.test(s));
      doc.body.querySelectorAll("script, link, #somBtn, #intro").forEach((el) => el.remove());
      const som = document.getElementById("somBtn");
      [...document.body.children].forEach((el) => { if (el !== som) el.remove(); });
      document.body.prepend(...[...doc.body.children].map((el) => document.importNode(el, true)));
      if (som) document.querySelector("main").before(som);
      document.documentElement.classList.remove("intro-on");
      document.title = doc.title;
      atual = chave(url);

      document.querySelectorAll('link[rel="stylesheet"]').forEach((l) => { const href = l.getAttribute("href");
        if (href.startsWith("css/") && !css.includes(href)) l.remove(); });

      for (const src of scripts.filter((s) => s.includes("projects.js"))) await rodar(src);
      window.diaszPagina?.();
      for (const src of scripts.filter((s) => !s.includes("projects.js"))) await rodar(src);

      const alvo = url.hash && document.getElementById(url.hash.slice(1));
      if (alvo) alvo.scrollIntoView({ behavior: "instant" });
      else scrollTo({ top: y, behavior: "instant" });
    } catch (e) {
      location.href = url.href;
    }
  }

  const interna = (url) => url.origin === location.origin && PAGINAS.includes(nome(url));
  window.diaszIr = (href) => {
    const url = new URL(href, location.href);
    if (interna(url)) abrir(url); else location.href = url.href;
  };

  // links que ainda não foram tratados por outro script
  document.addEventListener("click", (e) => {
    const a = e.target.closest?.("a[href]");
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === "_blank" || a.hasAttribute("download") || a.getAttribute("href").startsWith("#")) return;
    const url = new URL(a.href);
    if (!interna(url)) return;
    e.preventDefault();
    abrir(url);
  });

  addEventListener("popstate", (e) => {
    const url = new URL(location.href);
    if (chave(url) !== atual) abrir(url, { empurrar: false, y: e.state?.y || 0 });
  });
})();
