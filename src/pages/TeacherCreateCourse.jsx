import { useState } from "react";
import { getCourses, saveCourses } from "../data/courses";
import Navbar from "../components/Navbar";
import { getUser } from "../data/auth";
import { useNavigate } from "react-router-dom";

export default function TeacherCreateCourse() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const navigate = useNavigate();
  const user = getUser();

  const create = () => {
    if (!title || !desc) return alert("Completa todos los campos");

    const courses = getCourses();

    const newCourse = {
      id: Date.now(),
      title,
      description: desc,
      teacher: user.name,
      materials: [],
      grades: {},
    };

    saveCourses([...courses, newCourse]);
    alert("Curso creado correctamente");
    navigate("/teacher/courses");
  };

  return (
    <>
      <Navbar />

      <div className="max-w-xl mx-auto mt-10 card">
        <h2 className="text-primary text-2xl font-bold mb-4">
          Crear Nuevo Curso
        </h2>

        <input
          className="input mb-3"
          placeholder="Título del curso"
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="input mb-3"
          placeholder="Descripción"
          onChange={(e) => setDesc(e.target.value)}
        ></textarea>

        <button className="btn-primary w-full" onClick={create}>
          Guardar Curso
        </button>
      </div>
    </>
  );
}
