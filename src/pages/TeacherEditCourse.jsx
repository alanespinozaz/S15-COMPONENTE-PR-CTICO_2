import { useParams, useNavigate } from "react-router-dom";
import { getCourses, saveCourses } from "../data/courses";
import Navbar from "../components/Navbar";
import { useState } from "react";

export default function TeacherEditCourse() {
  const { id } = useParams();
  const navigate = useNavigate();

  const courses = getCourses();
  const course = courses.find((c) => c.id === Number(id));

  const [title, setTitle] = useState(course?.title || "");
  const [desc, setDesc] = useState(course?.description || "");

  const save = () => {
    const updated = courses.map((c) =>
      c.id === Number(id) ? { ...c, title, description: desc } : c
    );

    saveCourses(updated);
    alert("Curso actualizado");
    navigate("/teacher/courses");
  };

  if (!course) return <h2 className="mt-10 text-center">Curso no encontrado</h2>;

  return (
    <>
      <Navbar />

      <div className="max-w-xl mx-auto mt-10 card">
        <h2 className="text-primary text-2xl font-bold mb-4">
          Editar Curso
        </h2>

        <input
          className="input mb-3"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="input mb-3"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        ></textarea>

        <button className="btn-primary w-full" onClick={save}>
          Guardar Cambios
        </button>
      </div>
    </>
  );
}
