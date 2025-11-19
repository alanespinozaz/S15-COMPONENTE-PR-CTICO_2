export const getExams = () => {
  return JSON.parse(localStorage.getItem("exams")) || [
    {
      id: 1,
      title: "Evaluación de conocimientos básicos",
      type: "teorico",
      description: "Preguntas de conocimientos esenciales de enfermería.",
      questions: [
        {
          q: "¿Cuál es la frecuencia respiratoria normal en adultos?",
          options: ["8-10 RPM", "12-20 RPM", "24-30 RPM", "30-40 RPM"],
          correct: 1,
        },
        {
          q: "Un paciente con hipoglucemia puede presentar:",
          options: ["Somnolencia", "Sudoración", "Temblores", "Todas las anteriores"],
          correct: 3,
        }
      ],
    },

    {
      id: 2,
      title: "Evaluación de razonamiento clínico",
      type: "escenario",
      description: "Examen basado en situaciones clínicas reales.",
      scenarios: [
        {
          q: "Paciente con taquicardia y mareo. ¿Cuál es la acción correcta?",
          options: [
            "Aplicar oxígeno suplementario",
            "Indicar ayuno prolongado",
            "Colocar compresas calientes",
            "Administrar bebida energética"
          ],
          correct: 0
        },
        {
          q: "Paciente pediátrico con deshidratación. ¿Qué se debe valorar primero?",
          options: [
            "Estado de mucosas",
            "Coloración de piel",
            "Ruidos intestinales",
            "Temperatura del ambiente"
          ],
          correct: 0
        }
      ]
    },
  ];
};

export const saveExams = (exams) => {
  localStorage.setItem("exams", JSON.stringify(exams));
};

export const saveExamGrade = (examId, score) => {
  const grades = JSON.parse(localStorage.getItem("grades")) || {};
  grades[examId] = score;
  localStorage.setItem("grades", JSON.stringify(grades));
};

export const getGrades = () => {
  return JSON.parse(localStorage.getItem("grades")) || {};
};
