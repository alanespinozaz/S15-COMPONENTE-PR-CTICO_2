import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

import { getCases, saveCases } from "../data/cases";

export default function TeacherCaseQuestions() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [caseData, setCaseData] = useState(null);

  useEffect(() => {
    const found = getCases().find((c) => c.id == id);
    if (!found) {
      alert("El caso no existe");
      return navigate("/teacher/cases");
    }
    setCaseData(found);
  }, [id]);

  const addQuestion = () => {
    const newQuestion = {
      q: "",
      options: ["", "", "", ""],
      correct: 0,
    };

    const updated = getCases().map((c) =>
      c.id == id
        ? { ...c, questions: [...c.questions, newQuestion] }
        : c
    );

    saveCases(updated);

    setCaseData(updated.find((c) => c.id == id));
  };

  const updateQuestionText = (qIndex, value) => {
    const updated = getCases().map((c) =>
      c.id == id
        ? {
            ...c,
            questions: c.questions.map((q, i) =>
              i === qIndex ? { ...q, q: value } : q
            ),
          }
        : c
    );

    saveCases(updated);
    setCaseData(updated.find((c) => c.id == id));
  };

  const updateOption = (qIndex, optIndex, value) => {
    const updated = getCases().map((c) =>
      c.id == id
        ? {
            ...c,
            questions: c.questions.map((q, i) =>
              i === qIndex
                ? {
                    ...q,
                    options: q.options.map((op, oi) =>
                      oi === optIndex ? value : op
                    ),
                  }
                : q
            ),
          }
        : c
    );

    saveCases(updated);
    setCaseData(updated.find((c) => c.id == id));
  };

  const updateCorrect = (qIndex, correctIndex) => {
    const updated = getCases().map((c) =>
      c.id == id
        ? {
            ...c,
            questions: c.questions.map((q, i) =>
              i === qIndex ? { ...q, correct: correctIndex } : q
            ),
          }
        : c
    );

    saveCases(updated);
    setCaseData(updated.find((c) => c.id == id));
  };

  if (!caseData) return null;

  return (
    <>
      <Navbar />

      <div className="max-w-3xl mx-auto mt-10">
        <h2 className="text-3xl font-bold text-primary mb-6">
          🧠 Preguntas del Caso Clínico
        </h2>

        <h3 className="text-xl font-semibold mb-4">{caseData.title}</h3>

        {caseData.questions.map((q, qIndex) => (
          <div key={qIndex} className="card mb-6">
            <input
              className="input mb-3"
              placeholder="Pregunta"
              value={q.q}
              onChange={(e) => updateQuestionText(qIndex, e.target.value)}
            />

            {q.options.map((op, optIndex) => (
              <input
                key={optIndex}
                className="input mb-2"
                placeholder={`Opción ${optIndex + 1}`}
                value={op}
                onChange={(e) =>
                  updateOption(qIndex, optIndex, e.target.value)
                }
              />
            ))}

            <label className="block mt-2 font-semibold">Respuesta correcta:</label>
            <select
              className="input"
              value={q.correct}
              onChange={(e) => updateCorrect(qIndex, Number(e.target.value))}
            >
              {q.options.map((_, i) => (
                <option key={i} value={i}>
                  Opción {i + 1}
                </option>
              ))}
            </select>
          </div>
        ))}

        <button className="btn-primary" onClick={addQuestion}>
          ➕ Añadir nueva pregunta
        </button>

        <button
          className="btn-secondary mt-4"
          onClick={() => navigate("/teacher/cases")}
        >
          ⬅ Volver
        </button>
      </div>
    </>
  );
}
