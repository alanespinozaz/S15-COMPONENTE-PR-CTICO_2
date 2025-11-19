import Navbar from "../components/Navbar";
import { getCases } from "../data/cases";
import { useParams, useNavigate } from "react-router-dom";

export default function StudentCaseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const caseData = getCases().find((c) => c.id === Number(id));

  if (!caseData) {
    return <h2 className="mt-10 text-center">Caso no encontrado</h2>;
  }

  return (
    <>
      <Navbar />

      <div className="max-w-3xl mx-auto mt-8">
        <h2 className="text-3xl font-bold text-primary">{caseData.title}</h2>

        <p className="mt-4 text-lg text-slate-700">{caseData.scenario}</p>

        <button
          className="btn-primary mt-6 w-auto"
          onClick={() => navigate(`/student/case/${id}/quiz`)}
        >
          Iniciar actividad clínica
        </button>

        <button
          className="mt-3 w-auto bg-slate-300 px-3 py-2 rounded-lg"
          onClick={() => navigate("/student/cases")}
        >
          Volver
        </button>
      </div>
    </>
  );
}
