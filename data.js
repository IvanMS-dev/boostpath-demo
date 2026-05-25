// ============================================================
//  BoostPath — Datos de muestra del prototipo
//  (Simula lo que en una app real vendría de Supabase)
// ============================================================

const BP = {

  // ── Estudiante ──────────────────────────────────────────────
  student: {
    name: "Ana García",
    community: "Comunidad de Madrid",
    course: "2º de Bachillerato",
    university_goal: "Medicina — Universidad Autónoma de Madrid",
    nota_objetivo: 12.8,
    nota_estimada: 10.4,
    probabilidad: 62,
    dias_restantes: 21,
    horas_semana: 18,
    horas_esta_semana: 11,
    temas_completados: 14,
    temas_pendientes: 23,
    racha_dias: 7,
  },

  // ── Test de diagnóstico ─────────────────────────────────────
  test_questions: [
    {
      id: 1,
      asignatura: "Matemáticas",
      tema: "Derivadas",
      dificultad: "Alta",
      pregunta: "¿Cuál es la derivada de la función f(x) = 3x² + 2x − 5?",
      opciones: ["6x + 2", "6x − 2", "3x + 2", "6x² + 2"],
      correcta: 0,
      explicacion: "Aplicando la regla de la potencia: la derivada de 3x² es 6x, la de 2x es 2, y la de −5 es 0. Por tanto, f'(x) = 6x + 2."
    },
    {
      id: 2,
      asignatura: "Matemáticas",
      tema: "Probabilidad",
      dificultad: "Media",
      pregunta: "Al lanzar un dado equilibrado, ¿cuál es la probabilidad de obtener un número par?",
      opciones: ["1/2", "1/3", "2/3", "1/6"],
      correcta: 0,
      explicacion: "Los números pares del dado son 2, 4 y 6 → 3 casos favorables sobre 6 posibles = 3/6 = 1/2."
    },
    {
      id: 3,
      asignatura: "Historia de España",
      tema: "Restauración borbónica",
      dificultad: "Alta",
      pregunta: "¿En qué año se proclamó a Alfonso XII rey de España, iniciando la Restauración borbónica?",
      opciones: ["1874", "1868", "1898", "1876"],
      correcta: 0,
      explicacion: "El pronunciamiento de Martínez Campos en Sagunto (diciembre de 1874) puso fin al Sexenio Democrático y proclamó a Alfonso XII, restaurando la monarquía borbónica."
    },
    {
      id: 4,
      asignatura: "Lengua Castellana",
      tema: "Recursos estilísticos",
      dificultad: "Media",
      pregunta: "¿Qué figura retórica aparece en la expresión «El tiempo es oro»?",
      opciones: ["Metáfora", "Símil", "Hipérbole", "Metonimia"],
      correcta: 0,
      explicacion: "Es una metáfora porque identifica directamente el tiempo con el oro sin usar nexos comparativos como «como» o «parece»."
    },
    {
      id: 5,
      asignatura: "Inglés",
      tema: "Conditional sentences",
      dificultad: "Media",
      pregunta: "Complete the sentence: «If I ___ more time, I would study harder.»",
      opciones: ["had", "have", "will have", "would have"],
      correcta: 0,
      explicacion: "Se usa la 2ª condicional (Second Conditional) para situaciones hipotéticas en el presente o futuro: «If + past simple, would + infinitive». La respuesta correcta es «had»."
    }
  ],

  // ── Resultados del diagnóstico ──────────────────────────────
  diagnostico: {
    resumen: "Tu mayor oportunidad de mejora está en Matemáticas —funciones, derivadas y probabilidad— e Historia de España. Reforzar estos temas podría aumentar significativamente tu nota estimada.",
    asignaturas: [
      { nombre: "Lengua Castellana", nivel: 78, estado: "bueno",   color: "#15803D" },
      { nombre: "Inglés",            nivel: 72, estado: "bueno",   color: "#15803D" },
      { nombre: "Historia de España",nivel: 51, estado: "mejorar", color: "#D97706" },
      { nombre: "Matemáticas",       nivel: 44, estado: "urgente", color: "#DC2626" },
      { nombre: "Biología",          nivel: 38, estado: "urgente", color: "#DC2626" },
    ],
    fortalezas: ["Comentario de texto", "Listening comprehension", "Literatura siglo XX"],
    debilidades: ["Derivadas e integrales", "Probabilidad", "Restauración borbónica", "Genética mendeliana"],
    prioridades: ["Matemáticas: Cálculo diferencial", "Historia: Siglo XIX–XX", "Biología: Genética"],
  },

  // ── Plan de estudio semanal ─────────────────────────────────
  plan_semana: [
    {
      dia: "Lunes 26 mayo",
      tareas: [
        { asignatura: "Matemáticas", tema: "Derivadas — regla de la cadena", duracion: "90 min", dificultad: "Alta",  estado: "pendiente",    ia: true },
        { asignatura: "Lengua",      tema: "Tipos de texto argumentativo",   duracion: "45 min", dificultad: "Media", estado: "pendiente",    ia: false },
      ]
    },
    {
      dia: "Martes 27 mayo",
      tareas: [
        { asignatura: "Historia",    tema: "Restauración borbónica",        duracion: "75 min", dificultad: "Alta",  estado: "pendiente",    ia: true },
        { asignatura: "Inglés",      tema: "Writing — opinion essay",       duracion: "60 min", dificultad: "Media", estado: "pendiente",    ia: false },
      ]
    },
    {
      dia: "Miércoles 28 mayo",
      tareas: [
        { asignatura: "Biología",    tema: "Genética — Leyes de Mendel",    duracion: "90 min", dificultad: "Alta",  estado: "pendiente",    ia: true },
        { asignatura: "Matemáticas", tema: "Integrales indefinidas",        duracion: "60 min", dificultad: "Alta",  estado: "pendiente",    ia: false },
      ]
    },
    {
      dia: "Jueves 29 mayo",
      tareas: [
        { asignatura: "Historia",    tema: "Crisis del 98 y regeneracionismo","duracion": "60 min", dificultad: "Media", estado: "pendiente", ia: false },
        { asignatura: "Lengua",      tema: "Análisis morfosintáctico",      duracion: "45 min", dificultad: "Media", estado: "pendiente",    ia: false },
      ]
    },
    {
      dia: "Viernes 30 mayo",
      tareas: [
        { asignatura: "Simulacro",   tema: "Examen tipo EBAU completo",     duracion: "180 min", dificultad: "Alta", estado: "pendiente",   ia: false },
      ]
    }
  ],

  // ── Ejercicios ──────────────────────────────────────────────
  ejercicios: [
    {
      id: 1,
      asignatura: "Matemáticas",
      tema: "Integrales indefinidas",
      dificultad: "Alta",
      enunciado: "Calcula la integral indefinida de f(x) = 4x³",
      opciones: ["x⁴ + C", "4x⁴ + C", "x⁴/4 + C", "12x² + C"],
      correcta: 0,
      explicacion_error: "La regla de integración de potencias dice: ∫xⁿ dx = xⁿ⁺¹/(n+1) + C. Aquí, ∫4x³ dx = 4 · x⁴/4 + C = x⁴ + C. El error más común es olvidar dividir por el nuevo exponente.",
      consejo: "Recuerda siempre dividir el coeficiente entre el nuevo exponente. Comprueba derivando el resultado: si la derivada de x⁴ + C es 4x³, la integral es correcta."
    },
    {
      id: 2,
      asignatura: "Matemáticas",
      tema: "Derivadas",
      dificultad: "Media",
      enunciado: "Calcula la derivada de f(x) = x³ · ln(x)",
      opciones: ["3x² · ln(x) + x²", "3x² · ln(x)", "x³/x + 3x²", "ln(x)/x³"],
      correcta: 0,
      explicacion_error: "Debes aplicar la regla del producto: (u·v)' = u'·v + u·v'. Con u = x³ (u' = 3x²) y v = ln(x) (v' = 1/x): f'(x) = 3x²·ln(x) + x³·(1/x) = 3x²·ln(x) + x².",
      consejo: "Siempre que veas un producto de funciones distintas, aplica la regla del producto. Es uno de los errores más frecuentes en la EBAU de Matemáticas."
    }
  ],

  // ── Biblioteca de exámenes ──────────────────────────────────
  examenes: [
    { año: 2024, comunidad: "Madrid",     asignatura: "Matemáticas",        temas: ["Cálculo", "Álgebra"],           dificultad: "Alta"  },
    { año: 2024, comunidad: "Madrid",     asignatura: "Historia de España",  temas: ["S.XX", "Transición"],          dificultad: "Media" },
    { año: 2024, comunidad: "Madrid",     asignatura: "Lengua Castellana",   temas: ["Comentario", "Gramática"],     dificultad: "Media" },
    { año: 2023, comunidad: "Madrid",     asignatura: "Matemáticas",        temas: ["Probabilidad", "Geometría"],   dificultad: "Media" },
    { año: 2023, comunidad: "Madrid",     asignatura: "Biología",           temas: ["Genética", "Inmunología"],     dificultad: "Alta"  },
    { año: 2023, comunidad: "Cataluña",   asignatura: "Matemáticas",        temas: ["Integrales", "Matrices"],      dificultad: "Alta"  },
    { año: 2022, comunidad: "Madrid",     asignatura: "Historia de España",  temas: ["S.XIX", "Restauración"],      dificultad: "Alta"  },
    { año: 2022, comunidad: "Andalucía",  asignatura: "Inglés",             temas: ["Reading", "Writing"],          dificultad: "Media" },
  ],

  // ── Calendario mayo 2026 ────────────────────────────────────
  eventos_calendario: [
    { dia: 19, tipo: "completado",  texto: "Historia — S.XIX" },
    { dia: 20, tipo: "completado",  texto: "Matemáticas — Límites" },
    { dia: 21, tipo: "completado",  texto: "Inglés — Writing" },
    { dia: 22, tipo: "completado",  texto: "Biología — Célula" },
    { dia: 23, tipo: "completado",  texto: "Lengua — Morfología" },
    { dia: 25, tipo: "hoy",         texto: "Hoy — Matemáticas: Derivadas" },
    { dia: 26, tipo: "pendiente",   texto: "Matemáticas — Derivadas" },
    { dia: 27, tipo: "pendiente",   texto: "Historia — Restauración" },
    { dia: 28, tipo: "pendiente",   texto: "Biología — Mendel" },
    { dia: 29, tipo: "pendiente",   texto: "Historia — Crisis del 98" },
    { dia: 30, tipo: "simulacro",   texto: "🔴 Simulacro EBAU completo" },
    { dia: 3,  tipo: "simulacro",   texto: "🔴 Simulacro EBAU completo", mes_siguiente: true },
  ],
};
