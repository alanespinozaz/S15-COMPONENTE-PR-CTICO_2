import { getCourses, saveCourses } from "../data/courses";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { getUser } from "../data/auth";

export default function TeacherCourses() {
  const navigate = useNavigate();
  const user = getUser();
  const allCourses = getCourses();

  // Mostrar solo cursos del docente logueado
  const courses = allCourses.filter((c) => c.teacher === user.name);

  const deleteCourse = (id) => {
    const updated = allCourses.filter((c) => c.id !== id);
    saveCourses(updated);
    alert("Curso eliminado");
    window.location.reload();
  };

  return (
    <>
      <Navbar />

      <div className="max-w-4xl mx-auto mt-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-primary">Mis Cursos (Docente)</h2>

          <button
            className="btn-primary"
            onClick={() => navigate("/teacher/create")}
          >
            + Crear Curso
          </button>
        </div>

        {courses.length === 0 && (
          <p className="text-slate-600">
            No has creado cursos todavía. Usa el botón "Crear Curso".
          </p>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          {courses.map((c) => (
            <div key={c.id} className="card">
              <h3 className="text-lg font-semibold text-primary">{c.title}</h3>
              <p className="text-slate-600">{c.description}</p>

              <div className="flex flex-wrap gap-3 mt-4">
                <button
                  className="bg-primaryLight text-dark px-3 py-1 rounded-lg font-semibold"
                  onClick={() => navigate(`/teacher/edit/${c.id}`)}
                >
                  Editar
                </button>

                <button
                  className="bg-primaryLight text-dark px-3 py-1 rounded-lg font-semibold"
                  onClick={() => navigate(`/teacher/upload/${c.id}`)}
                >
                  Materiales
                </button>

                <button
                  className="bg-blue-500 text-white px-3 py-1 rounded-lg"
                  onClick={() => navigate(`/teacher/feedback/${c.id}`)}
                >
                  Feedback
                </button>

                <button
                  className="bg-red-500 text-white px-3 py-1 rounded-lg"
                  onClick={() => deleteCourse(c.id)}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
