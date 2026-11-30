/*
 * Service pages (example content): Figma "07 · Páginas internas" (04, the template) and
 * "14 · Páginas de servicio" (the other 7); docs/CONTENT.md. Same order as servicesSection.items.
 */
export const servicePagesEs = [
  {
    intro:
      'Antes de diseñar o programar, definimos qué construir, para quién y por qué. Convertimos ideas sueltas en un plan claro, con prioridades, presupuesto y hoja de ruta.',
    arm: 'estrategia',
    includedTitle: 'Todo lo necesario para empezar con claridad.',
    included: [
      {
        title: 'Descubrimiento del negocio',
        description: 'Entrevistas y talleres para entender objetivos, usuarios y competencia.',
      },
      {
        title: 'Arquitectura de información',
        description: 'Mapa del sitio, contenidos y flujos antes de diseñar una pantalla.',
      },
      {
        title: 'Hoja de ruta del producto',
        description: 'Qué lanzar primero, qué después y por qué, en fases claras.',
      },
      { title: 'Auditoría digital', description: 'Revisamos tu sitio o producto actual y te decimos qué mejorar.' },
      {
        title: 'Estimación y presupuesto',
        description: 'Alcance definido, tiempos realistas y precio cerrado por etapas.',
      },
      { title: 'Métricas de éxito', description: 'Definimos qué medir para saber si el proyecto está funcionando.' },
    ],
    toolsLabel: 'Herramientas con las que trabajamos',
    tools: [
      'Talleres',
      'Entrevistas',
      'Mapas de experiencia',
      'Benchmark',
      'FigJam',
      'Notion',
      'Google Analytics',
      'Hotjar',
    ],
    toolsNote: 'Usamos el método que tu proyecto necesita, no un formato fijo.',
    stages: [
      { duration: '1 sem', description: 'Entrevistas, talleres y auditoría.' },
      { duration: '1 sem', description: 'Arquitectura y prioridades.' },
      { duration: '1 sem', description: 'Hoja de ruta y presupuesto.' },
      { duration: 'Continuo', description: 'Acompañamiento en la ejecución.' },
    ],
    relatedTitle: 'Estrategia en acción.',
    faq: [
      {
        question: '¿Necesito estrategia si ya sé lo que quiero?',
        answer:
          'Sí, y suele ser corta: confirmamos prioridades y alcance para que el diseño y el desarrollo no tengan sorpresas.',
      },
      {
        question: '¿Cuánto tiempo toma?',
        answer: 'Entre dos y cuatro semanas, según el tamaño del proyecto y cuántas personas haya que entrevistar.',
      },
      {
        question: '¿Qué recibo al final?',
        answer:
          'Un documento con hallazgos, arquitectura del sitio, hoja de ruta por fases y un presupuesto cerrado para cada etapa.',
      },
      {
        question: '¿Puedo contratar solo la estrategia?',
        answer: 'Claro. El plan es tuyo y puedes ejecutarlo con nosotros o con tu propio equipo.',
      },
    ],
    ctaTitle: '¿Ordenamos tu idea?',
    ctaIdea: 'ordenar mi idea',
  },
  {
    intro:
      'Sitios con identidad propia, claros de navegar y pensados para convertir visitas en clientes. Cada página se diseña para tu marca y tu contenido, no a partir de una plantilla.',
    arm: 'diseño web',
    includedTitle: 'Todo lo necesario para un sitio que se sienta tuyo.',
    included: [
      { title: 'Diseño a la medida de tu marca', description: 'Tipografía, color e imágenes que cuentan quién eres.' },
      { title: 'Contenido y estructura', description: 'Ordenamos qué decir y dónde para que se entienda en segundos.' },
      { title: 'Diseño responsive', description: 'Se ve y funciona bien en celular, tablet y escritorio.' },
      { title: 'Animaciones e interacciones', description: 'Movimiento con intención que hace la visita memorable.' },
      { title: 'Sistema de diseño', description: 'Componentes reutilizables para crecer sin perder coherencia.' },
      {
        title: 'Listo para desarrollo',
        description: 'Archivos ordenados y especificaciones para construirlo sin dudas.',
      },
    ],
    toolsLabel: 'Herramientas con las que trabajamos',
    tools: ['Figma', 'Prototipos', 'Sistemas de diseño', 'Tipografía', 'Ilustración', 'Motion', 'Webflow', 'Framer'],
    toolsNote: 'Elegimos las herramientas según tu proyecto, no al revés.',
    stages: [
      { duration: '1 sem', description: 'Marca, objetivos y contenido.' },
      { duration: '2–3 sem', description: 'Propuesta visual y prototipo.' },
      { duration: '3–6 sem', description: 'Desarrollo y revisión del diseño.' },
      { duration: 'Continuo', description: 'Publicación y ajustes.' },
    ],
    relatedTitle: 'Diseño web en acción.',
    faq: [
      {
        question: '¿Cuánto cuesta diseñar un sitio web?',
        answer:
          'Depende del número de páginas y de lo que necesite hacer. Tras una llamada te enviamos una propuesta con precio cerrado por etapas.',
      },
      {
        question: '¿Cuántas rondas de cambios incluye?',
        answer:
          'Dos rondas por entrega. Como validamos el prototipo antes del diseño final, casi nunca hacen falta más.',
      },
      {
        question: '¿Necesito tener el contenido listo?',
        answer:
          'No. Podemos empezar con una estructura y textos provisionales, y te ayudamos a escribir o a ordenar el contenido final.',
      },
      {
        question: '¿También lo desarrollan?',
        answer: 'Sí. Diseñamos y desarrollamos en el mismo equipo, así lo que apruebas es lo que se publica.',
      },
    ],
    ctaTitle: '¿Listo para tu nuevo sitio?',
    ctaIdea: 'rediseñar mi web',
  },
  {
    intro:
      'Investigamos, prototipamos y probamos con personas reales hasta que usar tu producto se sienta natural. Diseñamos interfaces claras, consistentes y listas para crecer.',
    arm: 'ux/ui',
    includedTitle: 'Todo lo necesario para que tu producto sea fácil de usar.',
    included: [
      {
        title: 'Investigación con usuarios',
        description: 'Entrevistas y pruebas para entender cómo piensan y qué necesitan.',
      },
      { title: 'Flujos y arquitectura', description: 'Caminos claros para que cada tarea tome menos pasos.' },
      { title: 'Prototipos navegables', description: 'Pruebas la experiencia antes de escribir una línea de código.' },
      { title: 'Diseño de interfaces', description: 'Pantallas claras, consistentes y con identidad.' },
      { title: 'Sistemas de diseño', description: 'Componentes y tokens documentados para tu equipo.' },
      { title: 'Pruebas de usabilidad', description: 'Validamos con usuarios y ajustamos antes del lanzamiento.' },
    ],
    toolsLabel: 'Herramientas con las que trabajamos',
    tools: [
      'Figma',
      'Prototipos',
      'Pruebas de usabilidad',
      'Entrevistas',
      'Sistemas de diseño',
      'Accesibilidad',
      'Maze',
      'Design tokens',
    ],
    toolsNote: 'Elegimos el método según tu producto, no al revés.',
    stages: [
      { duration: '1–2 sem', description: 'Investigación y entrevistas.' },
      { duration: '2–4 sem', description: 'Flujos, prototipo y pruebas.' },
      { duration: '2–3 sem', description: 'Interfaz final y sistema de diseño.' },
      { duration: 'Continuo', description: 'Medición y mejoras.' },
    ],
    relatedTitle: 'UX/UI en acción.',
    faq: [
      {
        question: '¿Qué diferencia hay entre UX y UI?',
        answer:
          'UX es cómo funciona y se siente usar el producto; UI es cómo se ve. Trabajamos ambas juntas para que nunca se contradigan.',
      },
      {
        question: '¿Con cuántos usuarios hacen pruebas?',
        answer:
          'Con cinco a ocho personas por ronda: suficiente para encontrar la mayoría de los problemas sin alargar el proyecto.',
      },
      {
        question: '¿Pueden mejorar un producto que ya existe?',
        answer:
          'Sí. Empezamos con una revisión de usabilidad y priorizamos los cambios que más impacto tienen para tus usuarios.',
      },
      {
        question: '¿Entregan los archivos a mi equipo?',
        answer:
          'Siempre. Recibes los archivos de Figma, el sistema de diseño documentado y las especificaciones para desarrollo.',
      },
    ],
    ctaTitle: '¿Lo hacemos más fácil?',
    ctaIdea: 'mejorar mi app',
  },
  {
    intro:
      'Sitios y plataformas rápidas, escalables y fáciles de mantener. Construimos con tecnología moderna lo que tu negocio necesita, sin plantillas ni atajos.',
    arm: 'desarrollo',
    includedTitle: 'Todo lo necesario para pasar de la idea al sitio publicado.',
    included: [
      {
        title: 'Sitios corporativos y landing pages',
        description: 'Rápidos, claros y pensados para convertir visitas en contactos.',
      },
      {
        title: 'Plataformas y portales',
        description: 'Áreas privadas, perfiles de usuario, paneles y flujos a medida.',
      },
      { title: 'CMS a medida', description: 'Edita textos, imágenes y páginas tú mismo, sin depender de nadie.' },
      {
        title: 'Integraciones y APIs',
        description: 'Conectamos pagos, CRM, correo, analítica y tus sistemas internos.',
      },
      {
        title: 'Rendimiento y SEO técnico',
        description: 'Carga en menos de 2 segundos y estructura lista para buscadores.',
      },
      {
        title: 'Accesibilidad y buenas prácticas',
        description: 'Sitios que todos pueden usar, seguros y fáciles de mantener.',
      },
    ],
    toolsLabel: 'Tecnologías con las que trabajamos',
    tools: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Astro', 'CMS headless', 'PostgreSQL', 'Vercel'],
    toolsNote: 'Elegimos la tecnología según tu proyecto, no al revés.',
    stages: [
      { duration: '1–2 sem', description: 'Requisitos, arquitectura y propuesta.' },
      { duration: '2–4 sem', description: 'Prototipo y diseño final aprobados.' },
      { duration: '4–8 sem', description: 'Desarrollo con avances semanales.' },
      { duration: 'Continuo', description: 'Publicación, medición y mejoras.' },
    ],
    relatedTitle: 'Desarrollo en acción.',
    faq: [
      {
        question: '¿Cuánto cuesta un desarrollo a medida?',
        answer:
          'Depende del alcance. Después de una primera llamada te enviamos una propuesta con precio cerrado por etapas, sin sorpresas.',
      },
      {
        question: '¿Cuánto tiempo toma?',
        answer:
          'Un sitio corporativo suele tomar de 6 a 10 semanas; una plataforma, de 3 a 6 meses. Cada semana ves avances reales.',
      },
      {
        question: '¿Podré editar el contenido yo mismo?',
        answer:
          'Sí. Conectamos un CMS para que cambies textos, imágenes y páginas sin tocar código, y te enseñamos a usarlo.',
      },
      {
        question: '¿Qué pasa después del lanzamiento?',
        answer:
          'Te acompañamos con un plan de mantenimiento: soporte, actualizaciones, métricas y nuevas mejoras cada mes.',
      },
    ],
    ctaTitle: '¿Listo para construir?',
    ctaIdea: 'una tienda online',
  },
  {
    intro:
      'Productos web y móviles con cuentas de usuario, paneles y lógica de negocio propia. Construimos desde el primer prototipo hasta la versión que usan miles de personas.',
    arm: 'apps',
    includedTitle: 'Todo lo necesario para lanzar tu producto digital.',
    included: [
      { title: 'Aplicaciones web', description: 'Productos que funcionan en cualquier navegador, sin instalar nada.' },
      { title: 'Apps móviles', description: 'iOS y Android desde una misma base de código.' },
      { title: 'Paneles de administración', description: 'Gestiona usuarios, contenido y datos desde un solo lugar.' },
      { title: 'Cuentas y permisos', description: 'Registro, inicio de sesión y roles seguros.' },
      { title: 'Producto mínimo viable', description: 'Lanza rápido lo esencial y aprende de usuarios reales.' },
      { title: 'Escalabilidad', description: 'Arquitectura preparada para crecer contigo.' },
    ],
    toolsLabel: 'Tecnologías con las que trabajamos',
    tools: ['React', 'React Native', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Supabase', 'Expo'],
    toolsNote: 'Elegimos la tecnología según tu proyecto, no al revés.',
    stages: [
      { duration: '1–2 sem', description: 'Alcance y arquitectura.' },
      { duration: '2–4 sem', description: 'Flujos y prototipo probados.' },
      { duration: '6–12 sem', description: 'Desarrollo por entregas.' },
      { duration: 'Continuo', description: 'Publicación en tiendas y mejoras.' },
    ],
    relatedTitle: 'Apps en acción.',
    faq: [
      {
        question: '¿Cuánto cuesta desarrollar una app?',
        answer:
          'Depende de las funciones. Solemos empezar con un producto mínimo viable y te enviamos una propuesta con precio cerrado por etapas.',
      },
      {
        question: '¿Web app o app móvil?',
        answer:
          'Si tus usuarios la abren a diario o necesitas notificaciones y cámara, móvil. Si no, una web app es más rápida y económica. Te ayudamos a decidir.',
      },
      {
        question: '¿Quién es dueño del código?',
        answer: 'Tú. Al terminar recibes el código, los accesos y la documentación de todo lo que construimos.',
      },
      {
        question: '¿Publican la app en las tiendas?',
        answer:
          'Sí. Preparamos las fichas, gestionamos la revisión de App Store y Google Play y publicamos las actualizaciones.',
      },
    ],
    ctaTitle: '¿Listo para lanzar tu app?',
    ctaIdea: 'una app móvil',
  },
  {
    intro:
      'Tiendas online que venden: catálogo, pagos, envíos e inventario conectados. Diseñamos la experiencia de compra para que tus clientes encuentren, decidan y paguen sin fricción.',
    arm: 'e‑commerce',
    includedTitle: 'Todo lo necesario para vender en línea.',
    included: [
      { title: 'Tienda a la medida', description: 'Diseño propio que refleja tu marca y tus productos.' },
      { title: 'Pagos en línea', description: 'Tarjetas, PSE, Nequi y pasarelas internacionales.' },
      { title: 'Envíos y logística', description: 'Tarifas, guías y seguimiento conectados a tu transportadora.' },
      { title: 'Inventario y pedidos', description: 'Stock sincronizado y pedidos en un solo panel.' },
      { title: 'Experiencia de compra', description: 'Búsqueda, filtros y pago pensados para convertir.' },
      { title: 'Marketing y analítica', description: 'Cupones, correos y métricas para vender más.' },
    ],
    toolsLabel: 'Plataformas con las que trabajamos',
    tools: [
      'Shopify',
      'WooCommerce',
      'Next.js Commerce',
      'Wompi',
      'Mercado Pago',
      'Stripe',
      'Klaviyo',
      'Google Analytics',
    ],
    toolsNote: 'Elegimos la plataforma según tu negocio, no al revés.',
    stages: [
      { duration: '1–2 sem', description: 'Catálogo, pagos y envíos.' },
      { duration: '2–3 sem', description: 'Tienda y proceso de pago aprobados.' },
      { duration: '3–6 sem', description: 'Desarrollo e integraciones.' },
      { duration: 'Continuo', description: 'Lanzamiento y optimización.' },
    ],
    relatedTitle: 'E‑commerce en acción.',
    faq: [
      {
        question: '¿Shopify o una tienda a medida?',
        answer:
          'Depende de tu catálogo y tus procesos: Shopify es ideal para empezar rápido; a medida, cuando necesitas reglas propias. Te recomendamos la opción adecuada.',
      },
      {
        question: '¿Qué pasarelas de pago puedo usar?',
        answer: 'Las más usadas en Colombia y fuera: Wompi, Mercado Pago, PayU y Stripe, con tarjetas, PSE y Nequi.',
      },
      {
        question: '¿Puedo migrar mi tienda actual?',
        answer:
          'Sí. Pasamos productos, clientes y pedidos, y redirigimos las URL antiguas para no perder posicionamiento.',
      },
      {
        question: '¿Me enseñan a administrar la tienda?',
        answer: 'Sí. Hacemos una capacitación con tu equipo y te dejamos guías cortas para el día a día.',
      },
    ],
    ctaTitle: '¿Listo para vender online?',
    ctaIdea: 'una tienda online',
  },
  {
    intro:
      'Conectamos tus herramientas para que trabajen juntas: CRM, ERP, pagos, correo y APIs. Automatizamos tareas repetitivas para que tu equipo ahorre horas cada semana.',
    arm: 'integraciones',
    includedTitle: 'Todo lo necesario para que tus sistemas hablen entre sí.',
    included: [
      { title: 'Integración de APIs', description: 'Conectamos tu sitio o app con servicios externos.' },
      { title: 'CRM y ERP', description: 'Clientes, ventas e inventario sincronizados automáticamente.' },
      { title: 'Automatización de procesos', description: 'Tareas repetitivas que se hacen solas.' },
      { title: 'Datos y reportes', description: 'Información consolidada en paneles claros.' },
      { title: 'Migraciones', description: 'Pasamos tus datos de un sistema a otro sin perder nada.' },
      { title: 'Seguridad y monitoreo', description: 'Integraciones confiables, con alertas si algo falla.' },
    ],
    toolsLabel: 'Tecnologías con las que trabajamos',
    tools: ['APIs REST', 'GraphQL', 'Webhooks', 'HubSpot', 'Zapier', 'n8n', 'Node.js', 'PostgreSQL'],
    toolsNote: 'Elegimos la tecnología según tus sistemas, no al revés.',
    stages: [
      { duration: '1 sem', description: 'Mapa de sistemas y procesos.' },
      { duration: '1–2 sem', description: 'Diseño de la integración.' },
      { duration: '2–6 sem', description: 'Desarrollo y pruebas.' },
      { duration: 'Continuo', description: 'Monitoreo y soporte.' },
    ],
    relatedTitle: 'Integraciones en acción.',
    faq: [
      {
        question: '¿Pueden conectar el sistema que ya uso?',
        answer:
          'Casi siempre. Si tiene API o exportación de datos podemos conectarlo; lo confirmamos en la primera revisión técnica.',
      },
      {
        question: '¿Qué pasa si una integración falla?',
        answer:
          'Cada integración tiene reintentos y alertas: si algo falla, lo sabemos antes que tu equipo y lo corregimos.',
      },
      {
        question: '¿Cuánto tiempo ahorra una automatización?',
        answer:
          'Depende de la tarea, pero es común liberar entre 5 y 20 horas al mes por proceso. Lo estimamos antes de empezar.',
      },
      {
        question: '¿Trabajan con sistemas internos o antiguos?',
        answer:
          'Sí. Si no tienen API, usamos exportaciones, bases de datos o un conector intermedio para integrarlos con seguridad.',
      },
    ],
    ctaTitle: '¿Conectamos tus sistemas?',
    ctaIdea: 'conectar mi CRM',
  },
  {
    intro:
      'Acompañamos tu producto después del lanzamiento con soporte, actualizaciones, mejoras y métricas. Tu sitio sigue rápido, seguro y creciendo mes a mes.',
    arm: 'evolución',
    includedTitle: 'Todo lo necesario para que tu producto siga mejorando.',
    included: [
      { title: 'Soporte técnico', description: 'Resolvemos incidencias con tiempos de respuesta acordados.' },
      { title: 'Actualizaciones y seguridad', description: 'Dependencias, copias de seguridad y parches al día.' },
      { title: 'Mejoras mensuales', description: 'Horas fijas cada mes para nuevas funciones y ajustes.' },
      { title: 'Analítica y métricas', description: 'Reportes claros de qué funciona y qué mejorar.' },
      { title: 'Optimización de rendimiento', description: 'Tu sitio sigue cargando rápido a medida que crece.' },
      { title: 'Hosting y monitoreo', description: 'Servidores vigilados, alertas y alta disponibilidad.' },
    ],
    toolsLabel: 'Herramientas con las que trabajamos',
    tools: ['Google Analytics', 'Search Console', 'Sentry', 'Vercel', 'Cloudflare', 'GitHub', 'Lighthouse', 'Hotjar'],
    toolsNote: 'Usamos las herramientas que tu producto necesita, no al revés.',
    stages: [
      { duration: '1 sem', description: 'Revisión técnica inicial.' },
      { duration: 'Mensual', description: 'Plan de mejoras priorizado.' },
      { duration: 'Mensual', description: 'Mejoras y actualizaciones.' },
      { duration: 'Continuo', description: 'Reportes y seguimiento.' },
    ],
    relatedTitle: 'Evolución en acción.',
    faq: [
      {
        question: '¿Cómo funcionan los planes de mantenimiento?',
        answer:
          'Eliges un plan mensual con horas incluidas y tiempos de respuesta. Puedes subir o bajar de plan cuando quieras.',
      },
      {
        question: '¿Pueden mantener un sitio que no hicieron ustedes?',
        answer:
          'Sí. Empezamos con una revisión técnica para conocer el código y te decimos qué conviene arreglar primero.',
      },
      {
        question: '¿Qué pasa si algo se cae un fin de semana?',
        answer:
          'El monitoreo nos avisa al instante. Los planes con soporte prioritario incluyen atención de urgencias todos los días.',
      },
      {
        question: '¿Hay permanencia mínima?',
        answer: 'No. Los planes son mes a mes; solo te pedimos avisar con 30 días si quieres terminar.',
      },
    ],
    ctaTitle: '¿Seguimos creciendo juntos?',
    ctaIdea: 'mantener mi sitio',
  },
];

export type ServicePageContent = (typeof servicePagesEs)[number];
