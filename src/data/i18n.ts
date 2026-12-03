/**
 * Contenido bilingue del portfolio (ES + EN).
 * Migrado desde el design system Portfolio v2.
 *
 * Estructura: content[lang] -> sections.
 * Algunos textos contienen <b>...</b> para enfatizar; renderizar con
 * dangerouslySetInnerHTML solo en strings controladas (todas aqui).
 */

export type Lang = "es" | "en";

export type ExpItem = {
  role: string;
  company: string;
  date: string;
  now: boolean;
  icon: string;
  iconBg: string;
  points: string[];
  chips: string[];
};

export type TechItem = { name: string; slug: string; hex?: string };

export type WorkItem = {
  name: string;
  desc: string;
  tags: string[];
  image?: string;
  logo?: string;
  liveUrl?: string;
  sourceUrl?: string;
};

export type CaseStep = {
  step: string;
  title: string;
  paras: string[];
  list?: string[];
};

export const LANGS: Lang[] = ["es", "en"];

export const content = {
  es: {
    nav: {
      language: "Idioma",
      label: "Navegación principal",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      homeLabel: "Ir al inicio",
      about: "Sobre mí",
      work: "Experiencia",
      projects: "Proyectos",
      cta: "Hablemos",
    },
    hero: {
      eyebrow: "HOLA, SOY",
      firstName: "Sergio",
      lastName: "Rodríguez",
      portraitAlt: "Retrato de Sergio Rodríguez",
      status: "Disponible para nuevos proyectos",
      platforms: "También en",
      line1: "Construyo producto",
      typeWords: [
        "en producción.",
        "que escala.",
        "que convierte.",
        "con precisión.",
      ],
      sub: "Soy <b>Sergio Rodríguez</b>. Frontend Developer & Project Manager. Convierto ideas en interfaces rápidas, accesibles y rentables — desde el prototipo hasta la release.",
      ctaPrimary: "Ver proyectos",
      ctaSecondary: "Descargar CV",
      meta: [
        { num: "5", plus: "+", lbl: "años de experiencia" },
        { num: "30", plus: "+", lbl: "proyectos entregados" },
        { num: "3", plus: "", lbl: "regiones (ES · EAU · LATAM)" },
        { num: "98", plus: "", lbl: "Lighthouse promedio" },
      ],
    },
    marquee: [
      "Frontend Architecture",
      "React · Next.js · TypeScript",
      "React Native · Flutter",
      "Odoo · Python",
      "Design Systems",
      "Vercel ship-fast",
      "Three.js · WebGL",
    ],
    about: {
      eyebrow: "Sobre mí",
      title: "De requisitos de cliente a código que rinde.",
      photoTag: "2026",
      paragraphs: [
        "Trabajo en la intersección entre <b>código y negocio</b>. Lidero proyectos en <b>ITConsulting Global</b> — consultora <b>Odoo Partner</b> que integra ERP, desarrolla módulos custom y entrega apps web y móviles para clientes en <b>EE.UU., España y Centroamérica</b>.",
        "En los últimos 5 años he entregado <b>implementaciones Odoo end-to-end</b>, desarrollos de módulos custom, <b>apps Flutter y React Native</b>, sitios <b>Next.js</b> integrados con ERP/CRM y portales corporativos. Mi rol cruza Frontend técnico, Project Management y entrega ágil con equipos distribuidos.",
        "Si tienes una idea que necesita pasar de prototipo a producto en producción — o un sistema legacy que pide refactor sin romper el negocio — eso es exactamente en lo que trabajo cada día.",
      ],
      meta: [
        { lbl: "Base", val: "Burgos, España" },
        { lbl: "Idiomas", val: "Español · English" },
        { lbl: "Modalidad", val: "Remoto / Híbrido" },
        { lbl: "Disponible", val: "Ahora" },
        { lbl: "Sectores", val: "Hotelería · Fintech · Retail · Consultoría enterprise" },
        { lbl: "Formación", val: "Ingeniería informática · CUJAE, La Habana · 2016 — 2022" },
      ],
    },
    exp: {
      eyebrow: "Experiencia",
      title: "Lo que he construido.",
      lede: "Cinco años entregando producto. Las cifras y el contexto detrás de cada rol — no solo el título.",
      now: "AHORA",
      items: [
        {
          role: "Frontend Developer & Project Manager",
          company: "ITConsulting Global · Odoo Partner",
          date: "2024 — Presente",
          now: true,
          icon: "/company/itc.png",
          iconBg: "#ffffff",
          points: [
            "Lidero proyectos en una consultora Odoo Partner con clientes en EE.UU., España y Centroamérica: implementaciones Odoo end-to-end, desarrollo de módulos custom, apps móviles (Flutter / React Native) y sitios integrados a ERP/CRM.",
            "Levanté el portal cliente principal sobre Next.js 16 + RSC + Tailwind v4 — TTI de 4.2s a 1.3s y Lighthouse 98.",
            "Integraciones de frontends React/React Native con Odoo vía MCP y APIs REST — resultado típico: −40% de tickets de soporte tras automatizar flujos del ERP.",
            "Roadmap trimestral y entrega ágil con equipos distribuidos entre EE.UU., España y Centroamérica.",
            "Consultoría, implementación, desarrollo, formación y soporte sobre el stack Odoo (ERP, CRM, Website, Marketing).",
          ],
          chips: ["Odoo", "Next.js", "TypeScript", "React Native", "Flutter", "ERP"],
        },
        {
          role: "Frontend & Mobile Developer",
          company: "Virtual Spot",
          date: "2026 — Presente",
          now: false,
          icon: "/company/virtualspot.jpg",
          iconBg: "#ffffff",
          points: [
            "Aztruz: app móvil Flutter (iOS/Android) de compatibilidad astrológica — carta natal, sinastría, match, chat, suscripción con Stripe, anuncios, login con Apple y Google y avisos push.",
            "Panel de administración en Vue 3 + TypeScript + PrimeVue: verificación de identidad (KYC), cobros y reembolsos con Stripe, analítica y exportaciones CSV/XLSX/JSON.",
            "Plataforma de preparación de exámenes: web de alumnos (simulacros, OTP, PWA) y panel con banco de preguntas, importación masiva y tests E2E.",
          ],
          chips: ["Flutter", "Vue 3", "TypeScript", "Stripe", "PWA"],
        },
        {
          role: "Frontend Web Developer",
          company: "Octupus",
          date: "2023 — 2024",
          now: false,
          icon: "/company/octupus.png",
          iconBg: "#14151a",
          points: [
            "Plataformas e-commerce y sistemas de gestión con Next.js (frontend) + Odoo (backend), foco UX/UI y rendimiento.",
            "Configuración de módulos custom en Odoo, automatización de procesos y comunicación vía APIs REST.",
            "Catálogos, carritos, pasarelas seguras y SEO técnico para mejorar conversión.",
          ],
          chips: ["Next.js", "Odoo", "REST APIs", "SEO"],
        },
        {
          role: "Desarrollador de software",
          company: "MOME",
          date: "2021 — 2023",
          now: false,
          icon: "/company/mome.png",
          iconBg: "#ff0f5e",
          points: [
            "Sistema de comunicación para plataforma de venta publicitaria — interacción y eficiencia en gestión de anuncios.",
            "Funcionalidades clave con Next.js, React, TypeScript y Styled Components.",
            "Backend e integraciones REST con Node.js para servicios externos.",
          ],
          chips: ["React", "Next.js", "TypeScript", "Node.js"],
        },
        {
          role: "React Native Developer",
          company: "Soaint",
          date: "2022 — 2023",
          now: false,
          icon: "/company/soaint.png",
          iconBg: "#ffffff",
          points: [
            "Refactorización integral de la app móvil: navegación, accesibilidad y rediseño de componentes clave.",
            "Nuevas funcionalidades que aumentaron la utilidad y retención de la app.",
          ],
          chips: ["React Native", "React", "Refactor", "A11y"],
        },
        {
          role: "Frontend Developer",
          company: "Countigo SRL",
          date: "2021 — 2022",
          now: false,
          icon: "/company/countigo.png",
          iconBg: "#ffffff",
          points: [
            "Frontend Developer en una pyme cubana de software — foco en React para web y dos incursiones puntuales en mobile (React Native y Flutter) para cubrir requerimientos cross-platform.",
            "Web con React como foco principal: SPAs y portales corporativos, integraciones con APIs REST, gestión de estado y componentes reutilizables.",
            "Un proyecto de React Native — app móvil cross-platform (iOS/Android) con navegación, estado compartido y consumo de APIs.",
            "Un proyecto de Flutter — app móvil con Dart, widgets custom y arquitectura limpia.",
          ],
          chips: ["React", "TypeScript", "React Native", "Flutter", "REST APIs"],
        },
      ] as ExpItem[],
    },
    services: {
      eyebrow: "Servicios",
      title: "Lo que hago",
      cta: "Saber más",
      items: [
        {
          title: "Desarrollo Frontend",
          text: "Interfaces con React y Next.js, portales corporativos y comercio electrónico conectados a APIs.",
        },
        {
          title: "Aplicaciones móviles",
          text: "Apps multiplataforma con React Native y Flutter: navegación, componentes e integración de servicios.",
        },
        {
          title: "Odoo e integraciones ERP",
          text: "Implementaciones Odoo, módulos a medida y conexiones entre el ERP, la web y el CRM.",
        },
        {
          title: "Gestión de proyectos",
          text: "Del requisito a la entrega: coordinación de equipos distribuidos y seguimiento ágil del producto.",
        },
      ],
    },
    skills: {
      note: "Autoevaluación orientativa, no certificación.",
      bars: [
        { name: "React / Next.js", value: 92 },
        { name: "TypeScript", value: 88 },
        { name: "Odoo / Python", value: 85 },
        { name: "React Native / Flutter", value: 80 },
        { name: "Project Management", value: 90 },
      ],
    },
    tech: {
      eyebrow: "Stack",
      title: "Las herramientas con las que construyo cada día.",
      lede: "Agrupado por capa, no logos sueltos. Lo que uso en producción — no lo que tuiteo.",
      cats: [
        {
          title: "Frontend",
          items: [
            { name: "React", slug: "react" },
            { name: "Next.js", slug: "nextdotjs", hex: "f0f0f5" },
            { name: "TypeScript", slug: "typescript" },
            { name: "Tailwind CSS", slug: "tailwindcss" },
            { name: "Framer Motion", slug: "framer" },
            { name: "Three.js", slug: "threedotjs", hex: "f0f0f5" },
          ],
        },
        {
          title: "Mobile",
          items: [
            { name: "React Native", slug: "react" },
            { name: "Flutter", slug: "flutter" },
          ],
        },
        {
          title: "Backend & Data",
          items: [
            { name: "Node.js", slug: "nodedotjs" },
            { name: "Python", slug: "python" },
            { name: "Odoo", slug: "odoo" },
            { name: "PostgreSQL", slug: "postgresql" },
            { name: "Supabase", slug: "supabase" },
          ],
        },
        {
          title: "Infra & Tooling",
          items: [
            { name: "Vercel", slug: "vercel", hex: "f0f0f5" },
            { name: "Docker", slug: "docker" },
            { name: "Git", slug: "git" },
            { name: "Figma", slug: "figma" },
            { name: "GitHub Actions", slug: "githubactions" },
          ],
        },
      ] as { title: string; items: TechItem[] }[],
    },
    works: {
      viewAll: "Ver todos",
      imageAlt: "Captura de",
      openProject: "Abrir proyecto",
      liveLabel: "Visitar proyecto",
      sourceLabel: "Ver código fuente",
      privateClient: "Cliente privado",
      eyebrow: "Trabajos seleccionados",
      title: "Proyectos seleccionados.",
      lede: "Una muestra de lo que he entregado recientemente — desde plataformas e-commerce hasta integraciones Odoo.",
      featured: {
        tag: "Caso destacado",
        title: "Sophia Cosmetic — el e-commerce que duplicó la conversión.",
        lede: "Repensar el flujo de checkout, modernizar el stack, reescribir el catálogo. Resultado: tienda más rápida, x2 conversión, equipo de marketing autónomo.",
        results: [
          { num: "+118", unit: "%", lbl: "conversión checkout" },
          { num: "1.2", unit: "s", lbl: "LCP P75" },
          { num: "98", unit: "/100", lbl: "Lighthouse" },
          { num: "−62", unit: "%", lbl: "tickets soporte" },
        ],
        stack: ["Next.js 16", "Sanity CMS", "Stripe", "Vercel", "Tailwind v4"],
        ctaCase: "Ver caso completo",
        ctaLive: "Demo en vivo",
        liveUrl: "https://sophia-cosmetic.vercel.app",
        sourceUrl: "https://github.com/sergioperez8042/sophia_ecommerce",
      },
      others: [
        {
          name: "Aztruz",
          desc: "App de compatibilidad astrológica: app móvil iOS/Android con carta natal, sinastría, match y chat. Suscripción con Stripe, anuncios, login con Apple y Google y avisos push. Incluye panel de administración (verificación de identidad, cobros, analítica, exportaciones).",
          tags: ["Flutter", "Vue 3", "TypeScript", "PrimeVue", "Stripe"],
          logo: "/projects/aztruz.svg",
        },
        {
          name: "Plataforma de preparación de exámenes",
          desc: "Web de alumnos con simulacros, resultados y acceso por código (OTP), instalable como app (PWA). Panel de administración con banco de preguntas, importación masiva, configuración de exámenes, editor de texto enriquecido y auditoría.",
          tags: ["Vue 3", "TypeScript", "Pinia", "PWA", "reCAPTCHA"],
          logo: "/projects/exam-platform.svg",
        },
        {
          name: "Global Distribuidora & Comercializadora",
          desc: "Sitio corporativo bilingüe (ES/EN) para importadora de café premium y alimentos. App Router con i18n por ruta, animaciones cuidadas y galería de productos.",
          tags: ["Next.js 16", "Tailwind v4", "i18n", "Vercel"],
          image: "/projects/gdc2026.jpg",
          liveUrl: "https://gdc2026-two.vercel.app",
          sourceUrl: "https://github.com/sergioperez8042/gdc2026",
        },
        {
          name: "Mi Viaje",
          desc: "Plataforma de planificación de viajes. Itinerarios, recomendaciones por destino y experiencia móvil-first.",
          tags: ["Next.js", "TypeScript", "Vercel"],
          image: "/projects/mi-viaje.png",
          liveUrl: "https://mi-viaje-web.vercel.app",
          sourceUrl: "https://github.com/sergioperez8042/mi_viaje_web",
        },
        {
          name: "Drizoro",
          desc: "Sitio corporativo construido con Next.js + Tailwind. Server Components, animaciones sutiles y rendimiento medido en Core Web Vitals.",
          tags: ["Next.js", "Tailwind", "Vercel"],
          image: "/projects/drizoro.png",
          liveUrl: "https://drizoro.vercel.app",
        },
        {
          name: "Colibrí Spa",
          desc: "Sitio TypeScript para un spa: reservas, galería y experiencia móvil cuidada con edge optimizations.",
          tags: ["Next.js", "TypeScript", "Vercel"],
          image: "/projects/colibri.png",
          liveUrl: "https://colibri-spa.vercel.app",
        },
      ] as WorkItem[],
    },
    caseStudy: {
      eyebrow: "Caso de estudio · 01",
      title:
        "Sophia Cosmetic: de un legacy lento a un e-commerce que convierte.",
      lede: "Una tienda de cosmética en crecimiento atrapada en Magento legacy con LCP de 6s y un checkout que rompía en móvil. Diez semanas para reconstruirlo desde cero.",
      // TODO: confirmar metricas reales con el cliente antes de publicar
      results: [
        { num: "+118%", lbl: "conversión checkout" },
        { num: "1.2s", lbl: "LCP P75 (era 6s)" },
        { num: "98", lbl: "Lighthouse perf." },
        { num: "−62%", lbl: "tickets soporte" },
      ],
      steps: [
        {
          step: "01",
          title: "Problema",
          paras: [
            "El equipo de Sophia perdía ~30% de carritos móviles. La tienda corría en Magento 2 con plugins encadenados; cada deploy era trabajo de fin de semana y cualquier cambio en checkout suponía 2 días de QA.",
            "Marketing no podía editar contenido sin tickets de dev. El catálogo crecía 40% por mes y el CMS no podía con ello.",
          ],
        },
        {
          step: "02",
          title: "Diagnóstico",
          paras: ["Tres cuellos de botella críticos:"],
          list: [
            "Bundle de 1.4 MB sin code-splitting; LCP P75 de 6 segundos.",
            "Checkout de 5 pasos con un drop-off del 38% en envío.",
            "Sin CMS visual: cada banner pasaba por dev. Ciclo de campaña: 2 semanas.",
          ],
        },
        {
          step: "03",
          title: "Decisión arquitectónica",
          paras: [
            "Reconstrucción completa en Next.js 16 (App Router + RSC), Sanity como CMS headless y Stripe como capa de pagos. Migración por fases: catálogo → producto → checkout → cuenta — cero downtime.",
            "Tipos generados desde Sanity vía typegen. Cero errores en runtime durante la migración.",
          ],
        },
        {
          step: "04",
          title: "Implementación",
          paras: [
            "Server Components para catálogo (caché ISR de 60s) y Client Components solo donde había interacción real (filtros, carrito, checkout). Imágenes con next/image + Vercel Image Optimization.",
            "Checkout reducido de 5 a 2 pasos con dirección autocompletada y pago express (Apple/Google Pay). Tests de carga con k6 a 500 RPS.",
          ],
        },
        {
          step: "05",
          title: "Resultados",
          paras: [
            "10 semanas después del switch — manteniendo Magento como hot-spare durante 4 — los números se movieron solos: x2.18 conversión, LCP de 6s a 1.2s P75, tickets de soporte −62% (sobre todo porque el checkout ya no rompe en móvil).",
            "Marketing ahora publica banners y landings sin tocar código. Tiempo de campaña: de 2 semanas a 2 días.",
          ],
        },
      ] as CaseStep[],
    },
    contact: {
      eyebrow: "Contacto",
      title: "Hablemos de lo que quieres construir.",
      lede: "Cuéntame en qué estás trabajando: una idea, un legacy que pide refactor, un equipo que necesita arquitectura. Respondo en menos de 24h laborables.",
      info: [
        { icon: "clock", lbl: "Tiempo de respuesta", val: "Menos de 24h laborables" },
        { icon: "mail", lbl: "Email", val: "8042sergi@gmail.com" },
        {
          icon: "pin",
          lbl: "Ubicación",
          val: "Burgos · Remoto worldwide",
        },
        { icon: "clock", lbl: "Disponibilidad", val: "Abierto a proyectos" },
      ],
      intents: [
        "Producto nuevo",
        "Refactor / migración",
        "Equipo / fractional",
        "Solo charlar",
      ],
      form: {
        intent: "¿Qué necesitas?",
        name: "Tu nombre",
        nameP: "¿Cómo te llamas?",
        email: "Tu email",
        emailP: "¿Cuál es tu email?",
        message: "Cuéntame",
        messageP: "Contexto, plazos, presupuesto si lo tienes…",
        submit: "Enviar mensaje",
        sending: "Enviando…",
      },
      socials: { linkedin: "LinkedIn", github: "GitHub" },
    },
    footer: {
      socialTitle: "Conectemos",
      madeIn: "Hecho en Burgos",
      backToTop: "Volver arriba",
      tagline:
        "Frontend Developer & Project Manager. Construyendo desde Burgos para clientes en ES · EAU · LATAM.",
      cols: [
        {
          title: "Navegación",
          links: [
            { label: "Sobre mí", href: "#about" },
            { label: "Experiencia", href: "#work" },
            { label: "Proyectos", href: "#projects" },
            { label: "Contacto", href: "#contact" },
          ],
        },
        {
          title: "Casos",
          links: [
            { label: "Sophia Cosmetic", href: "https://sophia-cosmetic.vercel.app" },
            { label: "Drizoro", href: "https://drizoro.vercel.app" },
            { label: "Colibrí Spa", href: "https://colibri-spa.vercel.app" },
            { label: "Mi Viaje", href: "https://mi-viaje-web.vercel.app" },
          ],
        },
      ],
      copyright:
        "© 2026 Sergio Carlos Rodríguez Pérez · Todos los derechos reservados",
    },
  },
  en: {
    nav: {
      language: "Language",
      label: "Main navigation",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      homeLabel: "Go to home",
      about: "About",
      work: "Experience",
      projects: "Work",
      cta: "Let's talk",
    },
    hero: {
      eyebrow: "HELLO, I’M",
      firstName: "Sergio",
      lastName: "Rodríguez",
      portraitAlt: "Portrait of Sergio Rodríguez",
      status: "Available for new work",
      platforms: "Also on",
      line1: "I build product",
      typeWords: [
        "in production.",
        "that scales.",
        "that converts.",
        "with precision.",
      ],
      sub: "I'm <b>Sergio Rodríguez</b>. Frontend Developer & Project Manager. I turn ideas into fast, accessible, profitable interfaces — from prototype to release.",
      ctaPrimary: "See work",
      ctaSecondary: "Download CV",
      meta: [
        { num: "5", plus: "+", lbl: "years of experience" },
        { num: "30", plus: "+", lbl: "projects shipped" },
        { num: "3", plus: "", lbl: "regions (ES · UAE · LATAM)" },
        { num: "98", plus: "", lbl: "average Lighthouse" },
      ],
    },
    marquee: [
      "Frontend Architecture",
      "React · Next.js · TypeScript",
      "React Native · Flutter",
      "Odoo · Python",
      "Design Systems",
      "Vercel ship-fast",
      "Three.js · WebGL",
    ],
    about: {
      eyebrow: "About",
      title: "From client requirements to code that performs.",
      photoTag: "2026",
      paragraphs: [
        "I work at the intersection of <b>code and business</b>. I lead projects at <b>ITConsulting Global</b> — an <b>Odoo Partner</b> consultancy that integrates ERP, develops custom modules and delivers web and mobile apps for clients across <b>the U.S., Spain and Central America</b>.",
        "Over the last 5 years I've shipped <b>end-to-end Odoo implementations</b>, custom modules, <b>Flutter and React Native apps</b>, <b>Next.js</b> sites integrated with ERP/CRM and corporate portals. My role spans Frontend engineering, Project Management and agile delivery with distributed teams.",
        "If you have an idea that needs to move from prototype to production — or a legacy system asking for a refactor without breaking the business — that's exactly what I do every day.",
      ],
      meta: [
        { lbl: "Base", val: "Burgos, Spain" },
        { lbl: "Languages", val: "Spanish · English" },
        { lbl: "Setup", val: "Remote / Hybrid" },
        { lbl: "Available", val: "Now" },
        { lbl: "Sectors", val: "Hospitality · Fintech · Retail · Enterprise consulting" },
        { lbl: "Education", val: "Software Engineering · CUJAE, Havana · 2016 — 2022" },
      ],
    },
    exp: {
      eyebrow: "Experience",
      title: "What I've shipped.",
      lede: "Five years shipping product. The numbers and context behind each role — not just the title.",
      now: "NOW",
      items: [
        {
          role: "Frontend Developer & Project Manager",
          company: "ITConsulting Global · Odoo Partner",
          date: "2024 — Present",
          now: true,
          icon: "/company/itc.png",
          iconBg: "#ffffff",
          points: [
            "Lead projects at an Odoo Partner consultancy serving clients in the U.S., Spain and Central America: end-to-end Odoo implementations, custom module development, mobile apps (Flutter / React Native) and ERP/CRM-integrated websites.",
            "Built the main client portal on Next.js 16 + RSC + Tailwind v4 — TTI from 4.2s to 1.3s, Lighthouse 98.",
            "Integrations of React / React Native frontends with Odoo via MCP and REST APIs — typical result: −40% support tickets after automating ERP flows.",
            "Quarterly roadmap and agile delivery with distributed teams across the US, Spain and Central America.",
            "Consulting, implementation, development, training and support across the Odoo stack (ERP, CRM, Website, Marketing).",
          ],
          chips: ["Odoo", "Next.js", "TypeScript", "React Native", "Flutter", "ERP"],
        },
        {
          role: "Frontend & Mobile Developer",
          company: "Virtual Spot",
          date: "2026 — Present",
          now: false,
          icon: "/company/virtualspot.jpg",
          iconBg: "#ffffff",
          points: [
            "Aztruz: Flutter (iOS/Android) astrology compatibility app — natal chart, synastry, matching, chat, Stripe subscriptions, ads, Apple and Google sign-in and push notifications.",
            "Admin panel in Vue 3 + TypeScript + PrimeVue: identity verification (KYC), Stripe payments and refunds, analytics and CSV/XLSX/JSON exports.",
            "Exam preparation platform: student web app (mock exams, OTP, PWA) and admin panel with question bank, bulk import and E2E tests.",
          ],
          chips: ["Flutter", "Vue 3", "TypeScript", "Stripe", "PWA"],
        },
        {
          role: "Frontend Web Developer",
          company: "Octupus",
          date: "2023 — 2024",
          now: false,
          icon: "/company/octupus.png",
          iconBg: "#14151a",
          points: [
            "Designed and built e-commerce platforms and management systems with Next.js (frontend) and Odoo (backend).",
            "Custom Odoo modules, automation of critical processes and REST API integrations.",
            "Catalogs, carts, secure checkout and technical SEO to lift conversion.",
          ],
          chips: ["Next.js", "Odoo", "REST APIs", "SEO"],
        },
        {
          role: "Software Developer",
          company: "MOME",
          date: "2021 — 2023",
          now: false,
          icon: "/company/mome.png",
          iconBg: "#ff0f5e",
          points: [
            "Communication system for an ad-sales platform — improved interaction and ad-management efficiency.",
            "Key features built with Next.js, React, TypeScript and Styled Components.",
            "Backend and REST integrations with Node.js for external services.",
          ],
          chips: ["React", "Next.js", "TypeScript", "Node.js"],
        },
        {
          role: "React Native Developer",
          company: "Soaint",
          date: "2022 — 2023",
          now: false,
          icon: "/company/soaint.png",
          iconBg: "#ffffff",
          points: [
            "Full refactor of the mobile app: navigation, accessibility and redesign of key components.",
            "Shipped new features that increased usefulness and retention.",
          ],
          chips: ["React Native", "React", "Refactor", "A11y"],
        },
        {
          role: "Frontend Developer",
          company: "Countigo SRL",
          date: "2021 — 2022",
          now: false,
          icon: "/company/countigo.png",
          iconBg: "#ffffff",
          points: [
            "Frontend Developer at a Cuban software firm — React-focused web work plus two targeted mobile projects (React Native and Flutter) for cross-platform client needs.",
            "Web with React as the main focus: SPAs and corporate portals, REST API integrations, state management and reusable components.",
            "One React Native project — cross-platform mobile app (iOS/Android) with navigation, shared state and API consumption.",
            "One Flutter project — Dart-based mobile app with custom widgets and clean architecture.",
          ],
          chips: ["React", "TypeScript", "React Native", "Flutter", "REST APIs"],
        },
      ] as ExpItem[],
    },
    services: {
      eyebrow: "Services",
      title: "What I do",
      cta: "Learn more",
      items: [
        {
          title: "Frontend Development",
          text: "React and Next.js interfaces, corporate portals and e-commerce connected to APIs.",
        },
        {
          title: "Mobile Apps",
          text: "Cross-platform React Native and Flutter apps: navigation, components and service integrations.",
        },
        {
          title: "Odoo & ERP integrations",
          text: "Odoo implementations, custom modules and connections between ERP, web and CRM.",
        },
        {
          title: "Project Management",
          text: "From requirements to delivery: coordinating distributed teams and agile product delivery.",
        },
      ],
    },
    skills: {
      note: "Indicative self-assessment, not a certification.",
      bars: [
        { name: "React / Next.js", value: 92 },
        { name: "TypeScript", value: 88 },
        { name: "Odoo / Python", value: 85 },
        { name: "React Native / Flutter", value: 80 },
        { name: "Project Management", value: 90 },
      ],
    },
    tech: {
      eyebrow: "Stack",
      title: "Tools I build with every day.",
      lede: "Grouped by layer, not loose logos. What I use in production — not what I tweet about.",
      cats: [
        {
          title: "Frontend",
          items: [
            { name: "React", slug: "react" },
            { name: "Next.js", slug: "nextdotjs", hex: "f0f0f5" },
            { name: "TypeScript", slug: "typescript" },
            { name: "Tailwind CSS", slug: "tailwindcss" },
            { name: "Framer Motion", slug: "framer" },
            { name: "Three.js", slug: "threedotjs", hex: "f0f0f5" },
          ],
        },
        {
          title: "Mobile",
          items: [
            { name: "React Native", slug: "react" },
            { name: "Flutter", slug: "flutter" },
          ],
        },
        {
          title: "Backend & Data",
          items: [
            { name: "Node.js", slug: "nodedotjs" },
            { name: "Python", slug: "python" },
            { name: "Odoo", slug: "odoo" },
            { name: "PostgreSQL", slug: "postgresql" },
            { name: "Supabase", slug: "supabase" },
          ],
        },
        {
          title: "Infra & Tooling",
          items: [
            { name: "Vercel", slug: "vercel", hex: "f0f0f5" },
            { name: "Docker", slug: "docker" },
            { name: "Git", slug: "git" },
            { name: "Figma", slug: "figma" },
            { name: "GitHub Actions", slug: "githubactions" },
          ],
        },
      ] as { title: string; items: TechItem[] }[],
    },
    works: {
      viewAll: "View all",
      imageAlt: "Screenshot of",
      openProject: "Open project",
      liveLabel: "Visit project",
      sourceLabel: "View source code",
      privateClient: "Private client",
      eyebrow: "Selected work",
      title: "Selected projects.",
      lede: "A taste of what I've shipped recently — from e-commerce platforms to Odoo integrations.",
      featured: {
        tag: "Featured case",
        title: "Sophia Cosmetic — the e-commerce that doubled conversion.",
        lede: "Rethink the checkout flow, modernise the stack, rewrite the catalog. Outcome: a faster store, x2 conversion, an autonomous marketing team.",
        results: [
          { num: "+118", unit: "%", lbl: "checkout conversion" },
          { num: "1.2", unit: "s", lbl: "LCP P75" },
          { num: "98", unit: "/100", lbl: "Lighthouse" },
          { num: "−62", unit: "%", lbl: "support tickets" },
        ],
        stack: ["Next.js 16", "Sanity CMS", "Stripe", "Vercel", "Tailwind v4"],
        ctaCase: "Read full case",
        ctaLive: "Live demo",
        liveUrl: "https://sophia-cosmetic.vercel.app",
        sourceUrl: "https://github.com/sergioperez8042/sophia_ecommerce",
      },
      others: [
        {
          name: "Aztruz",
          desc: "Astrology compatibility app: iOS/Android mobile app with natal chart, synastry, matching and chat. Stripe subscriptions, ads, Apple and Google sign-in and push notifications. Includes an admin panel (identity verification, payments, analytics, exports).",
          tags: ["Flutter", "Vue 3", "TypeScript", "PrimeVue", "Stripe"],
          logo: "/projects/aztruz.svg",
        },
        {
          name: "Exam preparation platform",
          desc: "Student web app with mock exams, results and one-time-code (OTP) sign-in, installable as an app (PWA). Admin panel with question bank, bulk import, exam configuration, rich-text editor and audit log.",
          tags: ["Vue 3", "TypeScript", "Pinia", "PWA", "reCAPTCHA"],
          logo: "/projects/exam-platform.svg",
        },
        {
          name: "Global Distribuidora & Comercializadora",
          desc: "Bilingual (ES/EN) corporate site for a premium coffee and food importer. App Router with route-based i18n, polished animations and a product gallery.",
          tags: ["Next.js 16", "Tailwind v4", "i18n", "Vercel"],
          image: "/projects/gdc2026.jpg",
          liveUrl: "https://gdc2026-two.vercel.app",
          sourceUrl: "https://github.com/sergioperez8042/gdc2026",
        },
        {
          name: "Mi Viaje",
          desc: "Travel planning platform with itineraries, destination recommendations and a mobile-first experience.",
          tags: ["Next.js", "TypeScript", "Vercel"],
          image: "/projects/mi-viaje.png",
          liveUrl: "https://mi-viaje-web.vercel.app",
          sourceUrl: "https://github.com/sergioperez8042/mi_viaje_web",
        },
        {
          name: "Drizoro",
          desc: "Corporate site built with Next.js + Tailwind. Server Components, subtle animations and Core Web Vitals optimisation.",
          tags: ["Next.js", "Tailwind", "Vercel"],
          image: "/projects/drizoro.png",
          liveUrl: "https://drizoro.vercel.app",
        },
        {
          name: "Colibrí Spa",
          desc: "TypeScript site for a spa: bookings, gallery and a polished mobile experience with edge optimisations.",
          tags: ["Next.js", "TypeScript", "Vercel"],
          image: "/projects/colibri.png",
          liveUrl: "https://colibri-spa.vercel.app",
        },
      ] as WorkItem[],
    },
    caseStudy: {
      eyebrow: "Case study · 01",
      title:
        "Sophia Cosmetic: from slow legacy to an e-commerce that converts.",
      lede: "A growing cosmetics shop stuck on a legacy Magento with 6s LCP and a checkout that broke on mobile. Ten weeks to rebuild it from scratch.",
      // TODO: confirm real metrics with client before publishing
      results: [
        { num: "+118%", lbl: "checkout conversion" },
        { num: "1.2s", lbl: "LCP P75 (was 6s)" },
        { num: "98", lbl: "Lighthouse perf." },
        { num: "−62%", lbl: "support tickets" },
      ],
      steps: [
        {
          step: "01",
          title: "Problem",
          paras: [
            "Sophia's team was losing ~30% of mobile carts. The store ran on Magento 2 with chained plugins; every deploy was a weekend job and any checkout change meant 2 days of QA.",
            "Marketing couldn't edit content without dev tickets. The catalog grew 40% per month and the CMS couldn't keep up.",
          ],
        },
        {
          step: "02",
          title: "Diagnosis",
          paras: ["Three critical bottlenecks:"],
          list: [
            "1.4 MB bundle with no code-splitting; LCP P75 of 6 seconds.",
            "5-step checkout with a 38% drop-off at the shipping step.",
            "No visual CMS: every banner went through dev. Campaign cycle: 2 weeks.",
          ],
        },
        {
          step: "03",
          title: "Architectural call",
          paras: [
            "Full rebuild on Next.js 16 (App Router + RSC), Sanity as headless CMS and Stripe as the payment layer. Phased migration: catalog → product → checkout → account — zero downtime.",
            "Types generated from Sanity via typegen. Zero runtime errors in production during the migration.",
          ],
        },
        {
          step: "04",
          title: "Implementation",
          paras: [
            "Server Components for catalog (60s ISR cache) and Client Components only where there was real interaction (filters, cart, checkout). Images on next/image + Vercel Image Optimization.",
            "Checkout cut from 5 to 2 steps with autocompleted address and express pay (Apple/Google Pay). Load tests with k6 at 500 RPS.",
          ],
        },
        {
          step: "05",
          title: "Results",
          paras: [
            "10 weeks after the switch — keeping Magento as a hot-spare for 4 — the numbers moved on their own: x2.18 conversion, LCP from 6s to 1.2s P75, support tickets down 62% (mostly because checkout no longer breaks on mobile).",
            "Marketing now ships banners and landing pages without touching dev. Campaign time: from 2 weeks to 2 days.",
          ],
        },
      ] as CaseStep[],
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's talk about what you want to build.",
      lede: "Tell me what you're working on: an idea, a legacy that needs refactoring, a team that needs architecture. I reply within 24 working hours.",
      info: [
        { icon: "clock", lbl: "Response time", val: "Within 24 working hours" },
        { icon: "mail", lbl: "Email", val: "8042sergi@gmail.com" },
        {
          icon: "pin",
          lbl: "Location",
          val: "Burgos · Remote worldwide",
        },
        { icon: "clock", lbl: "Availability", val: "Open to projects" },
      ],
      intents: [
        "New product",
        "Refactor / migration",
        "Team / fractional",
        "Just to chat",
      ],
      form: {
        intent: "What do you need?",
        name: "Your name",
        nameP: "What's your name?",
        email: "Your email",
        emailP: "What's your email?",
        message: "Tell me",
        messageP: "Context, timeline, rough budget if you have one…",
        submit: "Send message",
        sending: "Sending…",
      },
      socials: { linkedin: "LinkedIn", github: "GitHub" },
    },
    footer: {
      socialTitle: "Let’s connect",
      madeIn: "Made in Burgos",
      backToTop: "Back to top",
      tagline:
        "Frontend Developer & Project Manager. Building from Burgos for clients across ES · UAE · LATAM.",
      cols: [
        {
          title: "Navigation",
          links: [
            { label: "About", href: "#about" },
            { label: "Experience", href: "#work" },
            { label: "Work", href: "#projects" },
            { label: "Contact", href: "#contact" },
          ],
        },
        {
          title: "Cases",
          links: [
            { label: "Sophia Cosmetic", href: "https://sophia-cosmetic.vercel.app" },
            { label: "Drizoro", href: "https://drizoro.vercel.app" },
            { label: "Colibrí Spa", href: "https://colibri-spa.vercel.app" },
            { label: "Mi Viaje", href: "https://mi-viaje-web.vercel.app" },
          ],
        },
      ],
      copyright:
        "© 2026 Sergio Carlos Rodríguez Pérez · All rights reserved",
    },
  },
} as const;

export type Content = (typeof content)[Lang];
