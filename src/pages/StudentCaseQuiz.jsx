import Navbar from "../components/Navbar";
import { getCases } from "../data/cases";
import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function StudentCaseQuiz() {
  const { id } = useParams();
  const navigate = useNavigate();
  const caseData = getCases().find((c) => c.id === Number(id));

  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);

  const question = caseData.questions[step];

  const handleAnswer = (index) => {
    if (index === question.correct) {
      setScore(score + 1);
      alert("Correcto ✔");
    } else {
      alert("Incorrecto ❌");
    }

    if (step + 1 < caseData.questions.length) {
      setStep(step + 1);
    } else {
      alert(`Actividad finalizada. Puntaje: ${score + 1}/${caseData.questions.length}`);
      navigate("/student/cases");
    }
  };

  return (
    <>
      <Navbar />

      <div className="max-w-3xl mx-auto mt-10">
        <h2 className="text-2xl font-bold text-primary mb-4">
          {caseData.title} · Pregunta {step + 1}
        </h2>

        <p className="text-lg mb-5">{question.q}</p>

        <div className="grid gap-3">
          {question.options.map((opt, i) => (
            <button
              key={i}
              className="bg-primaryLight text-dark px-4 py-2 rounded-lg hover:bg-primary transition"
              onClick={() => handleAnswer(i)}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
