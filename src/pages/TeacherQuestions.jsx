import Navbar from "../components/Navbar";
import { useParams } from "react-router-dom";
import { evaluations } from "../data/evaluations";
import { useState } from "react";

export default function TeacherQuestions() {
  const { id } = useParams();
  const evaluation = evaluations.find((ev) => ev.id == id);

  const [question, setQuestion] = useState("");
  const [opt1, setOpt1] = useState("");
  const [opt2, setOpt2] = useState("");
  const [opt3, setOpt3] = useState("");
  const [opt4, setOpt4] = useState("");
  const [correct, setCorrect] = useState(0);

  const add = () => {
    if (!question || !opt1 || !opt2 || !opt3 || !opt4)
      return alert("Completa todas las opciones");

    evaluation.questions.push({
      q: question,
      options: [opt1, opt2, opt3, opt4],
      correct: Number(correct)
    });

    alert("Pregunta agregada");
    setQuestion("");
    setOpt1("");
    setOpt2("");
    setOpt3("");
    setOpt4("");
    setCorrect(0);
  };

  return (
    <>
      <Navbar />

      <div className="max-w-4xl mx-auto mt-10">
        <h2 className="text-3xl font-bold text-primary">
          Preguntas: {evaluation.title}
        </h2>

        <div className="card mt-6">
          <h3 className="font-bold text-xl mb-3">Agregar Pregunta</h3>

          <input
            className="input mb-3"
            placeholder="Pregunta"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />

          <input
            className="input mb-2"
            placeholder="Opción 1"
            value={opt1}
            onChange={(e) => setOpt1(e.target.value)}
          />
          <input
            className="input mb-2"
            placeholder="Opción 2"
            value={opt2}
            onChange={(e) => setOpt2(e.target.value)}
          />
          <input
            className="input mb-2"
            placeholder="Opción 3"
            value={opt3}
            onChange={(e) => setOpt3(e.target.value)}
          />
          <input
            className="input mb-4"
            placeholder="Opción 4"
            value={opt4}
            onChange={(e) => setOpt4(e.target.value)}
          />

          <label className="font-semibold text-sm">Respuesta Correcta</label>
          <select
            className="input mb-3"
            value={correct}
            onChange={(e) => setCorrect(e.target.value)}
          >
            <option value={0}>Opción 1</option>
            <option value={1}>Opción 2</option>
            <option value={2}>Opción 3</option>
            <option value={3}>Opción 4</option>
          </select>

          <button className="btn-primary w-full" onClick={add}>
            ➕ Agregar Pregunta
          </button>
        </div>

        <h3 className="text-2xl mt-10 font-bold">Preguntas Registradas</h3>

        <div className="grid gap-4 mt-4">
          {evaluation.questions.map((q, i) => (
            <div key={i} className="card">
              <p className="font-semibold">❓ {q.q}</p>

              <ul className="list-disc ml-6 mt-2 text-slate-700">
                {q.options.map((o, idx) => (
                  <li key={idx} className={idx === q.correct ? "text-primary font-bold" : ""}>
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </>
  );
}
