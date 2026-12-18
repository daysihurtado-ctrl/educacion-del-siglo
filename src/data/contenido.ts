/**
 * CONTENIDO DEL TEXTO PARALELO
 * -------------------------------------------------------------
 * Este archivo es la ÚNICA fuente de verdad del contenido académico.
 * Los componentes en src/components solo deciden CÓMO se ve; aquí
 * vive QUÉ dice. Para corregir un texto, edítalo solo aquí.
 *
 * Los textos se copiaron literalmente del index.html original.
 * Algunos campos llevan HTML mínimo (<strong>, <em>) para conservar
 * los énfasis originales; se renderizan con set:html.
 */

export const portada = {
  universidad: 'Universidad Modular Abierta',
  centro: 'Centro Regional Sonsonate',
  escuela: 'Escuela de Posgrado',
  titulo: 'Educación del siglo XXI',
  subtitulo: '“Texto paralelo”',
  docenteEtiqueta: 'Docente',
  docente: 'Mgr. Victor Arnoldo Cornejo Montano.',
  maestrantesEtiqueta: 'Maestrantes',
  maestrantes: [
    'López Olmedo, Alicia Rebeca',
    'Flores Pérez, Carla Beatriz',
    'Hurtado Tepas, Daysi Jarmila',
    'Olán Hércules, Marcos Arturo',
    'Rivera de Carmona, Tania Kassandra',
  ],
  lugarFecha: 'Sonsonate, 18 de diciembre de 2026',
};

export type ResumenSemana = { id: string; badge: string; titulo: string; resumen: string };
export type Unidad = {
  id: string;
  numero: string;
  badge: string;
  titulo: string;
  descripcion: string;
  semanas: ResumenSemana[];
};

export const unidades: Unidad[] = [
  {
    id: 'unidad1',
    numero: 'I',
    badge: 'Unidad I · Semanas 1 y 2',
    titulo: 'PARADIGMAS Y NUEVOS MODELOS EDUCATIVOS PARA EL SIGLO XXI',
    descripcion:
      'Fundamentos pedagógicos contemporáneos, los pilares de la UNESCO, la Educación para el Desarrollo Sostenible (EDS), la operacionalización de competencias y la Formación Basada en Competencias (FBC) en educación superior.',
    semanas: [
      {
        id: 'semana1',
        badge: 'Semana 1',
        titulo: 'Paradigmas, Pilares UNESCO, EDS y Competencias',
        resumen:
          'Explora el tránsito del modelo industrial hacia paradigmas activos (Constructivismo, Conectivismo y Aprendizaje Significativo), los 4 pilares del Informe Delors, las tendencias metodológicas emergentes, la transversalización de la EDS bajo el Decreto Legislativo N.º 186 y el diseño del proyecto <em>“Campus Cero Residuos”</em>.',
      },
      {
        id: 'semana2',
        badge: 'Semana 2',
        titulo: 'Diagnóstico, FBC y Arquitecturas Dinámicas',
        resumen:
          'Presenta los resultados de la prueba diagnóstica mediante equipos espejo, el <em>“Plano Arquitectónico del Aprendizaje”</em> alineado con la OCDE y la UNESCO, el motor cognitivo en 4 fases, la matriz sinérgica con el modelo RAMP y el análisis crítico de las arquitecturas dinámicas de alto nivel.',
      },
    ],
  },
  {
    id: 'unidad2',
    numero: 'II',
    badge: 'Unidad II · Semanas 3 y 4',
    titulo: 'METODOLOGÍAS PARA LA FORMACIÓN POR COMPETENCIAS',
    descripcion:
      'Innovación y pedagogía universitaria, líneas de investigación del siglo XXI, Aprendizaje Basado en Proyectos (ABProj) y evaluación socioformativa de competencias en posgrado.',
    semanas: [
      {
        id: 'semana3',
        badge: 'Semana 3',
        titulo: 'Innovación y Pedagogía Universitaria',
        resumen:
          'Síntesis de cuatro clases magistrales: Triangulación didáctica y perfil del maestrante, los cuatro ejes temáticos de investigación educativa, metodología ABProj (“Aprender haciendo”) y proyecto ambiental con ABP en laboratorios vivos.',
      },
      {
        id: 'semana4',
        badge: 'Semana 4',
        titulo: 'Evaluación de Competencias en Posgrado',
        resumen:
          'El viraje socioformativo (Sergio Tobón), matriz de desarticulación conceptual (Medición vs. Calificación vs. Evaluación), taxonomía de 5 niveles, validez ecológica (Grant Wiggins) y retroalimentación formativa en 4 pasos.',
      },
    ],
  },
  {
    id: 'unidad3',
    numero: 'III',
    badge: 'Unidad III · Semana 5',
    titulo: 'EVALUACIÓN POR COMPETENCIAS',
    descripcion:
      'Diseño técnico y validación de rúbricas analíticas y holísticas en la educación superior para garantizar objetividad, transparencia y retroalimentación formativa.',
    semanas: [
      {
        id: 'semana5',
        badge: 'Semana 5',
        titulo: 'Diseño de Rúbricas en Educación Superior',
        resumen:
          'Descubre la ruta práctica de seis pasos para construir rúbricas observables y calibradas, junto con un ejemplo concreto para evaluar la capacidad de síntesis académica.',
      },
    ],
  },
];

/* Tipos comunes */
export type Item = { titulo: string; texto: string; sub?: string };
export type Encabezado = { badge: string; titulo: string; intro: string };

/* =============================================================
   SEMANA 1
   ============================================================= */
export const semana1 = {
  encabezado: {
    badge: 'Unidad I · Semana 1',
    titulo: 'Paradigmas Educativos, Pilares de la UNESCO, EDS y Competencias',
    intro:
      'Síntesis conceptual (Saber conocer), vivencia y meta-reflexión (Saber ser/convivir) y aplicación práctica (Saber hacer).',
  } satisfies Encabezado,

  sintesis: {
    titulo: 'Síntesis conceptual (Saber conocer)',
    intro:
      'La transformación de los paradigmas y modelos educativos del siglo XXI responde a la necesidad de preparar a las personas para un mundo hiperconectado, automatizado y en constante cambio, dejando atrás el modelo industrial de los siglos XIX y XX.',
    fundamentosTitulo: '1. Fundamentos Pedagógicos',
    fundamentos: [
      {
        titulo: 'Constructivismo (Piaget, Vygotsky)',
        texto:
          'El estudiante construye su propio conocimiento a partir de sus experiencias previas y la interacción con su entorno social.',
      },
      {
        titulo: 'Conectivismo (George Siemens)',
        texto:
          'Conocida como la “teoría del aprendizaje para la era digital”. El conocimiento reside en redes y aprender consiste en conectar fuentes confiables y actualizadas.',
      },
      {
        titulo: 'Aprendizaje Significativo (David Ausubel)',
        texto:
          'El nuevo conocimiento solo se retiene si se conecta de manera lógica y relevante con lo que el alumno ya sabe.',
      },
    ] as Item[],
    pilaresTitulo: '2. Los 4 Pilares de la Educación (Informe Delors - UNESCO)',
    pilares: [
      {
        titulo: 'Aprender a conocer',
        texto: 'Adquirir los instrumentos de la comprensión; aprender a aprender a lo largo de toda la vida.',
      },
      {
        titulo: 'Aprender a hacer',
        texto:
          'Desarrollar competencias prácticas para influir sobre el entorno, trabajar en equipo y resolver imprevistos.',
      },
      {
        titulo: 'Aprender a vivir juntos',
        texto:
          'Fomentar la empatía, la tolerancia, la resolución pacífica de conflictos y la comprensión del otro.',
      },
      {
        titulo: 'Aprender a ser',
        texto:
          'Promover el desarrollo integral: cuerpo, mente, inteligencia, sensibilidad, sentido estético y responsabilidad.',
      },
    ] as Item[],
  },

  modelos: {
    titulo: 'Principales Modelos Educativos Contemporáneos',
    items: [
      {
        titulo: 'Modelo Constructivista',
        texto:
          'El conocimiento no se transmite, sino que se construye. El estudiante conecta nueva información con experiencias previas mediante exploración e interacción social.',
      },
      {
        titulo: 'Modelo por Competencias',
        texto:
          'Busca que el alumno sepa aplicar la teoría en contextos reales integrando el saber conocer, saber hacer y saber ser.',
      },
      {
        titulo: 'Modelo Conectivista',
        texto:
          'Plantea que el aprendizaje ocurre a través de redes digitales. Más que memorizar datos, importa buscar, filtrar y conectar fuentes confiables en tiempo real.',
      },
      {
        titulo: 'Modelo Sociocrítico',
        texto:
          'Concibe la educación como herramienta de transformación social, fomentando el análisis crítico de la realidad y el compromiso comunitario.',
      },
    ] as Item[],
    tendenciasTitulo: 'Tendencias Metodológicas en el Aula',
    tendencias: [
      {
        titulo: 'Aprendizaje Basado en Proyectos (ABP):',
        texto: 'Investigación y respuesta a desafíos complejos culminando en un producto tangible.',
      },
      {
        titulo: 'Aula Invertida (Flipped Classroom):',
        texto: 'Estudio teórico previo en casa y práctica, debate y apoyo docente en el aula.',
      },
      {
        titulo: 'Aprendizaje Basado en Retos (ABR) y Problemas:',
        texto: 'Soluciones viables ante situaciones reales y abiertas en equipo.',
      },
      {
        titulo: 'Gamificación:',
        texto: 'Mecánicas de juego (puntos, niveles, insignias, misiones) para potenciar la motivación intrínseca.',
      },
      {
        titulo: 'Aprendizaje Híbrido (Blended Learning):',
        texto: 'Integración de experiencias presenciales con entornos virtuales síncronos y asíncronos.',
      },
      {
        titulo: 'Microaprendizaje (Microlearning):',
        texto:
          'Cápsulas breves (videos de 3 a 5 minutos, infografías, cuestionarios rápidos) accesibles desde móviles.',
      },
      {
        titulo: 'Aprendizaje Servicio (ApS):',
        texto: 'Articulación del currículo con necesidades reales de la comunidad para mejorar el entorno.',
      },
    ] as Item[],
    emergentesTitulo: '3. Tendencias Emergentes de Alto Impacto',
    emergentes: [
      {
        titulo: 'Aprendizaje Adaptativo e IA',
        texto:
          'Plataformas inteligentes que analizan el desempeño en tiempo real para ajustar dificultad, recursos y ritmo a cada estudiante.',
      },
      {
        titulo: 'Enfoque STEAM',
        texto:
          'Integra Ciencia, Tecnología, Ingeniería, Arte y Matemáticas de manera transversal, uniendo lógica y creatividad.',
      },
      {
        titulo: 'Design Thinking',
        texto:
          'Cinco fases centradas en las personas: <em>empatizar, definir, idear, prototipar y evaluar</em> para innovar con impacto.',
      },
    ] as Item[],
  },

  eds: {
    titulo: 'Transversalización de la Educación para el Desarrollo Sostenible (EDS)',
    intro:
      'Consiste en integrar la sostenibilidad en todas las materias, proyectos y gestiones de la institución educativa, dejando de tratarla como un tema aislado.',
    dimensiones: [
      {
        titulo: 'Dimensión Ambiental',
        texto: 'Límites ecológicos, biodiversidad, gestión del agua, cambio climático y energías limpias.',
      },
      {
        titulo: 'Dimensión Social',
        texto: 'Justicia social, derechos humanos, equidad de género, salud comunitaria y participación democrática.',
      },
      {
        titulo: 'Dimensión Económica',
        texto: 'Producción y consumo responsables, economía circular, trabajo decente y eficiencia de recursos.',
      },
      {
        titulo: 'Dimensión Cultural',
        texto: 'Diversidad cultural, saberes ancestrales y locales, identidad comunitaria y cultura de paz.',
      },
    ] as Item[],
    agenda: {
      titulo: 'Agenda 2030 y Meta 4.7 (Ciudadanía Global)',
      texto:
        'Dentro del ODS 4 (Educación de Calidad), la <strong>Meta 4.7</strong> articula la EDS para garantizar estilos de vida sostenibles, derechos humanos, igualdad de género y cultura de paz, transversalizando los <strong>17 ODS</strong> como problemas reales de investigación.',
    },
    marco: {
      titulo: 'Laboratorios Vivos y Marco Legal (El Salvador)',
      parrafos: [
        '<strong>Laboratorios Vivos (Living Labs):</strong> Transforman el campus en entornos de experimentación sostenible (huertos agroecológicos, compostaje, captación de agua lluvia, auditorías energéticas y centros de acopio).',
        '<strong>Marco Legal Nacional:</strong> <em>Ley Especial de Recolección, Aprovechamiento y Disposición Final de Residuos</em> (<strong>Decreto Legislativo N.º 186</strong>, diciembre de 2024). Su <strong>Art. 9</strong> y principios rectores vinculan al sector educativo en la jerarquía de gestión de residuos (prevenir, reutilizar, reciclar y valorizar antes de eliminar) y la separación en la fuente.',
      ],
    },
  },

  operacionalizacion: {
    titulo: 'Operacionalización del Elemento de Competencia y Saberes Esenciales',
    intro:
      'Desglosa una competencia educativa amplia en indicadores concretos, observables y medibles integrando tres dimensiones simultáneas:',
    saberes: [
      {
        titulo: 'Saber Conocer',
        sub: 'Dimensión Conceptual y Cognitiva',
        texto:
          'Apropiación crítica de conceptos, teorías, leyes y principios para comprender el qué y el porqué de las acciones.',
      },
      {
        titulo: 'Saber Hacer',
        sub: 'Dimensión Procedimental y Práctica',
        texto: 'Capacidad operativa para aplicar métodos y resolver problemas reales con eficiencia y precisión técnica.',
      },
      {
        titulo: 'Saber Ser y Convivir',
        sub: 'Dimensión Actitudinal, Ética y Social',
        texto: 'Valores, ética, autonomía, empatía, comunicación asertiva y compromiso ciudadano o ambiental.',
      },
    ] as Item[],
    tobonTitulo: 'Operacionalización Curricular y Redacción de Competencias (Sergio Tobón)',
    niveles: [
      { titulo: 'Competencia general / Perfil de egreso:', texto: 'Lo que el estudiante logrará al finalizar el programa.' },
      { titulo: 'Unidades de competencia o bloques:', texto: 'Agrupaciones temáticas o módulos del curso.' },
      { titulo: 'Elementos de competencia / Capacidades:', texto: 'Desempeños específicos necesarios para la unidad.' },
      { titulo: 'Criterios de desempeño / Indicadores de logro:', texto: 'Conductas observables y medibles.' },
      {
        titulo: 'Evidencias de aprendizaje:',
        texto: 'Productos, desempeños o conocimientos tangibles evaluables con rúbricas o listas de cotejo.',
      },
    ] as Item[],
    preguntasTitulo: '4 Preguntas para Redactar Competencias',
    preguntas: [
      { titulo: '¿Qué hace?', texto: '(Verbo de desempeño en acción)' },
      { titulo: '¿Sobre qué lo hace?', texto: '(Objeto conceptual)' },
      { titulo: '¿Cómo lo hace?', texto: '(Condición de referencia o calidad)' },
      { titulo: '¿Para qué o dónde lo hace?', texto: '(Finalidad y contexto)' },
    ] as Item[],
  },

  reflexion: {
    titulo: 'Vivencia y Meta-reflexión (Saber ser/convivir)',
    parrafos: [
      'Como equipo, el análisis de los nuevos paradigmas nos interpela directamente: nos hace reconocer inercias del modelo tradicional, fragmentación curricular en compartimentos aislados y la tendencia a priorizar el <em>aprender a conocer</em> sobre el <em>aprender a vivir juntos</em> y el <em>aprender a ser</em>.',
      'Asimismo, asumimos el reto de vincular la teoría con la realidad legal y ecológica salvadoreña (Decreto N.º 186) y transformar nuestro rol docente: de transmisores unidireccionales a mediadores, diseñadores de experiencias significativas y agentes de transformación social.',
    ],
  },

  aplicacion: {
    titulo: 'Aplicación Práctica (Saber hacer): “Campus Cero Residuos”',
    ficha:
      '<strong>Actividad Socio Ambiental:</strong> Laboratorio Vivo y Economía Circular | Nivel: Educación Superior | Metodologías: ABR, ApS, Aula Invertida y STEAM | Ejes: ODS 4.7, 11, 12 y Decreto Legislativo N.º 186.',
    fases: [
      {
        sub: 'Fase 1 · Semana 1',
        titulo: 'Aula Invertida y Diagnóstico Legal',
        texto: 'Revisión de microlearning sobre economía circular y análisis del Decreto N.º 186 con debate guiado en clase.',
      },
      {
        sub: 'Fase 2 · Semana 2',
        titulo: 'El Campus como Laboratorio Vivo',
        texto: 'Auditoría ambiental real: pesar, clasificar y georreferenciar residuos calculando su huella ecológica y costo.',
      },
      {
        sub: 'Fase 3 · Semana 3',
        titulo: 'Prototipado y Design Thinking',
        texto: 'Taller STEAM para diseñar soluciones técnicas viables (compostaje, reducción de plásticos o acopio local).',
      },
      {
        sub: 'Fase 4 · Semana 4',
        titulo: 'Implementación Piloto y Socialización',
        texto: 'Prueba piloto mediante Aprendizaje Servicio, sensibilización comunitaria e informe técnico ante autoridades.',
      },
    ] as Item[],
  },
};

/* =============================================================
   SEMANA 2
   ============================================================= */
export const semana2 = {
  encabezado: {
    badge: 'Unidad I · Semana 2',
    titulo: 'Diagnóstico, Formación Basada en Competencias (FBC) y Arquitecturas Dinámicas',
    intro: 'Equipos espejo, el “Plano Arquitectónico del Aprendizaje” y sinergia metodológica de alto nivel.',
  } satisfies Encabezado,

  diagnostico: {
    titulo: 'Resultados de la Prueba Diagnóstica y Equipos Espejo',
    intro:
      'Mediante la estrategia de equipos espejo se concluyó que el grupo de maestrantes comprende la teoría pedagógica contemporánea, deconstruye el modelo tradicional y audita críticamente a la Inteligencia Artificial (IA), transitando de la transmisión de datos a la mediación cognitiva.',
    fortalezasTitulo: 'Fortalezas Identificadas',
    fortalezas: [
      'Capacidades críticas y filtro metódico ante la IA.',
      'Dominio teórico de alto nivel.',
      'Transferencia efectiva a la práctica disciplinar.',
      'Visión madura de la responsabilidad social.',
      'Valoración de la metacognición sobre la nota cuantitativa.',
    ],
    crecimientoTitulo: 'Áreas de Crecimiento',
    crecimiento: [
      'Inercia institucional entre discurso constructivista y aula real.',
      'Precisión en la complejidad de verbos operativos.',
      'Diferenciación entre ABP, ABPR y método de casos.',
      'Tendencia inicial a casos cerrados e hiperidealizados.',
      'Riesgo de rúbricas centradas en el formato en lugar de lo actitudinal.',
    ],
  },

  fbc: {
    titulo: 'Formación Basada en Competencias (FBC) en Educación Superior',
    intro:
      'Basado en el documento <em>“El Plano Arquitectónico del Aprendizaje”</em> alineado con la <strong>OCDE</strong> y la <strong>UNESCO</strong>, la competencia se concibe como la movilización cognitiva, ética y eficaz de tres dimensiones integradas: <strong>saber conceptual</strong>, <strong>saber hacer procedimental</strong> y <strong>saber ser o estar socioemocional</strong>.',
    motorTitulo: 'El Motor Cognitivo de la FBC (4 Fases)',
    motor: [
      { titulo: 'Input', texto: 'Superando la memoria declarativa y el simple almacenamiento de información.' },
      {
        titulo: 'Construcción de Esquemas',
        texto: 'Memoria procedimental y condicional: cuándo, cómo y por qué aplicar un saber.',
      },
      { titulo: 'Transferencia', texto: 'Flexibilidad para aplicar la lógica aprendida a escenarios nuevos e inéditos.' },
      {
        titulo: 'Metacognición',
        texto: 'Reflexión y autorregulación continua: cimiento del <em>lifelong learning</em>.',
      },
    ] as Item[],
    matriz: {
      titulo: 'Matriz Sinérgica y Modelo RAMP',
      texto:
        'La FBC funciona como estructura macro articulada con tres metodologías activas: <strong>proyectos transdisciplinarios STEAM</strong>, <strong>Aula Invertida</strong> y <strong>Gamificación bajo el modelo RAMP</strong> (<em>Relación, Autonomía, Maestría y Propósito</em>) como motor de motivación intrínseca en tres fases continuas: estudio autónomo gamificado en casa, práctica intensiva mediada en el aula y demostración de evidencias auténticas.',
    },
  },

  arquitecturas: {
    titulo: 'Arquitecturas Dinámicas para la Cognición de Alto Nivel',
    items: [
      {
        titulo: '1. Aula Invertida',
        texto:
          'Reingeniería del espacio-tiempo mediante planificación inversa: primero el resultado de aprendizaje, luego el desempeño presencial y finalmente los recursos previos.',
      },
      {
        titulo: '2. Gamificación Profunda',
        texto:
          'Supera puntos y medallas superficiales enfocándose en la autodeterminación y la motivación intrínseca del estudiante.',
      },
      {
        titulo: '3. Enfoque STEAM',
        texto:
          'Une el pensamiento convergente de la ciencia y tecnología con el pensamiento divergente, creativo, empático y ético de las artes.',
      },
    ] as Item[],
    cierre: {
      titulo: 'Aplicaciones reales, riesgos y sinergia de bucle cerrado',
      texto:
        'Innovar no es llenar el aula de pantallas ni motivar es repartir estrellitas digitales. El éxito de estas arquitecturas exige que las instituciones rompan sus silos, reconozcan el tiempo de diseño docente y respalden la transición con capacitación real para evitar el agotamiento profesional.',
    },
  },
};

/* =============================================================
   SEMANA 3
   ============================================================= */
export const semana3 = {
  encabezado: {
    badge: 'Unidad II · Semana 3',
    titulo: 'Innovación y Pedagogía Universitaria',
    intro: 'Explicación y reflexión sintética del programa formativo (Clases 01 a 04).',
  } satisfies Encabezado,

  clase1: {
    numero: '01',
    titulo: 'Clase 01. Metodologías para la Formación por Competencias',
    intro:
      'Articula la <strong>triangulación didáctica</strong> (Saber, Saber Hacer y Saber Ser/Estar) con tres metodologías activas centrales: <strong>ABP</strong>, <strong>ABProj</strong> y <strong>Método de Estudio de Casos</strong>, integradas mediante la Gestión Integral de Residuos Sólidos (GIRS) en laboratorios vivos.',
    items: [
      { titulo: 'Didáctico-Metodológica', texto: 'Diseño de secuencias didácticas con metodologías activas.' },
      { titulo: 'Evaluativa e Instruccional', texto: 'Sistemas de evaluación auténtica y rúbricas analíticas.' },
      { titulo: 'Socioambiental y Ciudadana', texto: 'Proyectos ecológicos y economía circular en el campus.' },
      { titulo: 'Investigativo-Reflexiva', texto: 'Indagación crítica sobre la propia práctica docente.' },
    ] as Item[],
  },

  clase2: {
    numero: '02',
    titulo: 'Clase 02. Líneas de Investigación: Educación del Siglo XXI',
    ejes: [
      {
        titulo: 'Eje I. Arquitectura Curricular y Analítica Educativa',
        items: [
          { titulo: 'Microcredenciales:', texto: 'Certificaciones digitales acumulables de corta duración.' },
          { titulo: 'Internacionalización del Currículo:', texto: 'Dimensiones globales e interculturales en el aula.' },
          { titulo: 'IA Aplicada:', texto: 'Mediación pedagógica resguardando la integridad académica.' },
        ],
      },
      {
        titulo: 'Eje II. Gobernanza, Alfabetización Digital y Ciudadanía',
        items: [
          {
            titulo: 'Alfabetización Mediática e Informacional:',
            texto: 'Pensamiento crítico frente a sesgos algorítmicos y desinformación.',
          },
          { titulo: 'Ciudadanía Global e Interculturalidad:', texto: 'Ética planetaria y respeto a la diversidad.' },
        ],
      },
      {
        titulo: 'Eje III. Neurodidáctica, Entornos Inmersivos y Aprendizaje Autónomo',
        items: [
          { titulo: 'Neurodidáctica:', texto: 'Optimización mediante emoción, atención y memoria de largo plazo.' },
          { titulo: 'Ética Digital y Privacidad:', texto: 'Gobernanza que respeta la dignidad estudiantil.' },
        ],
      },
      {
        titulo: 'Eje IV. Pedagogía Regenerativa, Bienestar y Redes Docentes',
        items: [
          { titulo: 'Educación Regenerativa y ODS:', texto: 'Restauración de ecosistemas alineada con la Agenda 2030.' },
          {
            titulo: 'Habilidades Socioemocionales y Autocuidado:',
            texto: 'Salud mental docente para prevenir el desgaste.',
          },
          {
            titulo: 'Comunidades Profesionales de Aprendizaje:',
            texto: 'Redes colaborativas de investigación-acción.',
          },
        ],
      },
    ] as { titulo: string; items: Item[] }[],
  },

  clase3: {
    numero: '03',
    titulo: 'Clase 03. Aprender haciendo: Del Problema al Proyecto',
    items: [
      {
        titulo: 'Diferenciación del ABProj:',
        texto:
          'No es un trabajo grupal tradicional; exige un <em>problema auténtico</em>, un <em>proceso visible</em> (iteraciones y bitácoras) y un <em>producto público</em> defendido ante audiencias externas.',
      },
      { titulo: 'Pregunta guía:', texto: 'Abierta y controvertida, no resoluble con búsquedas rápidas.' },
      { titulo: 'Alineación constructiva:', texto: 'Diseño “hacia atrás” definiendo primero impactos y evidencias.' },
      {
        titulo: 'Rol docente:',
        texto: 'Diseñador del entorno que aporta andamiajes oportunos sin resolver el problema por el alumno.',
      },
    ] as Item[],
  },

  clase4: {
    numero: '04',
    titulo: 'Clase 04. Del Campus al Impacto: Proyecto Ambiental con ABP',
    intro:
      'Convierte puntos limpios y cafeterías en laboratorios vivos de investigación empírica para responder retos como: <em>¿Cómo podemos reducir los residuos de un espacio concreto del campus?</em>',
    rubricaTitulo: 'Rúbrica Analítica Compartida (4 dimensiones)',
    rubrica: [
      { titulo: 'Proceso empírico:', texto: 'Manejo de datos y métricas.' },
      { titulo: 'Dinámica de equipo:', texto: 'Roles explícitos y coevaluación.' },
      { titulo: 'Calidad del producto:', texto: 'Viabilidad y conexión con el problema.' },
      { titulo: 'Metacognición:', texto: 'Aprendizajes, limitaciones y próximos pasos.' },
    ] as Item[],
  },
};

/* =============================================================
   SEMANA 4
   ============================================================= */
export const semana4 = {
  encabezado: {
    badge: 'Unidad II · Semana 4',
    titulo: 'Evaluación de Competencias en Posgrado',
    intro: 'De la medición administrativa al viraje socioformativo y la evaluación auténtica de desempeños.',
  } satisfies Encabezado,

  viraje: {
    titulo: 'El Modelo Tradicional vs. El Viraje Socioformativo',
    intro:
      'Según <strong>Sergio Tobón</strong>, la evaluación socioformativa es un proceso holístico de diagnóstico, retroalimentación y desarrollo del talento ante problemas reales. Como señala <strong>Gimeno Sacristán</strong>, <em>evaluar</em> busca comprender el valor educativo del proceso, mientras que <em>calificar</em> se limita a asignar una nota administrativa.',
    matrizTitulo: 'Matriz de Desarticulación Conceptual',
    columnas: ['Concepto', 'Naturaleza', 'Enfoque Principal', 'Tratamiento del Error'],
    filas: [
      [
        '1. Medición',
        'Cuantitativa y puntual',
        'Verificar la retención factual de datos',
        'Penaliza el error directamente en el puntaje',
      ],
      [
        '2. Calificación',
        'Normativa y administrativa',
        'Asignar nota global para clasificar o promover',
        'Determina aprobación o sanción',
      ],
      [
        '3. Evaluación por Competencias',
        'Procesual y mixta (cuanti/cuali)',
        'Valorar desempeño integral con evidencias auténticas',
        'Fuente de análisis reflexivo y oportunidad metacognitiva',
      ],
    ],
  },

  taxonomia: {
    titulo: 'Taxonomía Socioformativa: Niveles de Dominio (Sergio Tobón)',
    niveles: [
      { titulo: 'I. Preformal', texto: 'Nociones fragmentadas, ensayo y error.' },
      { titulo: 'II. Receptivo', texto: 'Reproducción elemental bajo supervisión.' },
      { titulo: 'III. Resolutivo', texto: 'Solución de problemas estándar con técnica.' },
      { titulo: 'IV. Autónomo', texto: 'Criterio científico, análisis crítico y autorregulación.' },
      { titulo: 'V. Estratégico', texto: 'Innovación y pensamiento complejo sostenible.' },
    ] as Item[],
    triadaTitulo: 'Marco de Síntesis: Tríada de Competencias',
    triada: [
      {
        titulo: '1. Evolución del Saber Hacer',
        texto:
          'De la ejecución mecánica guiada al dominio autónomo mediante rúbricas analíticas, listas de cotejo y portafolios.',
      },
      {
        titulo: '2. Aprendizaje Conceptual',
        texto:
          'Supera la memoria para construir arquitectura cognitiva funcional mediante mapas conceptuales y relaciones lógicas.',
      },
      {
        titulo: '3. Aprendizaje Actitudinal',
        texto: 'Evalúa predisposiciones éticas y afectivas con proyecto ético de vida, autoevaluación y coevaluación.',
      },
    ] as Item[],
  },

  desempenos: {
    titulo: 'Evaluar Competencias es Observar Desempeños',
    intro:
      'El evaluador en posgrado abandona el rol de juez sancionador para ser <strong>mediador del talento</strong>. La <strong>Validez ecológica</strong> (<em>Grant Wiggins</em>) establece que la evaluación es auténtica cuando examina tareas dignas, complejas y representativas del ejercicio profesional real, alineadas mediante rúbricas analíticas (<em>Biggs y Tang</em>).',
    tareaTitulo: 'Estructura de una Tarea Auténtica',
    tarea: [
      { titulo: 'I. Situación y destinatario:', texto: 'Dilema verosímil con interlocutores concretos.' },
      {
        titulo: 'II. Movilización de saberes:',
        texto: 'Contrastar datos contradictorios y tomar posturas fundamentadas.',
      },
      { titulo: 'III. Razonamiento visible:', texto: 'Evaluar el trayecto cognitivo y la lógica explícita.' },
    ] as Item[],
    retroTitulo: 'Retroalimentar para Avanzar (4 Pasos)',
    retro: [
      {
        sub: 'Paso 1',
        titulo: 'Describir la evidencia observada:',
        texto: 'Nombrar un hallazgo concreto sin juicios personales.',
      },
      { sub: 'Paso 2', titulo: 'Relacionar con el criterio:', texto: 'Ubicar la actuación en el nivel de la rúbrica.' },
      { sub: 'Paso 3', titulo: 'Proponer acción concreta:', texto: 'Instrucciones específicas de ajuste o revisión.' },
      {
        sub: 'Paso 4',
        titulo: 'Habilitar demostración de progreso:',
        texto: 'Garantizar oportunidades de reenvío.',
      },
    ] as Item[],
  },
};

/* =============================================================
   SEMANA 5
   ============================================================= */
export const semana5 = {
  encabezado: {
    badge: 'Unidad III · Semana 5',
    titulo: 'Diseño de Rúbricas en Educación Superior',
    intro: 'De una calificación numérica aislada a un instrumento claro, transparente y formativo.',
  } satisfies Encabezado,

  importancia: {
    titulo: 'Importancia y Tipos de Rúbricas',
    intro:
      'Una rúbrica bien construida reduce sesgos mediante criterios observables, aclara expectativas antes de iniciar la tarea y ofrece retroalimentación oportuna sobre fortalezas y brechas de aprendizaje.',
    tipos: [
      {
        titulo: 'Rúbrica Holística',
        texto:
          'Útil para valoraciones globales integradas o diagnósticos rápidos donde no se requiere desglosar cada dimensión.',
      },
      {
        titulo: 'Rúbrica Analítica',
        texto:
          'Ideal para proyectos complejos y evaluación formativa porque desglosa cada dimensión del desempeño y facilita retroalimentación específica.',
      },
    ] as Item[],
  },

  ruta: {
    titulo: 'Ruta Práctica en Seis Pasos para Construir una Rúbrica',
    pasos: [
      {
        titulo: 'Competencia y evidencia',
        texto: 'Definir qué debe hacer el estudiante y qué evidencia tangible lo demostrará.',
      },
      { titulo: 'Criterios clave', texto: 'Seleccionar de 3 a 6 dimensiones esenciales, independientes y observables.' },
      {
        titulo: 'Niveles de logro',
        texto: 'Establecer una escala progresiva de desempeño (ej. 4 niveles desde inicial a estratégico).',
      },
      { titulo: 'Descriptores claros', texto: 'Redactar conductas verificables en positivo y con gradación paralela.' },
      { titulo: 'Ponderación', texto: 'Asignar porcentajes y puntajes según la relevancia cognitiva de cada criterio.' },
      { titulo: 'Validación piloto', texto: 'Calibrar entre colegas con muestra real y socializar previamente con el grupo.' },
    ] as Item[],
  },

  ejemplo: {
    titulo: 'Ejemplo Concreto: Evaluar Capacidad de Síntesis',
    tarea:
      '<strong>Tarea:</strong> Elaborar un resumen ejecutivo de hasta 300 palabras a partir de tres artículos científicos, utilizando una escala de 1 a 4 hasta sumar <strong>10.0 puntos</strong>.',
    columnas: ['Criterio de Evaluación', 'Ponderación', 'Puntaje Máximo', 'Escala'],
    criterios: [
      { nombre: 'Jerarquización', detalle: '(priorización de ideas principales)', ponderacion: 30, puntaje: '3.0 pts', escala: '1 a 4' },
      { nombre: 'Integración', detalle: '(articulación coherente de las tres fuentes)', ponderacion: 35, puntaje: '3.5 pts', escala: '1 a 4' },
      { nombre: 'Concisión', detalle: '(precisión léxica dentro de 300 palabras)', ponderacion: 20, puntaje: '2.0 pts', escala: '1 a 4' },
      { nombre: 'Fidelidad a las fuentes', detalle: '(rigor sin distorsiones)', ponderacion: 15, puntaje: '1.5 pts', escala: '1 a 4' },
    ],
    total: { nombre: 'TOTAL', ponderacion: '100%', puntaje: '10.0 pts', escala: '—' },
    calibracion:
      '<strong>Calibración docente:</strong> Se recomienda evaluar a ciegas una muestra de cinco trabajos entre dos docentes y buscar al menos un <strong>85% de concordancia</strong> tras depurar ambigüedades en los descriptores.',
  },
};

export const pie = {
  nombre: 'Universidad Modular Abierta (UMA)',
  linea: 'Centro Regional Sonsonate · Escuela de Posgrado',
  derechos: 'Texto Paralelo: Educación del Siglo XXI © 2026 · Todos los derechos reservados',
};
