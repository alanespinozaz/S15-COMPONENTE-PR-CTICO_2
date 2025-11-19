import Navbar from "../components/Navbar";
import { getUser } from "../data/auth";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = getUser();

  if (!user) return <h2 className="text-center mt-10">No autenticado</h2>;

  return (
    <>
      <Navbar />

      <div className="max-w-3xl mx-auto mt-10">
        <h2 className="text-3xl font-bold text-primary">
          Bienvenido, {user.name}
        </h2>

        <p className="mt-2 text-slate-600 text-lg">
          Rol: <strong>{user.role.toUpperCase()}</strong>
        </p>

        <div className="mt-8 grid gap-4">

          {/* ======================== ESTUDIANTE ======================== */}
          {user.role === "estudiante" && (
            <>
              {/* Cursos */}
              <button
                onClick={() => navigate("/student/courses")}
                className="btn-primary"
              >
                📘 Ver Cursos
              </button>

              {/* Notas */}
              <button
                onClick={() => navigate("/student/grades")}
                className="btn-primary"
              >
                📝 Mis Calificaciones
              </button>

              {/* Biblioteca */}
              <button
                onClick={() => navigate("/student/library")}
                className="btn-primary"
              >
                📚 Biblioteca de Enfermería
              </button>

              {/* Casos clínicos */}
              <button
                onClick={() => navigate("/student/cases")}
                className="btn-primary"
              >
                🩺 Casos Clínicos
              </button>

              {/* Evaluaciones */}
              <button
                onClick={() => navigate("/student/evaluations")}
                className="btn-primary"
              >
                📝 Evaluaciones y Exámenes
              </button>

              {/* Progreso */}
              <button
                onClick={() => navigate("/student/progress")}
                className="btn-primary"
              >
                📊 Mi Progreso Académico
              </button>

              {/* Satisfacción (Likert) */}
              <button
                onClick={() => navigate("/student/satisfaction")}
                className="btn-primary"
              >
                💬 Encuesta de Satisfacción (Likert)
              </button>

              {/* Evaluación SUS */}
              <button
                onClick={() => navigate("/student/sus")}
                className="btn-primary"
              >
                ⭐ Evaluación SUS (Usabilidad)
              </button>

              {/* Enviar feedback al docente */}
              <button
                onClick={() => navigate("/student/feedback")}
                className="btn-primary"
              >
                📩 Enviar Retroalimentación al Docente
              </button>
            </>
          )}

          {/* ======================== DOCENTE ======================== */}
          {user.role === "docente" && (
            <>
              {/* Gestión de cursos */}
              <button
                onClick={() => navigate("/teacher/courses")}
                className="btn-primary"
              >
                📚 Gestionar Cursos
              </button>

              {/* Crear curso */}
              <button
                onClick={() => navigate("/teacher/create")}
                className="btn-primary"
              >
                ➕ Crear Nuevo Curso
              </button>

              {/* Ver retroalimentación de estudiantes */}
              <button
                onClick={() => navigate("/teacher/feedback")}
                className="btn-primary"
              >
                📩 Retroalimentación de Estudiantes
              </button>

              {/* Resultados Likert */}
              <button
                onClick={() => navigate("/teacher/satisfaction")}
                className="btn-primary"
              >
                💬 Resultados de Satisfacción
              </button>

              {/* Resultados SUS */}
              <button
                onClick={() => navigate("/teacher/sus")}
                className="btn-primary"
              >
                ⭐ Resultados SUS (Usabilidad)
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
}
