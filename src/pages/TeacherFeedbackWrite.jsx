import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { addFeedback } from "../data/feedback";
import { getCourses } from "../data/courses";
import { getUser } from "../data/auth";
import { useState } from "react";

export default function TeacherFeedbackWrite() {
  const { id } = useParams();
  const nav = useNavigate();
  const user = getUser();
  const [message, setMessage] = useState("");

  const course = getCourses().find(c => c.id == id);

  const submit = () => {
    if (message.trim() === "") return alert("Escribe una retroalimentación");

    addFeedback(id, user.name, message);

    alert("Retroalimentación enviada");

    nav(`/teacher/feedback/${id}`);
  };

  return (
    <>
      <Navbar />

      <div className="max-w-3xl mx-auto mt-10">
        <h2 className="text-2xl font-bold text-primary">
          Escribir retroalimentación — {course?.title}
        </h2>

        <textarea
          className="input w-full h-40 mt-4"
          placeholder="Escribe la retroalimentación del curso..."
          onChange={(e) => setMessage(e.target.value)}
        />

        <button className="btn-primary mt-4" onClick={submit}>
          Guardar Retroalimentación
        </button>
      </div>
    </>
  );
}
