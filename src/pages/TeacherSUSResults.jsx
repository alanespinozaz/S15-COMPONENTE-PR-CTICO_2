import Navbar from "../components/Navbar";
import { getSUS } from "../data/sus";

export default function TeacherSUSResults() {
  const data = getSUS();

  const total = data.length;
  const average =
    total > 0
      ? (data.reduce((sum, s) => sum + parseFloat(s.score), 0) / total).toFixed(2)
      : "-";

  return (
    <>
      <Navbar />

      <div className="max-w-4xl mx-auto mt-10">

        <h2 className="text-3xl font-bold text-primary mb-6">
          Resultados de Usabilidad (SUS)
        </h2>

        <div className="card mb-6">
          <h3 className="text-xl font-semibold text-primary">
            Puntaje promedio del sistema
          </h3>
          <p className="text-3xl font-bold mt-3">{average}</p>
        </div>

        <h3 className="text-xl font-semibold text-primary mb-4">Resultados individuales</h3>

        {data.length === 0 ? (
          <p className="text-slate-600">No hay evaluaciones aún.</p>
        ) : (
          <div className="space-y-4">
            {data.map((item, i) => (
              <div className="card" key={i}>
                <p><strong>Estudiante:</strong> {item.student}</p>
                <p><strong>Puntaje SUS:</strong> {item.score}</p>
                <p><strong>Fecha:</strong> {item.date}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
