import { useParams, useNavigate } from "react-router-dom";
import { getCourses } from "../data/courses";
import Navbar from "../components/Navbar";

export default function StudentCourseView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = getCourses().find((c) => c.id === Number(id));

  if (!course) return <h2 className="mt-10 text-center">Curso no encontrado</h2>;

  return (
    <>
      <Navbar />

      <div className="max-w-3xl mx-auto mt-8">
        <h2 className="text-3xl font-bold text-primary">{course.title}</h2>
        <p className="text-slate-600 mt-2">{course.description}</p>

        <h3 className="mt-6 text-xl font-semibold">Materiales:</h3>

        <ul className="list-disc pl-6 mt-3">
          {course.materials.length > 0 ? (
            course.materials.map((m, i) => (
              <li key={i} className="text-slate-700">
                {m}
              </li>
            ))
          ) : (
            <p className="text-slate-500">No hay materiales aún.</p>
          )}
        </ul>

        <button
          onClick={() => navigate("/student/courses")}
          className="btn-primary mt-6"
        >
          Volver
        </button>
      </div>
    </>
  );
}
