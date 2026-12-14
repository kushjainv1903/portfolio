// One fixed SVG. Only transforms change per frame, and the loop stops at rest.
export function mount() {
  const fox = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  fox.setAttribute("aria-hidden", "true");
  fox.setAttribute("viewBox", "0 0 44 36");
  fox.setAttribute("class", "fox");
  fox.innerHTML = `
 <g class="animal" stroke="#23182b" stroke-linejoin="round" stroke-width="1.4">
 <g class="tail"><path fill="#ff832f" d="M21 24Q5 31 2 9Q12 9 21 20Z"/>
 <path fill="#ffefdb" stroke="none" d="M3 10L6 18L8 15L10 16L9 13L12 12Z"/></g>
 <g class="paws" fill="#402038"><path d="M16 23V31H21L22 22M28 23L30 31H34L33 23"/></g>
 <path fill="#f77529" d="M12 25Q14 15 26 16L35 19L33 27H16Z"/>
 <path fill="#fff1d9" stroke="none" d="M25 21L34 20L32 26H22Z"/>
 <g class="head">
 <path fill="#ff9238" d="M21 18L21 6L28 11L34 10L39 5L40 17L42 20L34 25L24 23L19 19Z"/>
 <path fill="#472338" stroke="none" d="M23 10V15L26 13ZM36 12L38 9V14Z"/>
 <path fill="#fff4e1" stroke="none" d="M21 18L27 18L33 21L39 17L41 20L34 24L25 22Z"/>
 <path class="closed" d="M27 17h4m4 0h4"/><path class="eyes" stroke-width="2.4" d="M29 15V18M37 15V18"/>
 <path fill="#24172a" d="M32 20H35L34 21Z"/>
 </g></g>
 <path class="spark" fill="#e4ccff" d="M14 0L15 4L19 5L15 6L14 10L13 6L9 5L13 4Z"/>
 <path class="sleep" d="M20 9h4l-4 4h4M26 2h6l-6 6h6" stroke="#e8d9ff" stroke-width="1.5" fill="none"/>`;
  document.body.append(fox);
  let x = 0,
    y = 0,
    tx = 0,
    ty = 0,
    direction = 1,
    last = 0,
    frame = 0,
    bounce = 0,
    timer = 0,
    visible = false;
  let width = innerWidth,
    height = innerHeight;
  function resize() {
    width = innerWidth;
    height = innerHeight;
    hide();
  }
  function state(value: string) {
    if (fox.dataset.state !== value) fox.dataset.state = value;
  }
  function tick(now: number) {
    frame = 0;
    const dt = Math.min(48, now - last);
    last = now;
    const alpha = 1 - Math.exp(-dt / 92);
    const dx = tx - x,
      dy = ty - y;
    if (Math.abs(dx) > 2) direction = Math.sign(dx);
    x += dx * alpha;
    y += dy * alpha;
    const run = dx * dx + dy * dy > 1;
    const jumping = bounce > now;
    const lift = jumping
      ? Math.sin(((bounce - now) * Math.PI) / 420) * 19
      : run
        ? Math.abs(Math.sin(now / 65)) * 4
        : 0;
    state(jumping ? "jump" : run ? "run" : "idle");
    fox.style.transform =
      "translate3d(" +
      x.toFixed(1) +
      "px," +
      (y - lift).toFixed(1) +
      "px,0) scaleX(" +
      direction +
      ")";
    if (run || jumping) frame = requestAnimationFrame(tick);
    else timer = window.setTimeout(() => state("sleep"), 3300);
  }
  function move(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    clearTimeout(timer);
    tx = Math.min(width - 46, Math.max(2, event.clientX - 20));
    ty = Math.min(height - 38, Math.max(20, event.clientY + 13));
    if (!visible) {
      visible = true;
      x = tx;
      y = ty;
      fox.style.visibility = "visible";
    }
    if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  function click(event: PointerEvent) {
    bounce = performance.now() + 420;
    move(event);
  }
  function hide() {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    frame = 0;
    visible = false;
    fox.style.visibility = "hidden";
  }
  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerdown", click, { passive: true });
  window.addEventListener("resize", resize);
  document.documentElement.addEventListener("pointerleave", hide);
  return () => {
    hide();
    fox.remove();
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerdown", click);
    window.removeEventListener("resize", resize);
    document.documentElement.removeEventListener("pointerleave", hide);
  };
}
