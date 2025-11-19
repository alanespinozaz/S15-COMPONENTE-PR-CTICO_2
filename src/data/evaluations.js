/* ===========================================================
    GESTIÓN DE EVALUACIONES EN LOCALSTORAGE
=========================================================== */

/* Obtener todas las evaluaciones */
export const getEvaluations = () => {
  return JSON.parse(localStorage.getItem("evaluations")) || [];
};

/* Guardar todas */
export const saveEvaluations = (list) => {
  localStorage.setItem("evaluations", JSON.stringify(list));
};

/* Crear una nueva */
export const addEvaluation = (evaluation) => {
  const list = getEvaluations();
  list.push(evaluation);
  saveEvaluations(list);
};

/* Obtener una evaluación específica */
export const getEvaluationById = (id) => {
  const list = getEvaluations();
  return list.find((e) => e.id == id);
};

/* Actualizar una evaluación */
export const updateEvaluation = (id, data) => {
  const list = getEvaluations();
  const idx = list.findIndex((e) => e.id == id);

  if (idx !== -1) {
    list[idx] = { ...list[idx], ...data };
    saveEvaluations(list);
  }
};

/* Eliminar evaluación */
export const deleteEvaluation = (id) => {
  const filtered = getEvaluations().filter((e) => e.id != id);
  saveEvaluations(filtered);
};

/* ===========================================================
    PREGUNTAS
=========================================================== */

export const addQuestionToEvaluation = (evalId, question) => {
  const list = getEvaluations();
  const exam = list.find((e) => e.id == evalId);

  if (exam) {
    exam.questions.push(question);
    saveEvaluations(list);
  }
};

export const updateQuestion = (evalId, questionId, data) => {
  const list = getEvaluations();
  const exam = list.find((e) => e.id == evalId);

  if (exam) {
    const idx = exam.questions.findIndex((q) => q.id == questionId);
    if (idx !== -1) {
      exam.questions[idx] = { ...exam.questions[idx], ...data };
      saveEvaluations(list);
    }
  }
};

export const deleteQuestion = (evalId, questionId) => {
  const list = getEvaluations();
  const exam = list.find((e) => e.id == evalId);

  if (exam) {
    exam.questions = exam.questions.filter((q) => q.id != questionId);
    saveEvaluations(list);
  }
};

/* ===========================================================
    EXPORT COMPATIBLE (soluciona tu error)
=========================================================== */

export const evaluations = getEvaluations();
