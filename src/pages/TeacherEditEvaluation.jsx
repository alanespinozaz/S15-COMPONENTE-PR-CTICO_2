import Navbar from "../components/Navbar";
import { useParams, useNavigate } from "react-router-dom";
import { evaluations } from "../data/evaluations";
import { courses } from "../data/courses";
import { useState } from "react";

export default function TeacherEditEvaluation() {
  const { id } = useParams();
  const nav = useNavigate();

  const evaluation = evaluations.find((ev) => ev.id == id);

  const [title, setTitle] = useState(evaluation.title);
  const [type, setType] = useState(evaluation.type);

  const save = () => {
    evaluation.title = title;
    evaluation.type = type;

    alert("Evaluación actualizada");
    nav("/teacher/evaluations");
  };

  return (
    <>
      <Navbar />

      <div className="max-w-3xl mx-auto mt-10 card">
        <h2 className="text-2xl font-bold text-primary mb-4">
          Editar Evaluación
        </h2>

        <label className="font-semibold">Título</label>
        <input
          className="input mb-3"
          defaultValue={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label className="font-semibold">Tipo</label>
        <select
          className="input mb-3"
          defaultValue={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="teorico">Examen Teórico</option>
          <option value="escenario">Examen por Escenario Clínico</option>
        </select>

        <button className="btn-primary w-full" onClick={save}>
          Guardar Cambios
        </button>
      </div>
    </>
  );
}
