import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

import { getCases, saveCases } from "../data/cases";

export default function TeacherCreateCase() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [scenario, setScenario] = useState("");

  const handleSave = () => {
    const cases = getCases();

    const newCase = {
      id: Date.now(),
      title,
      description,
      scenario,
      questions: []
    };

    saveCases([...cases, newCase]);

    alert("Caso clínico creado correctamente");
    navigate("/teacher/cases");
  };

  return (
    <>
      <Navbar />

      <div className="max-w-3xl mx-auto mt-10">
        <h2 className="text-3xl font-bold text-primary mb-6">
          ➕ Crear Caso Clínico
        </h2>

        <input
          className="input mb-4"
          placeholder="Título del caso"
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="input mb-4"
          placeholder="Descripción breve"
          onChange={(e) => setDescription(e.target.value)}
        />

        <textarea
          className="input mb-4"
          placeholder="Escenario clínico detallado"
          onChange={(e) => setScenario(e.target.value)}
        />

        <button className="btn-primary" onClick={handleSave}>
          Guardar Caso Clínico
        </button>
      </div>
    </>
  );
}
