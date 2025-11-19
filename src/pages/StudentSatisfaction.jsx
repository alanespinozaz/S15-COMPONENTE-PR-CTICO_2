import Navbar from "../components/Navbar";
import { addSatisfactionSurvey } from "../data/satisfaction";
import { getUser } from "../data/auth";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function StudentSatisfaction() {
  const navigate = useNavigate();
  const user = getUser();

  const questions = [
    "El sistema es fácil de usar.",
    "La navegación es clara y comprensible.",
    "Los materiales educativos son útiles.",
    "Las actividades clínicas ayudan a desarrollar mis habilidades.",
    "La plataforma mejora mi aprendizaje.",
    "La interfaz es agradable y accesible.",
    "Los exámenes son adecuados para mi nivel.",
    "Los casos clínicos son relevantes.",
    "El sistema responde rápidamente.",
    "Estoy satisfecho/a con la plataforma en general."
  ];

  // Estados para las 10 preguntas
  const [answers, setAnswers] = useState(Array(10).fill(0));

  const setAnswer = (qIndex, value) => {
    const updated = [...answers];
    updated[qIndex] = value;
    setAnswers(updated);
  };

  const handleSubmit = () => {
    if (answers.includes(0)) {
      alert("Por favor responde todas las preguntas");
      return;
    }

    addSatisfactionSurvey(user.name, answers);
    alert("Gracias por completar la encuesta");
    navigate("/student/dashboard");
  };

  return (
    <>
      <Navbar />

      <div className="max-w-4xl mx-auto mt-10">
        <h2 className="text-3xl font-bold text-primary mb-4">
          Encuesta de satisfacción
        </h2>

        <p className="text-slate-600 mb-6">
          Evalúa tu experiencia en la plataforma usando una escala del 1 al 5.
        </p>

        <div className="space-y-6">
          {questions.map((q, idx) => (
            <div key={idx} className="card">
              <p className="font-semibold text-slate-800 mb-3">{q}</p>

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
        </div>

        <button className="btn-primary mt-8" onClick={handleSubmit}>
          Enviar encuesta
        </button>
      </div>
    </>
  );
}
