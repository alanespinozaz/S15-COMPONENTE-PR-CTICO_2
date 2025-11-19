import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

import { getCases, saveCases } from "../data/cases";

export default function TeacherEditCase() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [scenario, setScenario] = useState("");

  useEffect(() => {
    const cases = getCases();
    const caseData = cases.find((c) => c.id == id);

    if (!caseData) {
      alert("El caso no existe");
      return navigate("/teacher/cases");
    }

    setTitle(caseData.title);
    setDescription(caseData.description);
    setScenario(caseData.scenario);
  }, [id]);

  const handleSave = () => {
    const cases = getCases();

    const updated = cases.map((c) =>
      c.id == id
        ? {
            ...c,
            title,
            description,
            scenario,
          }
        : c
    );

    saveCases(updated);
    alert("Caso clínico actualizado correctamente");
    navigate("/teacher/cases");
  };

  return (
    <>
      <Navbar />

      <div className="max-w-3xl mx-auto mt-10">
        <h2 className="text-3xl font-bold text-primary mb-6">
          ✏️ Editar Caso Clínico
        </h2>

        <input
          className="input mb-4"
          placeholder="Título del caso"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="input mb-4"
          placeholder="Descripción breve"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <textarea
          className="input mb-4"
          placeholder="Escenario clínico"
          value={scenario}
          onChange={(e) => setScenario(e.target.value)}
        />

        <button className="btn-primary" onClick={handleSave}>
          Guardar Cambios
        </button>
      </div>
    </>
  );
}
