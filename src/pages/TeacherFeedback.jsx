import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getCourses } from "../data/courses";
import { getFeedback } from "../data/feedback";
import { getUser } from "../data/auth";

export default function TeacherFeedback() {
  const { id } = useParams(); // puede venir vacío
  const nav = useNavigate();
  const user = getUser();

  const courses = getCourses().filter(c => c.teacher === user.name);
  const feedback = getFeedback();

  if (!id) {
    // =================== VISTA GENERAL ===================
    return (
      <>
        <Navbar />
        <div className="max-w-4xl mx-auto mt-10">
          <h2 className="text-2xl font-bold text-primary mb-4">
            Retroalimentación de Estudiantes
          </h2>

          <p className="text-slate-600 mb-4">
            Selecciona un curso para ver la retroalimentación recibida.
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            {courses.map(c => (
              <div key={c.id} className="card">
                <h3 className="font-semibold text-primary text-lg">{c.title}</h3>

                <button
                  className="btn-primary mt-3"
                  onClick={() => nav(`/teacher/feedback/${c.id}`)}
                >
                  Ver Feedback
                </button>

                <button
                  className="bg-primaryLight mt-2 text-dark px-3 py-1 rounded-lg font-semibold"
                  onClick={() => nav(`/teacher/feedback/write/${c.id}`)}
                >
                  Escribir Retroalimentación
                </button>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }

  // =================== VISTA DETALLADA DE UN CURSO ===================
  const course = courses.find(c => c.id == id);
  const courseFeedback = feedback[id] || [];

  return (
    <>
      <Navbar />
      <div className="max-w-3xl mx-auto mt-10">
        <h2 className="text-2xl font-bold text-primary">
          Feedback recibido — {course?.title}
        </h2>

        {courseFeedback.length === 0 && (
          <p className="mt-4 text-slate-600">
            Aún no hay retroalimentación de estudiantes.
          </p>
        )}

        <div className="mt-6 space-y-4">
          {courseFeedback.map((f, i) => (
            <div key={i} className="card bg-slate-50">
              <p className="text-slate-700">{f.message}</p>
              <p className="text-sm text-slate-500 mt-2">Fecha: {f.date}</p>
            </div>
          ))}
        </div>

        <button
          className="btn-primary mt-6"
          onClick={() => nav(`/teacher/feedback/write/${id}`)}
        >
          Escribir Retroalimentación
        </button>
      </div>
    </>
  );
}
