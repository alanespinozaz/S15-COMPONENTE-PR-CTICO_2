import { getCourses } from "./courses";
import { getCases } from "./cases";
import { getExams, getGrades } from "./examData";

// Marca de progreso (LocalStorage)
export const getStudentProgress = () => {
  return JSON.parse(localStorage.getItem("studentProgress")) || {
    completedCases: [],
    completedExams: [],
  };
};

export const saveStudentProgress = (progress) => {
  localStorage.setItem("studentProgress", JSON.stringify(progress));
};

// Calcula porcentajes
export const calculateProgress = () => {
  const courses = getCourses();
  const cases = getCases();
  const exams = getExams();
  const grades = getGrades();
  const progress = getStudentProgress();

  // #1 — Progreso en casos clínicos
  const totalCases = cases.length;
  const completedCases = progress.completedCases.length;
  const casesPercent = Math.round((completedCases / totalCases) * 100);

  // #2 — Progreso en evaluaciones
  const totalExams = exams.length;
  const completedExams = Object.keys(grades).length;
  const examsPercent = Math.round((completedExams / totalExams) * 100);

  // #3 — Cursos (si quieres puedes hacerlos completables)
  const coursesPercent = 100; // en este sistema los cursos siempre están disponibles

  // #4 — Nota promedio
  const gradeValues = Object.values(grades);
  const averageGrade =
    gradeValues.length > 0
      ? (gradeValues.reduce((a, b) => a + b, 0) / gradeValues.length).toFixed(1)
      : "—";

  return {
    coursesPercent,
    casesPercent,
    examsPercent,
    averageGrade,
  };
};
