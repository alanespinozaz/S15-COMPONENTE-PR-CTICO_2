import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { getCourses } from "../data/courses";
import { saveEvaluations, getEvaluations } from "../data/evaluations";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function TeacherCreateEvaluation() {
  const [courses, setCourses] = useState([]);
  const [title, setTitle] = useState("");
  const [courseId, setCourseId] = useState("");
  const [params] = useSearchParams();
  const nav = useNavigate();

  // Cargar cursos
  useEffect(() => {
    const list = getCourses();
    setCourses(list);

    // Si viene desde "?course=ID"
    const c = params.get("course");
    if (c) setCourseId(c);
  }, []);

  const createEvaluation = () => {
    if (!title || !courseId) {
      return alert("Debe completar todos los campos");
    }

    const evals = getEvaluations();
    evals.push({
      id: Date.now(),
      title,
      courseId,
      questions: []
    });

    saveEvaluations(evals);

    alert("Evaluación creada correctamente");
    nav("/teacher/evaluations");
  };

  return (
    <>
      <Navbar />

      <div className="max-w-2xl mx-auto mt-10 card">
        <h2 className="text-2xl font-bold text-primary mb-4">
          Crear Nueva Evaluación
        </h2>

        {/* Selección de curso */}
        <label className="font-semibold">Curso</label>
        <select
          className="input"
          value={courseId}
          onChange={(e) => setCourseId(e.target.value)}
        >
          <option value="">Seleccione un curso</option>
          {courses.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title}
            </option>
          ))}
        </select>

        {/* Título de evaluación */}
        <label className="font-semibold mt-3">Título de la evaluación</label>
        <input
          className="input"
          placeholder="Ej. Examen Unidad 1"
          onChange={(e) => setTitle(e.target.value)}
        />

        <button className="btn-primary mt-4" onClick={createEvaluation}>
          Crear Evaluación
        </button>
      </div>
    </>
  );
}
