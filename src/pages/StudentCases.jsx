import Navbar from "../components/Navbar";
import { getCases } from "../data/cases";
import { useNavigate } from "react-router-dom";

export default function StudentCases() {
  const cases = getCases();
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div className="max-w-4xl mx-auto mt-8">
        <h2 className="text-2xl font-bold text-primary mb-6">
          Casos clínicos interactivos
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {cases.map((c) => (
            <div
              key={c.id}
              className="card cursor-pointer hover:shadow-xl transition"
              onClick={() => navigate(`/student/case/${c.id}`)}
            >
              <h3 className="text-lg font-semibold text-primary">{c.title}</h3>
              <p className="text-slate-600 mt-1">{c.description}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
