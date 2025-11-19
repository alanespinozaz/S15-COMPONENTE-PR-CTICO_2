/* =========================================================
   MÓDULO DE CASOS CLÍNICOS — Versión Avanzada
   Compatible con estudiantes + docente creador
   ========================================================= */

export const getCases = () => {
  return JSON.parse(localStorage.getItem("cases")) || [
    {
      id: 1,
      title: "Dolor torácico agudo",
      description:
        "Paciente con dolor opresivo en el pecho y signos vitales alterados.",
      category: "Emergencias",
      difficulty: "Alta",
      learningObjectives: [
        "Reconocer signos de infarto agudo de miocardio",
        "Aplicar intervenciones iniciales de enfermería",
      ],
      scenario:
        "Mujer de 58 años acude a urgencias con dolor opresivo en el pecho desde hace 25 minutos. Antecedentes: hipertensión y tabaquismo. SV: FC 112, TA 160/100, FR 26, SpO₂ 92%.",
      questions: [
        {
          q: "¿Cuál debe ser la primera intervención de enfermería?",
          options: [
            "Administrar analgésicos",
            "Aplicar oxígeno suplementario",
            "Realizar un ECG de 12 derivaciones",
            "Tomar glucemia capilar",
          ],
          correct: 2,
          feedback:
            "El ECG debe realizarse lo antes posible para descartar un IAM.",
        },
        {
          q: "El siguiente paso correcto es:",
          options: [
            "Colocar vía periférica",
            "Derivar directamente a alta médica",
            "Aplicar compresas tibias",
            "Indicar reposo y observación prolongada",
          ],
          correct: 0,
          feedback:
            "Establecer acceso venoso es parte del protocolo ante sospecha de IAM.",
        },
      ],
      feedbackTips: [
        "Siempre prioriza la valoración ABC",
        "En dolor torácico, ECG en < 10 minutos",
        "Aplica oxígeno solo si SpO₂ < 94%",
      ],
    },

    {
      id: 2,
      title: "Fiebre pediátrica persistente",
      description:
        "Niño con fiebre alta y signos de deshidratación leve.",
      category: "Pediatría",
      difficulty: "Media",
      learningObjectives: [
        "Valorar correctamente signos de deshidratación",
        "Aplicar intervenciones iniciales en fiebre infantil",
      ],
      scenario:
        "Niño de 5 años presenta fiebre de 39.8°C desde hace 12 horas. Mucosas secas, decaimiento. FC 130, FR 34.",
      questions: [
        {
          q: "¿Cuál es la intervención inicial?",
          options: [
            "Administrar antipirético",
            "Aplicar compresas frías",
            "Valorar signos de deshidratación",
            "Realizar nebulización",
          ],
          correct: 2,
          feedback:
            "La valoración de hidratación es prioritaria antes de administrar medicamentos.",
        },
      ],
      feedbackTips: [
        "Nunca aplicar compresas heladas en pediatría",
        "Priorizar hidratación oral",
      ],
    },

    {
      id: 3,
      title: "Paciente postoperatorio con infección",
      description:
        "Adulto con signos de infección en herida quirúrgica reciente.",
      category: "Cuidados postoperatorios",
      difficulty: "Media",
      learningObjectives: [
        "Detectar signos de infección quirúrgica",
        "Establecer cuidados iniciales de enfermería",
      ],
      scenario:
        "Paciente de 45 años operado hace 48 horas. Herida con enrojecimiento, calor local y exudado amarillento. Temperatura: 38.5°C.",
      questions: [
        {
          q: "¿Qué intervención es prioritaria?",
          options: [
            "Administrar analgesia",
            "Realizar cura estéril de la herida",
            "Aplicar compresas calientes",
            "Solicitar de inmediato alta hospitalaria",
          ],
          correct: 1,
          feedback:
            "Una cura estéril ayuda a evitar progresión de infección.",
        },
      ],
      feedbackTips: [
        "Verificar temperatura cada 2 horas",
        "Reportar aumento de exudado al cirujano",
      ],
    },
  ];
};

/* Guardar casos */
export const saveCases = (cases) => {
  localStorage.setItem("cases", JSON.stringify(cases));
};
