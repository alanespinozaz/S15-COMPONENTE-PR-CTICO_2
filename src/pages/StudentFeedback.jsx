import Navbar from "../components/Navbar";
import { getCourses } from "../data/courses";
import { getFeedback } from "../data/feedback";

export default function StudentFeedback() {
  const courses = getCourses();
  const feedback = getFeedback();

  return (
    <>
      <Navbar />

      <div className="max-w-4xl mx-auto mt-10">
        <h2 className="text-2xl font-bold text-primary mb-6">
          Retroalimentación recibida
        </h2>

        {courses.map((c) => (
          <div key={c.id} className="card mb-6">
            <h3 className="text-lg font-semibold text-primary">
              {c.title}
            </h3>
            <p className="text-slate-600">{c.description}</p>

            <div className="mt-4">
              {!feedback[c.id] || feedback[c.id].length === 0 ? (
                <p className="text-slate-500">No hay retroalimentación aún.</p>
              ) : (
                <ul className="mt-3 space-y-3">
                  {feedback[c.id].map((fb, i) => (
                    <li
                      key={i}
                      className="bg-primaryLight/40 p-3 rounded-lg border border-slate-300"
                    >
                      <p className="font-semibold text-primary">{fb.teacher}</p>
                      <p className="mt-1 text-slate-700">{fb.message}</p>
                      <p className="text-xs text-slate-500 mt-2">{fb.date}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
