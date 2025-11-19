import Navbar from "../components/Navbar";
import { getExams, saveExamGrade } from "../data/examData";
import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function StudentExam() {
  const { id } = useParams();
  const navigate = useNavigate();
  const exam = getExams().find((e) => e.id === Number(id));

  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);

  const question = exam.questions[step];

  const handleAnswer = (i) => {
    if (i === question.correct) {
      setScore(score + 1);
      alert("✔ Respuesta correcta");
    } else {
      alert("✘ Incorrecto");
    }

    if (step + 1 < exam.questions.length) {
      setStep(step + 1);
    } else {
      saveExamGrade(exam.id, score + 1);
      alert(`Evaluación finalizada. Puntaje: ${score + 1}/${exam.questions.length}`);
      navigate("/student/evaluations");
    }
  };

  return (
    <>
      <Navbar />

      <div className="max-w-3xl mx-auto mt-10">
        <h2 className="text-2xl font-bold text-primary mb-5">
          {exam.title}
        </h2>

        <p className="text-lg">{question.q}</p>

        <div className="grid gap-3 mt-6">
          {question.options.map((opt, idx) => (
            <button
              key={idx}
              className="bg-primaryLight text-dark px-4 py-2 rounded-lg hover:bg-primary transition"
              onClick={() => handleAnswer(idx)}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
