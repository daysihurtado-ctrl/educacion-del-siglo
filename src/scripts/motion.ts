/**
 * CAPA DE MOVIMIENTO
 * -------------------------------------------------------------
 * Principio: "mejora progresiva". El HTML ya trae todo el contenido
 * visible; este script solo añade movimiento encima. Si el JS falla
 * o el usuario pidió menos movimiento, la página se lee igual.
 *
 *  - Lenis: scroll suave con inercia.
 *  - GSAP + ScrollTrigger: animaciones ligadas al scroll.
 *  - IntersectionObserver: saber en qué sección está el lector.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) =>
  Array.from(r.querySelectorAll<T>(s));

/* ---------- 1. Scroll suave + enlaces internos ---------- */
let lenis: Lenis | null = null;
if (!reduce) {
  lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4) });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis!.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

function irA(hash: string, inmediato = false) {
  const el = hash && hash !== '#' ? document.getElementById(hash.slice(1)) : null;
  if (!el) return;
  // Deja espacio para la cabecera (64px) y, en capítulos, la barra de chips
  const off = hash === '#portada' ? 0 : chipsWrap ? -128 : -72;
  if (lenis) lenis.scrollTo(el, { offset: off, immediate: inmediato });
  else el.scrollIntoView({ behavior: inmediato ? 'auto' : 'smooth' });
  history.replaceState(null, '', hash);
}

document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  if (!a) return;
  e.preventDefault();
  menu?.open && menu.close();
  irA(a.getAttribute('href')!);
});

/* ---------- 2. Menú (índice) móvil con <dialog> nativo ---------- */
const menu = $<HTMLDialogElement>('[data-menu]');
$$('[data-menu-open]').forEach((b) => b.addEventListener('click', () => menu?.showModal()));
$('[data-menu-close]')?.addEventListener('click', () => menu?.close());
menu?.addEventListener('click', (e) => e.target === menu && menu.close()); // clic en el fondo

/* ---------- 3. Barra de progreso, cabecera e índice lateral ---------- */
const progress = $('[data-progress]');
const progressText = $('[data-progress-text]');
const progressMini = $('[data-progress-mini]');
const chipsWrap = $('[data-chips-wrap]');
const header = $('[data-header]');
const toc = $('[data-toc]');
const cover = $('#portada');
const footer = $('footer');

function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  const p = max > 0 ? scrollY / max : 0;
  if (progress) progress.style.transform = `scaleX(${p})`;
  if (progressMini) progressMini.style.transform = `scaleX(${p})`;
  if (progressText) progressText.textContent = String(Math.round(p * 100));
  header?.toggleAttribute('data-scrolled', scrollY > 40);
  const pasadaPortada = cover ? cover.getBoundingClientRect().bottom < 120 : true;
  const antesDelPie = footer ? footer.getBoundingClientRect().top > innerHeight * 0.6 : true;
  toc?.toggleAttribute('data-visible', pasadaPortada && antesDelPie);
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- 4. Sección activa (índice + etiqueta en cabecera) ---------- */
const current = $('[data-current]');
const secciones = $$('[data-section]');
const links = $$('[data-toc-link]');
const visibles = new Map<Element, number>();

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => visibles.set(en.target, en.isIntersecting ? en.intersectionRatio : 0));
    // La sección "activa" es la última cuyo inicio ya pasó el tercio superior de la pantalla
    let activa: HTMLElement | undefined;
    for (const s of secciones) if (s.getBoundingClientRect().top < innerHeight * 0.35) activa = s;
    if (!activa) return;
    if (current) current.textContent = activa.id === 'portada' ? '' : activa.dataset.section ?? '';
    const unidad = activa.id.startsWith('semana')
      ? links.find((l) => l.dataset.tocLink?.startsWith('unidad') && l.parentElement?.querySelector(`[data-toc-link="${activa!.id}"]`))?.dataset.tocLink
      : activa.id;
    links.forEach((l) => l.toggleAttribute('data-active', l.dataset.tocLink === activa!.id || l.dataset.tocLink === unidad));
  },
  { threshold: [0, 0.25, 0.5, 1], rootMargin: '0px 0px -40% 0px' },
);
secciones.forEach((s) => io.observe(s));

/* ---------- 4b. Chips de secciones del capítulo (navegación rápida en móvil) ---------- */
const chipsBox = $('[data-chips]');
const bloques = $$('[data-block]').filter((b) => b.id);
if (chipsBox && chipsWrap && bloques.length > 1) {
  chipsWrap.hidden = false;
  const chips = bloques.map((b, i) => {
    const a = document.createElement('a');
    a.href = `#${b.id}`;
    a.className =
      'shrink-0 max-w-[15rem] truncate whitespace-nowrap rounded-full border border-line px-4 py-1.5 text-[0.8rem] font-medium text-ink-soft transition-colors data-[on]:border-ink data-[on]:bg-ink data-[on]:text-paper';
    a.textContent = `${String(i + 1).padStart(2, '0')} · ${b.dataset.block}`;
    chipsBox.appendChild(a);
    return a;
  });
  // Resalta el bloque en pantalla y desplaza el chip activo a la vista
  let previo = -1;
  const marcar = () => {
    let k = 0;
    bloques.forEach((b, i) => b.getBoundingClientRect().top < innerHeight * 0.4 && (k = i));
    if (k === previo) return;
    previo = k;
    chips.forEach((c, i) => c.toggleAttribute('data-on', i === k));
    const c = chips[k];
    chipsBox.scrollTo({ left: c.offsetLeft - chipsBox.clientWidth / 2 + c.clientWidth / 2, behavior: reduce ? 'auto' : 'smooth' });
  };
  addEventListener('scroll', marcar, { passive: true });
  marcar();
}

/* ---------- 5. Animaciones (solo si se permite movimiento) ---------- */
if (!reduce) {
  // 5a. Entrada de la portada (solo existe en la página de inicio)
  if (cover) gsap.timeline({ defaults: { ease: 'expo.out' } })
    .from('[data-title-word]', { yPercent: 110, duration: 1.3, stagger: 0.09 })
    .from('[data-intro]', { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08 }, '-=0.95')
    .from('[data-intro-logo]', { scale: 0.85, autoAlpha: 0, rotate: -8, duration: 1.6 }, 0.2);

  // Utilidad: ejecuta `fn` una sola vez cuando el elemento entra en pantalla
  // o si ya quedó por encima (p. ej. al llegar con un enlace #semana4).
  // `arriba` = true cuando el elemento ya quedó atrás: se muestra sin animar.
  const alEntrar = (els: Element[], fn: (el: Element, arriba: boolean) => void, margen = '0px 0px -12% 0px') => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          const arriba = !en.isIntersecting && en.boundingClientRect.top < 0;
          if (en.isIntersecting || arriba) {
            obs.unobserve(en.target);
            fn(en.target, arriba);
          }
        }),
      { rootMargin: margen },
    );
    els.forEach((el) => obs.observe(el));
  };

  // 5b. Aparición escalonada: los elementos que entran juntos se escalonan
  const reveals = $$('[data-reveal]').filter((el) => !el.closest('#portada'));
  gsap.set(reveals, { autoAlpha: 0, y: 28 });
  let cola: Element[] = [];
  let pendiente = 0;
  alEntrar(reveals, (el, arriba) => {
    if (arriba) return void gsap.set(el, { autoAlpha: 1, y: 0 });
    cola.push(el);
    cancelAnimationFrame(pendiente);
    pendiente = requestAnimationFrame(() => {
      const lote = cola;
      cola = [];
      // El escalonado total nunca pasa de 0.6 s, aunque entren muchos elementos juntos
      gsap.to(lote, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: { amount: Math.min(0.6, lote.length * 0.08) } });
    });
  });

  // 5c. Líneas de tiempo: la línea se dibuja con el scroll (scrub) y los hitos aparecen en orden
  $$('[data-timeline]').forEach((tl) => {
    const line = $('[data-timeline-line]', tl);
    const items = $$('[data-timeline-item]', tl);
    const vertical = innerWidth < 768;
    gsap.fromTo(line, vertical ? { scaleY: 0 } : { scaleX: 0 }, {
      ...(vertical ? { scaleY: 1 } : { scaleX: 1 }),
      ease: 'none',
      scrollTrigger: { trigger: tl, start: 'top 80%', end: 'bottom 55%', scrub: 0.6 },
    });
    gsap.set(items, { autoAlpha: 0, y: 30 });
    alEntrar([tl], (_, arriba) => gsap.to(items, arriba ? { autoAlpha: 1, y: 0, duration: 0 } : { autoAlpha: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.15 }));
  });

  // 5d. Escalera de la taxonomía: los peldaños suben uno tras otro
  $$('[data-stairs]').forEach((st) => {
    const steps = $$('[data-stair]', st);
    gsap.set(steps, { yPercent: 40, autoAlpha: 0 });
    alEntrar([st], (_, arriba) => gsap.to(steps, arriba ? { yPercent: 0, autoAlpha: 1, duration: 0 } : { yPercent: 0, autoAlpha: 1, duration: 0.9, ease: 'expo.out', stagger: 0.12 }));
  });

  // 5e. Barras de ponderación + contadores
  const bars = $$('[data-bar]');
  if (bars.length) {
    gsap.set(bars, { scaleX: 0 });
    alEntrar([bars[0].parentElement!], () => gsap.to(bars, { scaleX: 1, duration: 1.2, ease: 'expo.out', stagger: 0.12 }));
  }
  alEntrar($$('[data-count]'), (el) => {
    const fin = Number((el as HTMLElement).dataset.count);
    const obj = { v: 0 };
    gsap.to(obj, { v: fin, duration: 1.4, ease: 'power2.out', onUpdate: () => (el.textContent = String(Math.round(obj.v))) });
  });

  // 5f. Parallax de los numerales grandes
  $$('[data-parallax]').forEach((el) =>
    gsap.to(el, {
      yPercent: -25, ease: 'none',
      scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
    }),
  );
}

/* ---------- 6. Respetar el #hash de la URL al cargar ---------- */
addEventListener('load', () => {
  ScrollTrigger.refresh();
  if (location.hash) irA(location.hash, true);
});

/* ---------- 7. Al imprimir, mostrar todo aunque no se haya animado ---------- */
addEventListener('beforeprint', () =>
  gsap.set('[data-reveal], [data-intro], [data-timeline-item], [data-stair], [data-bar]', { clearProps: 'all' }),
);
