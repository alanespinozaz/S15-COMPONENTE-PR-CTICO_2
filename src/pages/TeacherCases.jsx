import Navbar from "../components/Navbar";
import { getCases } from "../data/cases";
import { useNavigate } from "react-router-dom";

export default function TeacherCases() {
  const navigate = useNavigate();
  const cases = getCases();

  return (
    <>
      <Navbar />

      <div className="max-w-4xl mx-auto mt-10">
        <h2 className="text-3xl font-bold text-primary mb-6">
          🩺 Gestión de Casos Clínicos
        </h2>

        <button
          onClick={() => navigate("/teacher/cases/create")}
          className="btn-primary mb-6"
        >
          ➕ Crear Nuevo Caso Clínico
        </button>

        <div className="grid gap-4">
          {cases.length === 0 && (
            <p className="text-slate-600">No hay casos registrados.</p>
          )}

          {cases.map((c) => (
            <div key={c.id} className="card">
              <h3 className="text-xl font-semibold">{c.title}</h3>
              <p className="text-slate-600">{c.description}</p>

              <div className="mt-3 flex gap-3">
                <button
                  className="btn-secondary"
                  onClick={() => navigate(`/teacher/cases/edit/${c.id}`)}
                >
                  ✏️ Editar
                </button>

                <button
                  className="btn-secondary"
                  onClick={() => navigate(`/teacher/cases/questions/${c.id}`)}
                >
                  ❓ Preguntas
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
