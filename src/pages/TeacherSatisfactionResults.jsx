import Navbar from "../components/Navbar";
import { getSatisfaction } from "../data/satisfaction";

export default function TeacherSatisfactionResults() {
  const data = getSatisfaction();

  const totalSurveys = data.length;

  // Calcular promedios por pregunta
  const averages = Array(10).fill(0);

  data.forEach((survey) => {
    survey.answers.forEach((ans, idx) => {
      averages[idx] += ans;
    });
  });

  const avg = averages.map((a) =>
    totalSurveys > 0 ? (a / totalSurveys).toFixed(2) : "-"
  );

  const globalAverage =
    totalSurveys > 0
      ? (
          averages.reduce((a, b) => a + b, 0) /
          (totalSurveys * 10)
        ).toFixed(2)
      : "-";

  const questions = [
    "Facilidad de uso",
    "Navegación",
    "Utilidad del material",
    "Actividades clínicas",
    "Aprendizaje general",
    "Interfaz",
    "Exámenes",
    "Casos clínicos",
    "Rendimiento del sistema",
    "Satisfacción general"
  ];

  return (
    <>
      <Navbar />

      <div className="max-w-4xl mx-auto mt-10">
        <h2 className="text-3xl font-bold text-primary mb-4">
          Resultados de satisfacción estudiantil
        </h2>

        <p className="text-slate-600 mb-6">
          Total de encuestas completadas: <strong>{totalSurveys}</strong>
        </p>

        <div className="card mb-8">
          <h3 className="text-xl font-semibold text-primary">
            Promedio general del sistema
          </h3>
          <p className="text-3xl mt-3 font-bold text-dark">
            {globalAverage}
          </p>
        </div>

        <h3 className="text-xl font-semibold text-primary mb-4">
          Promedios por pregunta
        </h3>

        <div className="space-y-4">
          {questions.map((q, idx) => (
            <div key={idx} className="card">
              <p className="font-semibold">{q}</p>
              <p className="text-primary text-xl mt-2">{avg[idx]}</p>
            </div>
          ))}
        </div>

        {/* Lista de estudiantes */}
        <h3 className="text-xl font-semibold text-primary mt-10 mb-4">
          Estudiantes que respondieron
        </h3>

        {data.length === 0 ? (
          <p className="text-slate-500">Nadie ha respondido aún.</p>
        ) : (
          <ul className="list-disc pl-6 text-slate-700">
            {data.map((s, i) => (
              <li key={i}>
                {s.student} — {s.date}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
