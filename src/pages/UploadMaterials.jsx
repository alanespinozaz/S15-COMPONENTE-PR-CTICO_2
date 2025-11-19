import { useParams, useNavigate } from "react-router-dom";
import { getCourses, saveCourses } from "../data/courses";
import Navbar from "../components/Navbar";
import { useState } from "react";

export default function UploadMaterials() {
  const { id } = useParams();
  const navigate = useNavigate();

  const courses = getCourses();
  const course = courses.find((c) => c.id === Number(id));

  const [file, setFile] = useState("");

  const upload = () => {
    if (!file) return alert("Ingresa un nombre de archivo");

    const updated = courses.map((c) =>
      c.id === Number(id)
        ? { ...c, materials: [...c.materials, file] }
        : c
    );

    saveCourses(updated);
    alert("Material agregado");
    navigate("/teacher/courses");
  };

  if (!course) return <h2 className="mt-10 text-center">Curso no encontrado</h2>;

  return (
    <>
      <Navbar />

      <div className="max-w-xl mx-auto mt-10 card">
        <h2 className="text-primary text-2xl font-bold mb-4">
          Subir Material – {course.title}
        </h2>

        <input
          className="input mb-3"
          placeholder="Nombre del archivo (ej: guia.pdf)"
          onChange={(e) => setFile(e.target.value)}
        />

        <button className="btn-primary w-full" onClick={upload}>
          Subir
        </button>

        <button
          className="mt-3 w-full bg-slate-300 px-3 py-2 rounded-lg"
          onClick={() => navigate("/teacher/courses")}
        >
          Volver
        </button>
      </div>
    </>
  );
}
