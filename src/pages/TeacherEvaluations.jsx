import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getCourses } from "../data/courses";
import { useNavigate } from "react-router-dom";

export default function TeacherEvaluations() {
  const [courseList, setCourseList] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setCourseList(getCourses());
  }, []);

  return (
    <>
      <Navbar />

      <div className="max-w-4xl mx-auto mt-10">
        <h2 className="text-3xl font-bold text-primary mb-6">
          📝 Evaluaciones por Curso
        </h2>

        {courseList.length === 0 ? (
          <p className="text-center text-slate-600">No hay cursos creados.</p>
        ) : (
          <div className="grid gap-4">
            {courseList.map((c) => (
              <div key={c.id} className="card">
                <h3 className="font-semibold text-lg">{c.title}</h3>
                <p className="text-slate-600 mb-3">{c.description}</p>

                <button
                  className="btn-primary"
                  onClick={() => navigate(`/teacher/evaluations/create?course=${c.id}`)}
                >
                  ➕ Crear Evaluación
                </button>

                <button
                  className="btn-secondary mt-2"
                  onClick={() => navigate(`/teacher/evaluations/questions/${c.id}`)}
                >
                  🧠 Ver / Editar Preguntas
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
