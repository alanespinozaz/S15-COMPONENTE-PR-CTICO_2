export const getSUS = () => {
  return JSON.parse(localStorage.getItem("sus")) || [];
};

export const saveSUS = (data) => {
  localStorage.setItem("sus", JSON.stringify(data));
};

export const addSUSResult = (student, answers) => {
  // SUS Fórmula:
  // Ítems impares → (score - 1)
  // Ítems pares   → (5 - score)
  // Sumatoria × 2.5

  let total = 0;

  answers.forEach((score, index) => {
    if ((index + 1) % 2 === 1) {
      total += score - 1;      // impares
    } else {
      total += 5 - score;      // pares
    }
  });

  const susScore = (total * 2.5).toFixed(2);

  const data = getSUS();
  data.push({
    student,
    answers,
    score: susScore,
    date: new Date().toLocaleString()
  });

  saveSUS(data);
};
