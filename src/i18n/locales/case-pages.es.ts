/*
 * Case pages (example content): Tostadora Andina comes from Figma "07 · Páginas internas"; Ruta and Atlas follow
 * the same structure. Same order as projectsSection.items.
 */
export const casePagesEs = [
  {
    tagline: 'Una tienda online para llevar café de especialidad de la finca a la taza.',
    client: 'Tostadora Andina',
    services: 'Estrategia · Diseño web · E‑commerce',
    duration: '10 semanas',
    challengeTitle: 'Vender en línea sin perder la historia de cada grano.',
    challenge:
      'La tostadora vendía solo por redes sociales y mensajes. Cada pedido se gestionaba a mano, no había forma de suscribirse y la historia de cada finca —lo que hace especial al café— se perdía entre publicaciones. Necesitaban una tienda propia, fácil de administrar y con la misma calidez de su marca.',
    solutionTitle: 'Una tienda que cuenta historias y vende sola.',
    solution:
      'Diseñamos una tienda donde cada café tiene su ficha de origen, notas de cata y productor. Construimos un catálogo autogestionable, suscripciones mensuales y un proceso de compra en tres pasos con pagos y envíos integrados.',
    captions: ['Ficha de origen en móvil', 'Compra en tres pasos'],
    built: [
      { title: 'Compra en 3 pasos', description: 'Del carrito al pago sin registros obligatorios.' },
      { title: 'Catálogo autogestionable', description: 'El equipo publica cafés y orígenes sin ayuda técnica.' },
      { title: 'Suscripciones y envíos', description: 'Pagos recurrentes y logística conectados a la tienda.' },
    ],
  },
  {
    tagline: 'Una app para que los pacientes reserven su cita en segundos y las clínicas llenen su agenda.',
    client: 'Ruta',
    services: 'UX/UI · Apps y plataformas',
    duration: '14 semanas',
    challengeTitle: 'Reservar una cita no debería tomar diez llamadas.',
    challenge:
      'Las clínicas de la red agendaban por teléfono y WhatsApp. Las recepcionistas pasaban el día confirmando horarios, los pacientes olvidaban sus citas y uno de cada cinco espacios quedaba vacío. Necesitaban una forma simple de reservar, recordar y reprogramar.',
    solutionTitle: 'Una agenda que se llena y se recuerda sola.',
    solution:
      'Investigamos con pacientes y recepcionistas, y diseñamos una app donde eliges especialista, ves los horarios libres y reservas en tres toques. Las clínicas gestionan su agenda desde un panel y los recordatorios salen solos.',
    captions: ['Agenda del día en móvil', 'Perfil del especialista'],
    built: [
      { title: 'Reserva en 3 toques', description: 'Especialista, horario y confirmación, sin llamadas.' },
      { title: 'Recordatorios automáticos', description: 'Avisos por notificación y correo antes de cada cita.' },
      { title: 'Panel para clínicas', description: 'Agenda, pacientes y cancelaciones en un solo lugar.' },
    ],
  },
  {
    tagline: 'Un panel que reúne pedidos, inventario y entregas para tomar decisiones en tiempo real.',
    client: 'Atlas',
    services: 'Desarrollo a medida · Integraciones',
    duration: '16 semanas',
    challengeTitle: 'Cinco sistemas y ninguna respuesta clara.',
    challenge:
      'El equipo de operaciones revisaba pedidos en un sistema, inventario en otro y entregas en hojas de cálculo. Armar el reporte semanal tomaba un día entero y los problemas se descubrían tarde, cuando ya afectaban a los clientes.',
    solutionTitle: 'Todo en un panel, al día y con alertas.',
    solution:
      'Conectamos el ERP, la tienda y la transportadora a una plataforma propia. Diseñamos un panel con indicadores en tiempo real, alertas que se priorizan solas y reportes que se generan con un clic.',
    captions: ['Alertas que se priorizan solas', 'Reportes listos para compartir'],
    built: [
      { title: 'Datos en tiempo real', description: 'Pedidos, inventario y entregas sincronizados cada minuto.' },
      { title: 'Alertas inteligentes', description: 'Avisos cuando algo se retrasa, antes de que el cliente lo note.' },
      { title: 'Reportes en un clic', description: 'El reporte semanal pasó de un día a un minuto.' },
    ],
  },
];

export type CasePageContent = (typeof casePagesEs)[number];
