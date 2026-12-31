/* Som da abertura, gerado no próprio navegador (sem arquivos): um "woosh" e um fundo ambiente.
   Os navegadores só liberam áudio depois de um toque, clique ou tecla. */
(() => {
  const btn = document.getElementById("somBtn");
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!btn || !AC) { btn?.remove(); return; }
  const KEY = "diasz-som", VOLUME = 0.5;
  let mudo = false;
  try { mudo = localStorage.getItem(KEY) === "off"; } catch (e) {}
  let ctx, saida, timer, wooshPendente = false, passo = 0, proximo = 0;
  // lembra, só durante a visita, se a música estava tocando e em que acorde ia
  const ler = (k) => { try { return sessionStorage.getItem(k); } catch (e) { return null; } };
  const gravar = (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} };
  const inicio = () => !!document.querySelector(".hero--mesa");
  passo = Number(ler("diasz-som-passo")) || 0;

  const ICONE = (on) => '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/>' +
    (on ? '<path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/>' : '<path d="M17 9l5 6M22 9l-5 6"/>') + "</svg>";
  const tocando = () => !mudo && ctx?.state === "running";
  const pintar = () => {
    btn.innerHTML = ICONE(tocando());
    btn.setAttribute("aria-label", tocando() ? "Desligar som" : "Ligar som");
    btn.setAttribute("aria-pressed", String(tocando()));
  };

  const nota = (freq, quando, dura, vol, tipo, destino) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = tipo; o.frequency.value = freq;
    o.detune.value = Math.random() * 10 - 5;
    g.gain.setValueAtTime(0.0001, quando);
    g.gain.exponentialRampToValueAtTime(vol, quando + dura * 0.35);
    g.gain.exponentialRampToValueAtTime(0.0001, quando + dura);
    o.connect(g).connect(destino);
    o.start(quando); o.stop(quando + dura + 0.05);
  };

  // quatro acordes lentos, com algumas notas agudas por cima
  const ACORDES = [[110, 164.81, 220, 329.63], [87.31, 130.81, 220, 261.63], [130.81, 196, 246.94, 329.63], [98, 146.83, 220, 293.66]];
  let filtro, eco;
  const montar = () => {
    ctx = new AC();
    saida = ctx.createGain(); saida.gain.value = VOLUME; saida.connect(ctx.destination);
    filtro = ctx.createBiquadFilter(); filtro.type = "lowpass"; filtro.frequency.value = 900; filtro.connect(saida);
    eco = ctx.createDelay(1); eco.delayTime.value = 0.45;
    const volta = ctx.createGain(); volta.gain.value = 0.4;
    eco.connect(volta).connect(eco); eco.connect(saida);
    ctx.onstatechange = pintar;
  };
  const agendar = () => {
    if (ctx.state !== "running") return;
    if (proximo < ctx.currentTime) proximo = ctx.currentTime + 0.05;
    while (proximo < ctx.currentTime + 1) {
      const acorde = ACORDES[passo % ACORDES.length];
      acorde.forEach((f) => nota(f, proximo, 7.5, 0.035, "sawtooth", filtro));
      [2, 4, 7].forEach((t, i) => nota(acorde[(passo + i * 2) % 4] * 4, proximo + t * 0.8, 0.9, 0.025, "sine", eco));
      passo++; proximo += 6.4;
      gravar("diasz-som-passo", passo - 1);
    }
  };

  const woosh = () => {
    const t = ctx.currentTime, dura = 1.1;
    const buf = ctx.createBuffer(1, ctx.sampleRate * dura, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    src.buffer = buf; f.type = "bandpass"; f.Q.value = 1.2;
    f.frequency.setValueAtTime(200, t);
    f.frequency.exponentialRampToValueAtTime(3500, t + 0.5);
    f.frequency.exponentialRampToValueAtTime(300, t + dura);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.5, t + 0.45);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dura);
    src.connect(f).connect(g).connect(saida);
    src.start(t);
  };

  const ligar = async () => {
    if (mudo) return;
    if (!ctx) montar();
    try { await ctx.resume(); } catch (e) { return; }
    if (ctx.state !== "running") return;
    gravar("diasz-som-ativo", "1");
    if (wooshPendente) { wooshPendente = false; woosh(); }
    agendar();
    timer ??= setInterval(agendar, 500);
    pintar();
  };

  addEventListener("diasz:intro-fim", () => {
    wooshPendente = true;
    ligar();
    // se o navegador segurar o áudio, o woosh só vale para um toque logo em seguida
    setTimeout(() => { wooshPendente = false; }, 6000);
  });
  // o primeiro gesto libera o som
  // fora da página inicial, só continua o que já estava tocando
  const continuar = () => ler("diasz-som-ativo") === "1";
  const gesto = (e) => { if ((inicio() || continuar()) && !e.target.closest?.("#somBtn, a")) ligar(); };
  ["click", "touchend", "keydown"].forEach((n) => addEventListener(n, gesto, { passive: true }));

  btn.addEventListener("click", () => {
    mudo = tocando();
    try { localStorage.setItem(KEY, mudo ? "off" : "on"); } catch (e) {}
    if (mudo) { ctx.suspend(); pintar(); } else ligar();
  });
  document.addEventListener("visibilitychange", () => {
    if (!ctx || mudo) return;
    if (document.hidden) ctx.suspend(); else ctx.resume();
  });
  pintar();
  if (continuar()) ligar();
  addEventListener("pageshow", (e) => { if (e.persisted && continuar()) ligar(); });
})();
