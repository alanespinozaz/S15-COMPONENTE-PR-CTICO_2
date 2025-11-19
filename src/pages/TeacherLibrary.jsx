import Navbar from "../components/Navbar";
import { library } from "../data/library";
import { courses } from "../data/courses";
import { useNavigate } from "react-router-dom";

export default function TeacherLibrary() {
  const nav = useNavigate();

  return (
    <>
      <Navbar />

      <div className="max-w-5xl mx-auto mt-10">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold text-primary">Biblioteca Docente</h2>

          <button
            className="btn-primary"
            onClick={() => nav("/teacher/library/upload")}
          >
            ➕ Subir Material
          </button>
        </div>

        <div className="grid gap-6 mt-6">
          {library.map((item) => (
            <div key={item.id} className="card">
              <h3 className="text-xl font-bold text-primary">{item.title}</h3>

              <p className="text-slate-600 mt-2">
                Curso:{" "}
                <strong>
                  {courses.find((c) => c.id === item.courseId)?.title}
                </strong>
              </p>

              <p className="mt-1">
                Tipo: <strong className="text-primary">{item.type}</strong>
              </p>

              <a
                href={item.url}
                target="_blank"
                className="btn-secondary mt-4 inline-block"
              >
                📎 Ver recurso
              </a>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
