import { getCourses } from "../data/courses";
import Navbar from "../components/Navbar";

export default function StudentGrades() {
  const courses = getCourses();

  return (
    <>
      <Navbar />

      <div className="max-w-3xl mx-auto mt-10">
        <h2 className="text-2xl font-bold text-primary mb-6">
          Mis Calificaciones
        </h2>

        <div className="grid gap-6">
          {courses.map((c) => (
            <div key={c.id} className="card">
              <h3 className="text-lg font-semibold text-primary">
                {c.title}
              </h3>
              <p className="text-slate-700 mt-2 text-lg">
                Nota:{" "}
                <strong className="text-dark">
                  {c.grades?.student ?? "—"}
                </strong>
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
