// Estructura: lista de encuestas completadas
// { answers: [1-5], date: "...", student: "..." }

export const getSatisfaction = () => {
  return JSON.parse(localStorage.getItem("satisfaction")) || [];
};

export const saveSatisfaction = (data) => {
  localStorage.setItem("satisfaction", JSON.stringify(data));
};

export const addSatisfactionSurvey = (studentName, answers) => {
  const data = getSatisfaction();

  data.push({
    student: studentName,
    answers,
    date: new Date().toLocaleString(),
  });

  saveSatisfaction(data);
};
