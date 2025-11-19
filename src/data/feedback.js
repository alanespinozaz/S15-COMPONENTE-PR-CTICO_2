/* ================================================================
   SISTEMA DE RETROALIMENTACIÓN DOCENTE — Versión Avanzada
   ================================================================ */

/* Cargar toda la retroalimentación */
export const getFeedback = () => {
  return JSON.parse(localStorage.getItem("feedback")) || {};
};

/* Guardar */
export const saveFeedback = (data) => {
  localStorage.setItem("feedback", JSON.stringify(data));
};

/* 
   Añadir retroalimentación
   type puede ser:
   - "course"
   - "case"
   - "exam"
   - "scenario"
   - "general"
*/
export const addFeedback = ({
  type = "general",
  id,
  teacher,
  message,
  recommendations = "",
  score = null,
}) => {

  const key = `${type}:${id}`;
  const feedback = getFeedback();

  if (!feedback[key]) {
    feedback[key] = [];
  }

  feedback[key].push({
    teacher,
    message,
    recommendations,
    score,
    category: type,
    date: new Date().toLocaleString(),
  });

  saveFeedback(feedback);
};

/* Obtener retroalimentación específica */
export const getFeedbackByType = (type, id) => {
  const key = `${type}:${id}`;
  const feedback = getFeedback();
  return feedback[key] || [];
};
