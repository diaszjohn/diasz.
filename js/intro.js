/* Abertura: a logo se desenha, preenche e vira uma janela para o site.
   Aparece uma vez por visita. Para rever: index.html?intro  |  Clique ou Esc pula. */
(() => {
  const el = document.getElementById("intro");
  if (!el) return;
  const KEY = "diasz_intro_done";
  let seen = false;
  try { seen = sessionStorage.getItem(KEY) === "1"; } catch (e) {}
  const force = /[?&]intro/.test(location.search);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !window.Path2D || (seen && !force)) { el.remove(); return; }
  try { sessionStorage.setItem(KEY, "1"); } catch (e) {}

  const LOGO = new Path2D("M949.7 147.5 L947.5 150.1 L938.3 178.1 L937.9 181.2 L939.2 183.8 L941.8 185.1 L981.6 185.1 L986.4 182.1 L996.5 151.4 L996.5 148.8 L994.7 146.6 L992.6 145.7 L953.6 145.7ZM523.0 182.1 L524.7 184.2 L526.9 185.1 L677.9 185.1 L688.4 183.8 L698.9 180.3 L709.4 174.2 L718.2 165.9 L726.0 153.6 L730.9 139.6 L733.0 129.5 L733.0 124.7 L731.7 118.6 L728.7 112.9 L725.2 109.4 L715.1 104.6 L705.0 102.8 L614.9 102.4 L610.9 98.9 L610.9 93.7 L613.1 89.3 L615.8 86.7 L620.1 84.5 L856.0 84.0 L858.6 84.9 L747.0 147.9 L744.9 151.0 L736.1 179.0 L736.5 182.9 L740.0 185.1 L912.9 185.1 L916.0 183.8 L918.2 181.6 L926.5 155.8 L926.0 153.2 L923.9 151.4 L835.9 150.5 L946.6 88.0 L949.2 84.0 L957.1 59.5 L958.0 53.8 L954.5 50.8 L600.4 50.8 L586.0 53.0 L578.6 55.6 L567.6 62.1 L559.7 69.6 L554.0 77.5 L550.1 85.8 L544.9 104.6 L544.9 113.8 L546.6 119.5 L548.8 123.0 L553.6 127.4 L558.9 130.0 L565.9 132.2 L574.6 133.5 L661.7 133.5 L666.1 136.5 L666.5 141.4 L665.6 144.0 L661.3 149.7 L655.6 151.9 L535.2 151.9 L532.6 153.2 L530.4 156.2 L523.0 179.4ZM351.9 53.0 L350.1 56.0 L343.1 78.3 L343.1 82.3 L344.9 84.0 L453.0 84.0 L459.1 85.3 L463.5 88.8 L464.8 92.8 L463.9 98.5 L447.7 149.2 L446.0 151.9 L380.7 151.9 L377.2 150.5 L374.2 146.2 L374.6 140.5 L376.8 136.5 L380.3 133.0 L384.7 130.9 L435.0 130.4 L437.2 129.5 L439.8 126.9 L446.0 108.5 L446.4 103.7 L444.2 101.5 L363.2 101.1 L349.2 103.3 L336.5 108.5 L330.0 112.9 L322.5 120.4 L316.4 130.4 L310.3 147.9 L309.0 153.6 L309.4 166.3 L312.9 173.7 L316.8 177.7 L324.3 182.1 L339.2 185.1 L494.1 185.1 L499.8 182.1 L530.9 85.8 L530.9 71.3 L528.2 64.8 L523.0 58.6 L519.0 56.0 L510.7 52.5 L498.9 50.8 L356.2 50.8ZM317.7 51.6 L315.1 50.8 L262.1 50.8 L257.3 53.8 L216.2 179.9 L216.2 181.6 L217.9 184.2 L220.1 185.1 L273.5 185.1 L276.1 184.2 L279.2 181.6 L319.0 57.8 L319.5 54.7ZM264.3 34.1 L267.8 36.3 L323.0 35.9 L326.5 33.3 L334.4 9.2 L334.4 5.3 L331.7 3.1 L274.8 3.5 L271.8 6.6 L264.3 30.2ZM247.7 4.8 L245.1 3.1 L189.5 3.1 L186.0 5.7 L139.2 150.5 L135.7 151.4 L76.6 151.0 L73.5 149.7 L70.9 147.0 L69.6 144.0 L69.6 139.6 L84.0 94.5 L86.2 90.6 L90.6 86.7 L96.7 84.5 L140.5 84.5 L143.5 83.6 L145.7 81.8 L154.0 57.3 L154.5 54.3 L152.3 51.2 L68.3 51.2 L55.6 54.3 L42.5 61.3 L31.9 71.3 L24.5 84.0 L6.6 138.3 L3.1 151.0 L2.6 160.2 L4.4 167.2 L7.4 172.9 L12.7 178.1 L19.7 182.1 L24.9 183.8 L34.1 185.1 L186.4 185.1 L190.4 183.4 L193.0 179.9 L248.1 8.3Z");
  const H = 188.6, PX = 496.3, PY = 84.0, R = 33.7;
  const LEN = 2600;
  const ctx = el.getContext("2d");
  const css = getComputedStyle(document.documentElement);
  const bg = css.getPropertyValue("--bg").trim();
  const accent = css.getPropertyValue("--accent").trim();
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  let elapsed = 0, last = null, raf = 0, done = false;
  const root = document.documentElement;
  root.classList.add("intro-on"); // pausa o fundo enquanto a abertura roda

  const end = () => { done = true; cancelAnimationFrame(raf); root.classList.remove("intro-on"); el.remove(); removeEventListener("keydown", onKey); dispatchEvent(new Event("diasz:intro-fim")); };
  const onKey = (e) => { if (e.key === "Escape") end(); };
  addEventListener("keydown", onKey);
  el.addEventListener("click", end);

  const frame = (now) => {
    // se um quadro demorar, a animação espera em vez de pular
    elapsed += last === null ? 0 : Math.min(now - last, 34);
    last = now;
    const t = elapsed;
    const dpr = Math.min(devicePixelRatio || 1, 1.25);
    const W = el.clientWidth, Vh = el.clientHeight;
    if (el.width !== Math.round(W * dpr) || el.height !== Math.round(Vh * dpr)) {
      el.width = Math.round(W * dpr); el.height = Math.round(Vh * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, Vh);

    const draw = ease(clamp(t / 900));
    const fill = ease(clamp((t - 800) / 500));
    const zoom = clamp((t - 1550) / 1000);
    const base = Math.min(460, W * 0.72) / 1000;
    const z = ease(zoom);
    const s = base * Math.pow(Math.hypot(W, Vh) / (R * base), z);
    const ax = W / 2 + (PX - 500) * base * (1 - z);
    const ay = Vh / 2 + (PY - H / 2) * base * (1 - z);

    ctx.save();
    ctx.translate(ax, ay); ctx.scale(s, s); ctx.translate(-PX, -PY);
    if (zoom > 0) {
      ctx.globalCompositeOperation = "destination-out";
      ctx.globalAlpha = clamp(zoom * 3.5);
      ctx.fill(LOGO, "evenodd");
      ctx.globalCompositeOperation = "source-over";
    }
    ctx.globalAlpha = fill * (1 - clamp(zoom * 3.5));
    ctx.fillStyle = accent;
    ctx.fill(LOGO, "evenodd");
    ctx.globalAlpha = 1 - clamp(zoom * 2);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.6 / s;
    ctx.setLineDash([1400 * draw, 4000]);
    ctx.stroke(LOGO);
    ctx.restore();

    el.style.opacity = 1 - clamp((t - 2300) / 300);
    if (t < LEN) raf = requestAnimationFrame(frame); else end();
  };
  // fundo pintado já; a animação começa quando a página terminou de carregar (ou após 700 ms)
  let started = false;
  const go = () => {
    if (started || done) return;
    started = true;
    requestAnimationFrame(() => { raf = requestAnimationFrame(frame); });
  };
  el.style.background = bg;
  el.classList.remove("is-running");
  addEventListener("load", () => { el.classList.add("is-running"); el.style.background = ""; go(); }, { once: true });
  setTimeout(() => { el.classList.add("is-running"); el.style.background = ""; go(); }, 700);
})();
