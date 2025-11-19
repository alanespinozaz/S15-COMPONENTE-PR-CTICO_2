import Navbar from "../components/Navbar";
import { getUser } from "../data/auth";
import { addSUSResult } from "../data/sus";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function StudentSUS() {
  const user = getUser();
  const navigate = useNavigate();

  const questions = [
    "1. Me gustaría usar este sistema con frecuencia.",
    "2. El sistema es innecesariamente complejo.",
    "3. Creo que el sistema es fácil de usar.",
    "4. Necesitaría ayuda de alguien técnico para usarlo.",
    "5. Las funciones del sistema están bien integradas.",
    "6. Hay demasiada inconsistencia en el sistema.",
    "7. La mayoría de personas aprendería a usarlo muy rápido.",
    "8. El sistema es torpe de usar.",
    "9. Me siento muy seguro usando este sistema.",
    "10. Necesito aprender muchas cosas antes de usarlo."
  ];

  const [answers, setAnswers] = useState(Array(10).fill(0));

  const setAnswer = (index, value) => {
    const updated = [...answers];
    updated[index] = value;
    setAnswers(updated);
  };

  const handleSubmit = () => {
    if (answers.includes(0)) {
      alert("Responde todas las preguntas");
      return;
    }

    addSUSResult(user.name, answers);
    alert("Encuesta SUS enviada correctamente.");
    navigate("/student/dashboard");
  };

  return (
    <>
      <Navbar />

      <div className="max-w-4xl mx-auto mt-10">
        <h2 className="text-3xl font-bold text-primary mb-6">
          Evaluación de Usabilidad (SUS)
        </h2>

        <p className="text-slate-600 mb-8">
          Evalúa tu experiencia con una escala de 1 (muy en desacuerdo) a 5 (muy de acuerdo).
        </p>

        {questions.map((q, idx) => (
          <div className="card mb-6" key={idx}>
            <p className="font-semibold mb-3">{q}</p>

            <div className="flex gap-4">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  className={`px-4 py-2 rounded-lg border ${
                    answers[idx] === n
                      ? "bg-primary text-white"
                      : "bg-white text-slate-700"
                  }`}
                  onClick={() => setAnswer(idx, n)}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        ))}

        <button className="btn-primary mt-8" onClick={handleSubmit}>
          Enviar encuesta SUS
        </button>
      </div>
    </>
  );
}
