import Navbar from "../components/Navbar";
import { getExams, getGrades } from "../data/examData";
import { useNavigate } from "react-router-dom";

export default function StudentEvaluations() {
  const exams = getExams();
  const grades = getGrades();
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto mt-10">
        <h2 className="text-2xl font-bold text-primary mb-6">
          Evaluaciones disponibles
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {exams.map((exam) => (
            <div key={exam.id} className="card">
              <h3 className="text-lg font-semibold text-primary">
                {exam.title}
              </h3>
              <p className="text-slate-600 mt-1">{exam.description}</p>

              <p className="mt-2 text-sm">
                Tipo: <strong>{exam.type}</strong>
              </p>

              {grades[exam.id] !== undefined && (
                <p className="mt-2 text-green-600 font-semibold">
                  Tu calificación: {grades[exam.id]} /{" "}
                  {exam.type === "teorico"
                    ? exam.questions.length
                    : exam.scenarios.length}
                </p>
              )}

              <button
                className="btn-primary mt-4"
                onClick={() =>
                  navigate(
                    exam.type === "teorico"
                      ? `/student/exam/${exam.id}`
                      : `/student/exam-scenario/${exam.id}`
                  )
                }
              >
                Realizar evaluación
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
