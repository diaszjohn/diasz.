/* Cartão 3D: espessura, inclinação, reflexo, flutuação e giro. */
(() => {
  const card = document.getElementById("diaszCard");
  if (!card) return;
  const stage = card.closest(".card-stage");
  const tilt = card.closest(".card-tilt");
  const front = card.querySelector(".card-face--front");
  const back = card.querySelector(".card-face--back");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const size = () => {
    const base = Math.max(220, stage.clientWidth / 1.6);
    back.style.bottom = "auto";
    const need = back.offsetHeight;
    back.style.bottom = "";
    const flipped = card.classList.contains("is-flipped");
    card.style.height = (flipped ? Math.max(base, need) : base) + "px";
  };
  const sync = () => {
    const flipped = card.classList.contains("is-flipped");
    front.inert = flipped;
    back.inert = !flipped;
    size();
  };
  new MutationObserver(sync).observe(card, { attributes: true, attributeFilter: ["class"] });
  new ResizeObserver(size).observe(stage);
  sync();

  if (calm) return;
  const reset = () => { tilt.style.setProperty("--rx", "0deg"); tilt.style.setProperty("--ry", "0deg"); stage.classList.remove("is-active"); };
  const move = (e) => {
    const r = stage.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    const y = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
    // no verso a inclinação é mínima, para não atrapalhar o formulário
    const k = card.classList.contains("is-flipped") ? 3 : 18;
    tilt.style.setProperty("--ry", ((x - 0.5) * k).toFixed(2) + "deg");
    tilt.style.setProperty("--rx", ((0.5 - y) * k).toFixed(2) + "deg");
    stage.style.setProperty("--gx", (x * 100).toFixed(1) + "%");
    stage.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
    stage.classList.add("is-active");
  };
  stage.addEventListener("pointermove", move);
  stage.addEventListener("pointerdown", move);
  stage.addEventListener("pointerleave", reset);
  stage.addEventListener("pointercancel", reset);
  stage.addEventListener("pointerup", (e) => { if (e.pointerType !== "mouse") reset(); });
})();
