/**
 * OVG Solutions: Estrategia de Negocios Internacionales
 * JavaScript Vanilla Corporativo
 */

// 1. Base de datos de entrevistas en TV y conferencias (Hero Section - 11 videos)
// Video principal: Brújula Internacional (f6AchS7QvgU)
const entrevistasOVG = [
  {
    id: "f6AchS7QvgU",
    titulo: "Oportunidades de Negocio Internacional en Venezuela | Brújula Internacional",
    programa: "Brújula Internacional",
    canal: "YouTube",
    descripcion: "Análisis sobre diplomacia comercial, articulación con embajadas y cámaras binacionales, y oportunidades para la exportación e inversión."
  },
  {
    id: "yxrAl8xZpkA",
    titulo: "Entrevista TV • Análisis Gerencial e Internacional",
    programa: "Entrevista TV",
    canal: "YouTube",
    descripcion: "Perspectivas gerenciales sobre estrategia de negocios internacionales, PyMEs y competitividad empresarial."
  },
  {
    id: "NhAzlgwM6no",
    titulo: "Entrevista TV • Análisis Gerencial e Internacional",
    programa: "Entrevista TV",
    canal: "YouTube",
    descripcion: "Reflexiones sobre desarrollo organizacional, talento humano y fortalecimiento del sector productivo."
  },
  {
    id: "28wFThml4YY",
    titulo: "Entrevista TV • Análisis Gerencial e Internacional",
    programa: "Entrevista TV",
    canal: "YouTube",
    descripcion: "Visión estratégica sobre emprendimiento, empresa familiar y gestión de proyectos de alto impacto."
  },
  {
    id: "CWJuwLjTtlo",
    titulo: "Entrevista TV • Análisis Gerencial e Internacional",
    programa: "Entrevista TV",
    canal: "YouTube",
    descripcion: "Claves para la cooperación empresarial internacional y la apertura de nuevos mercados."
  },
  {
    id: "bCvsi7evB-s",
    titulo: "Entrevista TV • Análisis Gerencial e Internacional",
    programa: "Entrevista TV",
    canal: "YouTube",
    descripcion: "Aportes sobre gerencia moderna, liderazgo ejecutivo y desarrollo empresarial sustentable."
  },
  {
    id: "Q8zU8pYf_xY",
    titulo: "Entrevista TV • Análisis Gerencial e Internacional",
    programa: "Entrevista TV",
    canal: "YouTube",
    descripcion: "Estrategias para PyMEs y organizaciones institucionales en entornos de cambio y globalización."
  },
  {
    id: "QWQvxd_wydQ",
    titulo: "Entrevista TV • Análisis Gerencial e Internacional",
    programa: "Entrevista TV",
    canal: "YouTube",
    descripcion: "Análisis de oportunidades comerciales, alianzas estratégicas y desarrollo de capacidades directivas."
  },
  {
    id: "4pZmR2lirYE",
    titulo: "Entrevista TV • Análisis Gerencial e Internacional",
    programa: "Entrevista TV",
    canal: "YouTube",
    descripcion: "Análisis gerencial sobre apertura de mercados globales, inserción competitiva y alianzas estratégicas."
  },
  {
    id: "dbDovZD7Jjg",
    titulo: "Entrevista TV • Análisis Gerencial e Internacional",
    programa: "Entrevista TV",
    canal: "YouTube",
    descripcion: "Claves metodológicas para la cooperación empresarial, transferencia tecnológica y fortalecimiento PyME."
  },
  {
    id: "UHqKzPdFrHc",
    titulo: "Entrevista TV • Análisis Gerencial e Internacional",
    programa: "Entrevista TV",
    canal: "YouTube",
    descripcion: "El rol del capital humano, el desarrollo gerencial y la investigación aplicada en los sectores productivos."
  }
];

// 2. Desarrollo de Nuestra Organización por Periodos, Etapas y Eventos Relevantes (Línea del Tiempo)
const hitosTrayectoria = [
  {
    periodo: "1979 – 1982",
    titulo: "Investigación Aplicada en Escuelas de Gerencia del Reino Unido",
    instituciones: "Reino Unido • Investigación de Maestría",
    detalle: "Desarrollo de la idea fundacional basada en un proyecto de investigación aplicada en escuelas de gerencia y universidades del Reino Unido, orientado al fortalecimiento del empresario y de las organizaciones de pequeña y mediana escala."
  },
  {
    periodo: "1982 – 1983",
    titulo: "Catálogo de Consultoría y Creación del Sistema SICOA",
    instituciones: "Sistema Integral de Consultoría Organizacional Aplicado (SICOA)",
    detalle: "Estructuración de la propuesta en un plan de acción formal, definición del catálogo de áreas de consultoría, inicio del ejercicio profesional independiente y creación del sistema SICOA (Sistema Integral de Consultoría Organizacional Aplicado)."
  },
  {
    periodo: "1985 – 1990",
    titulo: "Registro de METODOGER en Caracas y Consolidación PyME",
    instituciones: "Caracas, Venezuela • Junio de 1985",
    detalle: "Inicio y registro formal de METODOGER en Caracas, Venezuela en junio de 1985, consolidando la práctica de consultoría gerencial, desarrollo de capital humano y asesoría estratégica enfocada en el sector PyME."
  },
  {
    periodo: "1990 – 1993",
    titulo: "Doctorado Europeo y Acreditación Multilateral",
    instituciones: "Reino Unido y España • BID • Banco Mundial • Unión Europea",
    detalle: "Estudios avanzados de Doctorado Europeo en Creación y Dirección de Empresas (Universidad Autónoma de Barcelona y Durham University Business School), desarrollo de consultoría internacional y acreditación ante organismos multilaterales (BID, Banco Mundial y Unión Europea)."
  },
  {
    periodo: "1993 – 2000",
    titulo: "Proyectos de Exportación y Entrenamientos en Japón e India",
    instituciones: "Centroamérica • Sudamérica • Unión Europea • Japón • India",
    detalle: "Ejecución de proyectos internacionales de exportación en Centroamérica y Sudamérica con fondos de la Unión Europea, complementados con entrenamientos gerenciales avanzados en desarrollo industrial sustentable y PyMEs en Japón y en gestión del talento humano y empleo en India."
  },
  {
    periodo: "2001 – 2010",
    titulo: "Cooperación Internacional, BuyUSA.com, CEDIE y Pasantía SBA",
    instituciones: "Corea del Sur • Embajadas Acreditadas • EE.UU. (SBA) • CEDIE, A.C.",
    detalle: "Entrenamiento gerencial en Corea del Sur, cooperación comercial con embajadas acreditadas, certificación en el programa BuyUSA.com, creación de CEDIE, A.C. (ONG para el desarrollo empresarial sustentable y el emprendimiento) y pasantía gerencial en EE.UU. junto a la Small Business Administration (SBA)."
  },
  {
    periodo: "2011 – Actualidad",
    titulo: "Consolidación del Grupo OVG Solutions",
    instituciones: "OVG Solutions • METODOGER Consultoría • CEDIE, A.C.",
    detalle: "Consolidación del Grupo OVG Solutions como firma de estrategia de negocios internacionales, consultoría gerencial en empresa familiar y planes de sucesión, desarrollo empresarial PyME y cooperación empresarial transfronteriza."
  }
];

// 3. Conexiones de Conocimientos y Cooperación Empresarial (Genérico y por Regiones)
const conexionesCooperacion = [
  {
    region: "europa",
    titulo: "Reino Unido y Unión Europea",
    paises: "Reino Unido • Unión Europea • España • Bélgica",
    tipo: "Universidades, Centros Especializados y Cámaras Binacionales",
    detalle: "Intercambio académico-gerencial y cooperación técnica en investigación aplicada, creación de empresas, desarrollo PyME, proyectos con fondos europeos y vínculos comerciales con cámaras binacionales y embajadas acreditadas."
  },
  {
    region: "norteamerica",
    titulo: "Estados Unidos",
    paises: "Estados Unidos",
    tipo: "Agencias de Fomento PyME, Universidades y Cámaras de Comercio",
    detalle: "Cooperación institucional derivada de pasantías en agencias de desarrollo para pequeñas empresas (SBA), certificación en programas de promoción comercial (BuyUSA.com) y acompañamiento a empresas en exploración del mercado norteamericano."
  },
  {
    region: "asia-oceania",
    titulo: "Asia y Oceanía",
    paises: "Japón • India • Corea del Sur • Australia • Nueva Zelanda",
    tipo: "Centros de Productividad, Institutos de Talento y Alianzas Comerciales",
    detalle: "Transferencia de buenas prácticas en productividad industrial sustentable, gestión estratégica del recurso humano, políticas de fomento al emprendimiento y exploración de acuerdos de cooperación comercial y tecnológica."
  },
  {
    region: "latinoamerica",
    titulo: "Venezuela, Región Andina y Centroamérica",
    paises: "Venezuela • Perú • Guatemala • Centroamérica",
    tipo: "Cámaras Empresariales, Embajadas Acreditadas y Organismos Multilaterales",
    detalle: "Articulación directa con cámaras binacionales, cámaras de exportadores, embajadas acreditadas, universidades y sectores productivos para misiones comerciales, internacionalización de PyMEs y programas de desarrollo sustentable."
  }
];

// 4. Casos de Éxito en Consultoría (Enfoque 100% Genérico y Confidencial)
const casosConsultoria = [
  {
    id: 1,
    numero: "01",
    titulo: "Estructuración de Alianzas Internacionales y Joint Ventures",
    categoria: "alianzas",
    alcance: "América Latina / Europa y Asia",
    sector: "Corporaciones Internacionales",
    resumen: "Evaluación de viabilidad y diseño de esquemas de asociación estratégica entre inversionistas extranjeros y grupos empresariales locales.",
    solucion: "Análisis financiero, compatibilidad de culturas directivas y estructuración de acuerdos de cooperación empresarial con soporte jurídico especializado.",
    resultado: "Consolidación de consorcios operativos y alianzas de coinversión con mitigación de riesgos regulatorios y comerciales."
  },
  {
    id: 2,
    numero: "02",
    titulo: "Apertura de Mercados en Centroamérica y el Caribe",
    categoria: "mercados",
    alcance: "Centroamérica y Caribe",
    sector: "Telecomunicaciones, Manufactura y Servicios",
    resumen: "Acompañamiento estratégico a empresas en expansión para el ingreso a nuevos mercados regionales y la identificación de socios locales.",
    solucion: "Estudios de oportunidades de mercado, diseño de agendas ejecutivas, tours de negocios y coordinación de ruedas de negociación bilateral.",
    resultado: "Establecimiento de representaciones comerciales, acuerdos de distribución regional y ampliación sostenida de cartera de exportación."
  },
  {
    id: 3,
    numero: "03",
    titulo: "Transacción Confidencial y Expansión en el Sector Farmacéutico",
    categoria: "alianzas",
    alcance: "Venezuela / Mercados Globales",
    sector: "Sector Farmacéutico y Salud",
    resumen: "Asesoría estratégica integral en valoración organizacional y prospección confidencial de compradores o socios estratégicos internacionales.",
    solucion: "Estructuración de información ejecutiva confidencial, evaluación de activos productivos y conducción de mesas de negociación.",
    resultado: "Cierre exitoso de operación estratégica maximizando el valor patrimonial y la continuidad operativa para los accionistas."
  },
  {
    id: 4,
    numero: "04",
    titulo: "Vinculación con Cámaras Binacionales y Embajadas Acreditadas",
    categoria: "diplomacia",
    alcance: "Caracas / Países Concurrentes",
    sector: "Diplomacia Comercial y Multisectorial",
    resumen: "Asesoría técnica y coordinación de encuentros empresariales multisectoriales en cooperación con embajadas acreditadas y cámaras binacionales.",
    solucion: "Planificación de agendas institucionales, convocatoria sectorial de empresas y estructuración de rondas de negocios B2B.",
    resultado: "Generación de decenas de acuerdos preliminares de intercambio comercial, suministro técnico y cooperación bilateral."
  },
  {
    id: 5,
    numero: "05",
    titulo: "Formación para la Exportación de PyMEs Productivas",
    categoria: "mercados",
    alcance: "Centroamérica y Sudamérica",
    sector: "Pequeña y Mediana Empresa (PyME)",
    resumen: "Programa de fortalecimiento de capacidades exportadoras para grupos de pequeñas y medianas empresas con apoyo de cooperación europea.",
    solucion: "Diagnóstico de aptitud exportadora, adecuación organizacional y capacitación gerencial en estándares internacionales.",
    resultado: "Preparación integral de unidades productivas para competir en mercados regionales mediante consorcios y alianzas de exportación."
  },
  {
    id: 6,
    numero: "06",
    titulo: "Gobierno Corporativo y Plan de Sucesión en Empresa Familiar",
    categoria: "familia",
    alcance: "Nacional e Internacional",
    sector: "Empresas Familiares Multisectoriales",
    resumen: "Intervención gerencial en grupos empresariales familiares para ordenar roles directivos y asegurar el relevo generacional sin conflictos.",
    solucion: "Elaboración del esquema familygrama (pasado, presente y futuro), redacción del Protocolo Familiar y diseño del plan de sucesión con SOP.",
    resultado: "Transición directiva ordenada, profesionalización de la junta directiva y estrategia de perennidad patrimonial a largo plazo."
  }
];

// Estado global de la aplicación
let videoActual = 0;

// Inicialización del DOM
document.addEventListener("DOMContentLoaded", () => {
  iniciarBarraProgresoYNavbar();
  iniciarScrollReveal();
  iniciarMenuMovil();
  iniciarCarruselVideos();
  iniciarContadores();
  iniciarSliderValores();
  renderizarTimeline();
  iniciarFiltrosAlianzas();
  iniciarTabsDiferenciadores();
  iniciarFiltrosCasos();
  iniciarFormularioPresupuesto();
  iniciarBoletin();
});

// Barra de progreso de lectura (0%-100%) y Navbar adaptativa (> 40px)
function iniciarBarraProgresoYNavbar() {
  const progressBar = document.getElementById("scroll-progress");
  const header = document.getElementById("main-header");
  const headerInner = document.getElementById("header-inner");

  function actualizarScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const porcentaje = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    if (progressBar) {
      progressBar.style.width = `${porcentaje}%`;
    }

    if (header) {
      if (scrollTop > 40) {
        header.classList.add("navbar-scrolled");
        if (headerInner) {
          headerInner.classList.remove("h-16", "sm:h-20");
          headerInner.classList.add("h-14", "sm:h-16");
        }
      } else {
        header.classList.remove("navbar-scrolled");
        if (headerInner) {
          headerInner.classList.remove("h-14", "sm:h-16");
          headerInner.classList.add("h-16", "sm:h-20");
        }
      }
    }
  }

  window.addEventListener("scroll", actualizarScroll, { passive: true });
  actualizarScroll();
}

// Sistema Scroll-Reveal con IntersectionObserver y efecto cascada (.reveal-stagger)
function iniciarScrollReveal() {
  const staggerContainers = document.querySelectorAll(".reveal-stagger");
  staggerContainers.forEach((container) => {
    const items = container.querySelectorAll(".reveal-up, .reveal-scale");
    items.forEach((el, idx) => {
      const delayMs = Math.min(idx * 70, 350);
      el.style.transitionDelay = `${delayMs}ms`;
    });
  });

  const targets = document.querySelectorAll(".reveal-up, .reveal-scale");
  if (!targets.length) return;

  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

// Menú Móvil con accesibilidad y cierre al click exterior
function iniciarMenuMovil() {
  const btn = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");
  if (!btn || !menu) return;

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isHidden = menu.classList.contains("hidden");
    menu.classList.toggle("hidden");
    btn.setAttribute("aria-expanded", isHidden ? "true" : "false");
  });

  document.addEventListener("click", (e) => {
    if (!menu.classList.contains("hidden") && !menu.contains(e.target) && !btn.contains(e.target)) {
      menu.classList.add("hidden");
      btn.setAttribute("aria-expanded", "false");
    }
  });
}

// Carrusel interactivo de Entrevistas TV en YouTube (11 videos con títulos dinámicos vía noembed)
function iniciarCarruselVideos() {
  const iframe = document.getElementById("hero-video-frame");
  if (!iframe) return;

  const tituloEl = document.getElementById("video-titulo");
  const programaEl = document.getElementById("video-programa");
  const descEl = document.getElementById("video-desc");
  const indicadoresEl = document.getElementById("video-indicadores");
  const contadorEl = document.getElementById("video-contador");
  const linkYoutube = document.getElementById("video-link-youtube");

  // Precargar títulos reales desde noembed.com
  entrevistasOVG.forEach((item, idx) => {
    fetch(`https://noembed.com/embed?url=https://www.youtube.com/watch?v=${item.id}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.title) {
          item.titulo = data.title;
          if (data.author_name && idx !== 0) {
            item.canal = data.author_name;
          }
          if (videoActual === idx) {
            if (tituloEl) tituloEl.textContent = item.titulo;
            if (programaEl) programaEl.textContent = `${item.programa} • ${item.canal}`;
          }
        }
      })
      .catch(() => {
        // Mantiene el título fallback elegante si noembed no responde
      });
  });

  function actualizarSlide(index) {
    videoActual = (index + entrevistasOVG.length) % entrevistasOVG.length;
    const item = entrevistasOVG[videoActual];

    iframe.classList.remove("carousel-fade");
    void iframe.offsetWidth; // Trigger reflow para reiniciar animación
    iframe.classList.add("carousel-fade");

    iframe.src = `https://www.youtube.com/embed/${item.id}?rel=0&enablejsapi=1`;
    if (tituloEl) tituloEl.textContent = item.titulo;
    if (programaEl) programaEl.textContent = `${item.programa} • ${item.canal}`;
    if (descEl) descEl.textContent = item.descripcion;
    if (contadorEl) contadorEl.textContent = `${videoActual + 1} / ${entrevistasOVG.length}`;
    if (linkYoutube) linkYoutube.href = `https://www.youtube.com/watch?v=${item.id}`;

    if (indicadoresEl) {
      indicadoresEl.innerHTML = entrevistasOVG
        .map((_, idx) => `
          <button onclick="cambiarVideo(${idx})" aria-label="Ver video ${idx + 1}" title="Video ${idx + 1} de ${entrevistasOVG.length}"
            class="h-2 rounded-full transition-all duration-300 ${
              idx === videoActual
                ? 'w-6 bg-red-600 shadow-sm'
                : 'w-2 bg-gray-600 hover:bg-gray-400'
            }">
          </button>
        `).join("");
    }
  }

  window.cambiarVideo = (idx) => actualizarSlide(idx);
  window.siguienteVideo = () => actualizarSlide(videoActual + 1);
  window.anteriorVideo = () => actualizarSlide(videoActual - 1);

  actualizarSlide(0);
}

// Animación de estadísticas (Contador incremental en viewport)
function iniciarContadores() {
  const contadores = document.querySelectorAll("[data-target]");
  if (!contadores.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute("data-target"), 10);
        const suffix = el.getAttribute("data-suffix") || "";
        let current = 0;
        const duration = 1600;
        const stepTime = 30;
        const totalSteps = duration / stepTime;
        const increment = Math.max(1, Math.ceil(target / totalSteps));

        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            el.textContent = `${target}${suffix}`;
            clearInterval(timer);
          } else {
            el.textContent = `${current}${suffix}`;
          }
        }, stepTime);

        observer.unobserve(el);
      }
    });
  }, { threshold: 0.25 });

  contadores.forEach((c) => observer.observe(c));
}

// Slider Horizontal de los 10 Valores Corporativos (organizacion.html)
function iniciarSliderValores() {
  const slider = document.getElementById("valores-slider");
  const prevBtn = document.getElementById("valores-prev");
  const nextBtn = document.getElementById("valores-next");
  if (!slider || !prevBtn || !nextBtn) return;

  const paso = 300;
  prevBtn.addEventListener("click", () => {
    slider.scrollBy({ left: -paso, behavior: "smooth" });
  });
  nextBtn.addEventListener("click", () => {
    slider.scrollBy({ left: paso, behavior: "smooth" });
  });

  // Retroalimentación visual inmediata al tocar o seleccionar una tarjeta
  const cards = slider.querySelectorAll(":scope > div");
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      cards.forEach((c) => c.classList.remove("ring-2", "ring-red-500", "border-red-500", "bg-gray-800"));
      card.classList.add("ring-2", "ring-red-500", "border-red-500", "bg-gray-800");
      card.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    });
  });
}

// Renderizado de Línea de Tiempo Responsiva:
// - Móvil (< 768px): Vertical a la izquierda (col-span-5) + Explicación sticky a la derecha (col-span-7)
// - Escritorio (md+): Horizontal superior + Panel de detalle inferior
function renderizarTimeline() {
  const container = document.getElementById("timeline-container");
  if (!container) return;

  const titulosCortos = [
    "Investigación Reino Unido",
    "Catálogo y Sistema SICOA",
    "Registro METODOGER",
    "Doctorado y Multilaterales",
    "Exportación, Japón e India",
    "Corea, BuyUSA, CEDIE y SBA",
    "Grupo OVG Solutions"
  ];

  container.innerHTML = `
    <!-- VISTA MÓVIL (< 768px): Cuadrícula 2 Columnas (Línea Vertical + Panel al Lado) -->
    <div class="grid grid-cols-12 gap-3 items-start md:hidden w-full max-w-full">
      <!-- Columna Izquierda: Línea de Tiempo Vertical -->
      <div class="col-span-5 relative pl-2 min-w-0">
        <!-- Línea Conectora Vertical Continua -->
        <div class="absolute top-3 bottom-3 left-5 w-1 rounded-full bg-gradient-to-b from-red-700 via-gray-300 to-green-700"></div>

        <div class="relative z-10 space-y-3">
          ${hitosTrayectoria.map((hito, index) => `
            <button type="button"
              class="timeline-node-mobile w-full flex items-start gap-2.5 text-left focus:outline-none py-1.5"
              data-index="${index}"
              aria-pressed="${index === 0 ? 'true' : 'false'}">
              <span class="timeline-dot-m shrink-0 mt-0.5 w-6 h-6 rounded-full flex items-center justify-center border-2 transition-all duration-200 shadow-sm ${
                index === 0
                  ? 'bg-red-700 border-red-200 ring-2 ring-red-100'
                  : 'bg-white border-gray-300'
              }">
                <span class="timeline-dot-inner-m w-2 h-2 rounded-full ${
                  index === 0 ? 'bg-white' : 'bg-gray-400'
                }"></span>
              </span>
              <span class="min-w-0">
                <span class="timeline-period-m block text-[11px] font-extrabold uppercase leading-tight ${
                  index === 0 ? 'text-red-700' : 'text-gray-600'
                }">
                  ${hito.periodo}
                </span>
                <span class="block text-[11px] font-semibold text-gray-800 leading-snug break-words mt-0.5">
                  ${titulosCortos[index] || hito.titulo}
                </span>
              </span>
            </button>
          `).join("")}
        </div>
      </div>

      <!-- Columna Derecha: Panel de Explicación Sticky -->
      <div class="col-span-7 sticky top-24 min-w-0">
        <div id="timeline-detail-mobile" class="p-4 rounded-2xl bg-gray-900 text-white border border-gray-800 shadow-xl fade-in break-words">
          <!-- Renderizado dinámico -->
        </div>
      </div>
    </div>

    <!-- VISTA ESCRITORIO (md+): Barra Horizontal Superior + Panel de Detalle Inferior -->
    <div class="hidden md:block">
      <div class="relative overflow-x-auto pb-4 slider-scroll-light">
        <div class="relative min-w-[760px] px-4 pt-3 pb-2">
          <!-- Línea Conectora Horizontal Bicromática -->
          <div class="absolute top-7 left-10 right-10 h-1 rounded-full bg-gradient-to-r from-red-700 via-gray-300 to-green-700"></div>

          <div class="relative z-10 grid grid-cols-7 gap-2">
            ${hitosTrayectoria.map((hito, index) => `
              <button type="button"
                class="timeline-node group flex flex-col items-center text-center focus:outline-none cursor-pointer px-1"
                data-index="${index}"
                aria-pressed="${index === 0 ? 'true' : 'false'}">
                <span class="timeline-dot w-8 h-8 rounded-full flex items-center justify-center border-4 transition-all duration-200 shadow-sm ${
                  index === 0
                    ? 'bg-red-700 border-red-200 scale-110 ring-4 ring-red-100'
                    : 'bg-white border-gray-300 group-hover:border-red-600'
                }">
                  <span class="timeline-dot-inner w-2 h-2 rounded-full ${
                    index === 0 ? 'bg-white' : 'bg-gray-400 group-hover:bg-red-700'
                  }"></span>
                </span>
                <span class="timeline-period mt-2.5 text-[11px] font-extrabold tracking-wide uppercase transition-colors ${
                  index === 0 ? 'text-red-700' : 'text-gray-600 group-hover:text-red-700'
                }">
                  ${hito.periodo}
                </span>
                <span class="mt-0.5 text-[11px] font-semibold text-gray-800 leading-tight line-clamp-2">
                  ${titulosCortos[index] || hito.titulo}
                </span>
              </button>
            `).join("")}
          </div>
        </div>
      </div>

      <!-- Panel de Detalle Inferior Desktop -->
      <div id="timeline-detail" class="mt-6 p-6 sm:p-8 rounded-2xl bg-gray-900 text-white border border-gray-800 shadow-xl fade-in">
        <!-- Renderizado dinámico -->
      </div>
    </div>
  `;

  const detailDesktop = document.getElementById("timeline-detail");
  const detailMobile = document.getElementById("timeline-detail-mobile");
  const desktopNodes = container.querySelectorAll(".timeline-node");
  const mobileNodes = container.querySelectorAll(".timeline-node-mobile");

  function seleccionarHito(idx) {
    const hito = hitosTrayectoria[idx];
    if (!hito) return;

    // Actualizar nodos desktop
    desktopNodes.forEach((node, i) => {
      const activo = i === idx;
      const dot = node.querySelector(".timeline-dot");
      const dotInner = node.querySelector(".timeline-dot-inner");
      const period = node.querySelector(".timeline-period");
      node.setAttribute("aria-pressed", activo ? "true" : "false");

      if (dot) {
        dot.className = `timeline-dot w-8 h-8 rounded-full flex items-center justify-center border-4 transition-all duration-200 shadow-sm ${
          activo
            ? (i % 2 === 0 ? 'bg-red-700 border-red-200 scale-110 ring-4 ring-red-100' : 'bg-green-700 border-green-200 scale-110 ring-4 ring-green-100')
            : 'bg-white border-gray-300 group-hover:border-red-600'
        }`;
      }
      if (dotInner) {
        dotInner.className = `timeline-dot-inner w-2 h-2 rounded-full ${
          activo ? 'bg-white' : 'bg-gray-400 group-hover:bg-red-700'
        }`;
      }
      if (period) {
        period.className = `timeline-period mt-2.5 text-[11px] font-extrabold tracking-wide uppercase transition-colors ${
          activo ? (i % 2 === 0 ? 'text-red-700' : 'text-green-700') : 'text-gray-600 group-hover:text-red-700'
        }`;
      }
    });

    // Actualizar nodos móvil
    mobileNodes.forEach((node, i) => {
      const activo = i === idx;
      const dot = node.querySelector(".timeline-dot-m");
      const dotInner = node.querySelector(".timeline-dot-inner-m");
      const period = node.querySelector(".timeline-period-m");
      node.setAttribute("aria-pressed", activo ? "true" : "false");

      if (dot) {
        dot.className = `timeline-dot-m shrink-0 mt-0.5 w-6 h-6 rounded-full flex items-center justify-center border-2 transition-all duration-200 shadow-sm ${
          activo
            ? (i % 2 === 0 ? 'bg-red-700 border-red-200 ring-2 ring-red-100' : 'bg-green-700 border-green-200 ring-2 ring-green-100')
            : 'bg-white border-gray-300'
        }`;
      }
      if (dotInner) {
        dotInner.className = `timeline-dot-inner-m w-2 h-2 rounded-full ${
          activo ? 'bg-white' : 'bg-gray-400'
        }`;
      }
      if (period) {
        period.className = `timeline-period-m block text-[11px] font-extrabold uppercase leading-tight ${
          activo ? (i % 2 === 0 ? 'text-red-700' : 'text-green-700') : 'text-gray-600'
        }`;
      }
    });

    // Actualizar panel desktop
    if (detailDesktop) {
      detailDesktop.classList.remove("fade-in");
      void detailDesktop.offsetWidth;
      detailDesktop.classList.add("fade-in");
      detailDesktop.innerHTML = `
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-800">
          <div>
            <span class="inline-block px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider ${
              idx % 2 === 0 ? 'bg-red-700/30 text-red-300 border border-red-600/40' : 'bg-green-700/30 text-green-300 border border-green-600/40'
            }">
              ${hito.periodo}
            </span>
            <h4 class="text-lg sm:text-xl font-black text-white mt-2">${hito.titulo}</h4>
          </div>
          <span class="text-xs font-semibold text-green-400 shrink-0">${hito.instituciones}</span>
        </div>
        <p class="text-xs sm:text-sm text-gray-300 leading-relaxed mt-4">${hito.detalle}</p>
      `;
    }

    // Actualizar panel móvil
    if (detailMobile) {
      detailMobile.classList.remove("fade-in");
      void detailMobile.offsetWidth;
      detailMobile.classList.add("fade-in");
      detailMobile.innerHTML = `
        <span class="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
          idx % 2 === 0 ? 'bg-red-700/30 text-red-300 border border-red-600/40' : 'bg-green-700/30 text-green-300 border border-green-600/40'
        }">
          ${hito.periodo}
        </span>
        <h4 class="text-sm font-black text-white mt-2 leading-snug break-words">${hito.titulo}</h4>
        <p class="text-[11px] font-semibold text-green-400 mt-1 break-words">${hito.instituciones}</p>
        <p class="text-xs text-gray-300 leading-relaxed mt-2.5 break-words">${hito.detalle}</p>
      `;
    }
  }

  desktopNodes.forEach((node) => {
    const idx = parseInt(node.getAttribute("data-index"), 10);
    node.addEventListener("click", () => {
      seleccionarHito(idx);
      node.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    });
    node.addEventListener("mouseenter", () => seleccionarHito(idx));
    node.addEventListener("focus", () => seleccionarHito(idx));
  });

  mobileNodes.forEach((node) => {
    const idx = parseInt(node.getAttribute("data-index"), 10);
    node.addEventListener("click", () => seleccionarHito(idx));
  });

  seleccionarHito(0);
}

// Pestañas Interactivas para los 14 Diferenciadores (servicios-contacto.html)
function iniciarTabsDiferenciadores() {
  const tabs = document.querySelectorAll(".dif-tab");
  const panels = document.querySelectorAll(".dif-panel");
  if (!tabs.length || !panels.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-dif");

      tabs.forEach((t) => {
        t.classList.remove("bg-red-700", "text-white", "shadow-md", "border-red-600");
        t.classList.add("bg-gray-800", "text-gray-300", "border-gray-700", "hover:bg-gray-700");
        t.setAttribute("aria-selected", "false");
      });

      tab.classList.remove("bg-gray-800", "text-gray-300", "border-gray-700", "hover:bg-gray-700");
      tab.classList.add("bg-red-700", "text-white", "shadow-md", "border-red-600");
      tab.setAttribute("aria-selected", "true");

      panels.forEach((panel) => {
        if (panel.getAttribute("data-dif-panel") === target) {
          panel.classList.remove("hidden");
          panel.classList.remove("fade-in");
          void panel.offsetWidth;
          panel.classList.add("fade-in");
        } else {
          panel.classList.add("hidden");
        }
      });
    });
  });
}

// Filtros y Renderizado de Conexiones de Conocimientos y Cooperación (organizacion.html)
function iniciarFiltrosAlianzas() {
  const container = document.getElementById("alianzas-container");
  const tabs = document.querySelectorAll(".alianza-tab");
  if (!container) return;

  function renderAlianzas(regionSeleccionada) {
    const filtradas = regionSeleccionada === "todas"
      ? conexionesCooperacion
      : conexionesCooperacion.filter(a => a.region === regionSeleccionada);

    container.innerHTML = filtradas.map(a => `
      <div class="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm card-hover card-hover-green flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between gap-2 mb-3">
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide uppercase ${
              a.region === 'europa' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
              a.region === 'norteamerica' ? 'bg-red-50 text-red-700 border border-red-200' :
              a.region === 'asia-oceania' ? 'bg-amber-50 text-amber-800 border border-amber-200' :
              'bg-green-50 text-green-800 border border-green-200'
            }">
              ${a.paises}
            </span>
          </div>
          <h4 class="text-base font-bold text-gray-900 leading-snug">${a.titulo}</h4>
          <p class="text-xs font-semibold text-green-700 mt-1">${a.tipo}</p>
          <p class="text-xs text-gray-600 mt-2.5 leading-relaxed">${a.detalle}</p>
        </div>
        <div class="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-400 font-medium">
          <span>Grupo OVG Solutions</span>
          <span class="text-green-700 font-semibold">Intercambio Activo</span>
        </div>
      </div>
    `).join("");
  }

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => {
        t.classList.remove("bg-red-700", "text-white", "shadow-sm");
        t.classList.add("bg-white", "text-gray-700", "hover:bg-gray-100");
      });
      tab.classList.remove("bg-white", "text-gray-700", "hover:bg-gray-100");
      tab.classList.add("bg-red-700", "text-white", "shadow-sm");

      const region = tab.getAttribute("data-region") || "todas";
      renderAlianzas(region);
    });
  });

  renderAlianzas("todas");
}

// Filtros y Renderizado de Casos de Éxito Genéricos y Confidenciales (servicios-contacto.html)
function iniciarFiltrosCasos() {
  const container = document.getElementById("casos-container");
  const tabs = document.querySelectorAll(".caso-tab");
  if (!container) return;

  function renderCasos(categoriaSeleccionada) {
    const filtrados = categoriaSeleccionada === "todos"
      ? casosConsultoria
      : casosConsultoria.filter(c => c.categoria === categoriaSeleccionada);

    container.innerHTML = filtrados.map(c => `
      <div class="bg-white p-7 rounded-2xl border border-gray-200 shadow-sm card-hover card-hover-red flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between gap-2 mb-3">
            <span class="w-8 h-8 rounded-lg bg-red-50 text-red-700 font-extrabold text-xs flex items-center justify-center border border-red-100">
              #${c.numero}
            </span>
            <div class="flex flex-wrap items-center justify-end gap-1.5">
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-gray-100 text-gray-700">
                ${c.alcance}
              </span>
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-green-50 text-green-800 border border-green-200">
                ${c.sector}
              </span>
            </div>
          </div>

          <h3 class="text-base sm:text-lg font-bold text-gray-900 mt-2 leading-snug">${c.titulo}</h3>

          <div class="mt-4 space-y-2.5 text-xs text-gray-600">
            <p><strong class="text-gray-900">Situación / Desafío:</strong> ${c.resumen}</p>
            <p><strong class="text-red-700">Intervención OVG:</strong> ${c.solucion}</p>
          </div>
        </div>

        <div class="mt-5 pt-4 border-t border-gray-100 bg-gray-50/70 -mx-7 -mb-7 p-4 sm:px-7 rounded-b-2xl">
          <p class="text-xs text-gray-800">
            <strong class="text-green-800">Impacto / Resultado:</strong> ${c.resultado}
          </p>
        </div>
      </div>
    `).join("");
  }

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => {
        t.classList.remove("bg-red-700", "text-white", "shadow-sm");
        t.classList.add("bg-white", "text-gray-700", "hover:bg-gray-100");
      });
      tab.classList.remove("bg-white", "text-gray-700", "hover:bg-gray-100");
      tab.classList.add("bg-red-700", "text-white", "shadow-sm");

      const cat = tab.getAttribute("data-categoria") || "todos";
      renderCasos(cat);
    });
  });

  renderCasos("todos");
}

// Envío estructurado de solicitud de presupuesto a WhatsApp oficial (+58 412 280 06 50)
function iniciarFormularioPresupuesto() {
  const form = document.getElementById("presupuesto-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("nombre")?.value.trim() || "";
    const empresa = document.getElementById("empresa")?.value.trim() || "Particular / No especificada";
    const telefono = document.getElementById("telefono")?.value.trim() || "No especificado";
    const email = document.getElementById("email")?.value.trim() || "";
    const pais = document.getElementById("pais")?.value.trim() || "Caracas, Venezuela";
    const area = document.getElementById("area-servicio")?.value || "Consultoría General";
    const mensaje = document.getElementById("mensaje")?.value.trim() || "";

    if (!nombre || !email || !mensaje) {
      mostrarToast("Por favor complete los campos requeridos (*).", "error");
      return;
    }

    const textoWhatsApp = encodeURIComponent(
      `💼 *SOLICITUD DE PRESUPUESTO — OVG SOLUTIONS*\n` +
      `-------------------------------------------\n` +
      `👤 *Solicitante:* ${nombre}\n` +
      `🏢 *Empresa:* ${empresa}\n` +
      `📞 *Teléfono:* ${telefono}\n` +
      `✉️ *Correo:* ${email}\n` +
      `📍 *Ubicación:* ${pais}\n` +
      `🎯 *Área de Servicio:* ${area}\n\n` +
      `📝 *Requerimiento:* \n${mensaje}\n` +
      `-------------------------------------------\n` +
      `_Enviado desde OVG Solutions: Estrategia de Negocios Internacionales_`
    );

    mostrarToast("¡Solicitud preparada! Redirigiendo a WhatsApp corporativo...", "exito");

    setTimeout(() => {
      window.open(`https://wa.me/584122800650?text=${textoWhatsApp}`, "_blank");
    }, 600);
  });
}

// Formulario de suscripción a boletín ejecutivo
function iniciarBoletin() {
  const forms = document.querySelectorAll(".boletin-form");
  forms.forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input[type='email']");
      if (input && input.value) {
        mostrarToast("¡Suscripción exitosa! Recibirá nuestros boletines ejecutivos.", "exito");
        input.value = "";
      }
    });
  });
}

// Notificación Flotante (Toast)
function mostrarToast(mensaje, tipo = "exito") {
  let toast = document.getElementById("toast-notification");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast-notification";
    toast.className = "fixed bottom-5 right-5 z-50 max-w-sm px-5 py-3.5 rounded-xl text-white text-sm font-semibold shadow-2xl flex items-center gap-3 transform translate-y-20 opacity-0 pointer-events-none";
    document.body.appendChild(toast);
  }

  toast.className = `fixed bottom-5 right-5 z-50 max-w-sm px-5 py-3.5 rounded-xl text-white text-sm font-semibold shadow-2xl flex items-center gap-3 transform translate-y-0 opacity-100 pointer-events-auto transition-all duration-300 ${
    tipo === "exito" ? "bg-green-700 border border-green-600" : "bg-red-700 border border-red-600"
  }`;

  toast.innerHTML = `
    <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      ${tipo === 'exito'
        ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>'
        : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>'
      }
    </svg>
    <span>${mensaje}</span>
  `;

  setTimeout(() => {
    toast.classList.remove("translate-y-0", "opacity-100");
    toast.classList.add("translate-y-20", "opacity-0");
  }, 4000);
}
