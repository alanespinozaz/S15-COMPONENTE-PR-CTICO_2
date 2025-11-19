import Navbar from "../components/Navbar";
import { calculateProgress } from "../data/progress";

export default function StudentProgress() {
  const progress = calculateProgress();

  const Bar = ({ value }) => (
    <div className="w-full bg-slate-300 rounded-lg h-4">
      <div
        className="bg-primary h-4 rounded-lg transition-all"
        style={{ width: `${value}%` }}
      ></div>
    </div>
  );

  return (
    <>
      <Navbar />

      <div className="max-w-3xl mx-auto mt-10">
        <h2 className="text-3xl font-bold text-primary mb-4">
          Mi progreso académico
        </h2>

        {/* Cursos */}
        <div className="card mb-6">
          <h3 className="text-lg font-semibold text-primary">
            Progreso en cursos
          </h3>
          <p className="mt-2">Completado: {progress.coursesPercent}%</p>
          <Bar value={progress.coursesPercent} />
        </div>

        {/* Casos clínicos */}
        <div className="card mb-6">
          <h3 className="text-lg font-semibold text-primary">
            Casos clínicos interactivos
          </h3>
          <p className="mt-2">Completado: {progress.casesPercent}%</p>
          <Bar value={progress.casesPercent} />
        </div>

        {/* Exámenes */}
        <div className="card mb-6">
          <h3 className="text-lg font-semibold text-primary">
            Evaluaciones realizadas
          </h3>
          <p className="mt-2">Realizado: {progress.examsPercent}%</p>
          <Bar value={progress.examsPercent} />
        </div>

        {/* Nota general */}
        <div className="card mb-6">
          <h3 className="text-lg font-semibold text-primary">
            Nota promedio
          </h3>
          <p className="mt-2 text-2xl font-bold text-dark">
            {progress.averageGrade}
          </p>
        </div>
      </div>
    </>
  );
}
