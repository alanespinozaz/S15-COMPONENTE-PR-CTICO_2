import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { library } from "../data/library";
import { courses } from "../data/courses";

export default function TeacherUploadLibrary() {
  const nav = useNavigate();

  const [title, setTitle] = useState("");
  const [type, setType] = useState("pdf");
  const [courseId, setCourseId] = useState("");
  const [url, setUrl] = useState("");

  const upload = () => {
    if (!title || !courseId || !url)
      return alert("Completa todos los campos");

    library.push({
      id: Date.now(),
      title,
      type,
      courseId: Number(courseId),
      url
    });

    alert("Material subido correctamente");
    nav("/teacher/library");
  };

  return (
    <>
      <Navbar />

      <div className="max-w-3xl mx-auto mt-10 card">
        <h2 className="text-2xl font-bold text-primary mb-4">
          Subir Material a la Biblioteca
        </h2>

        {/* Título */}
        <label className="font-semibold text-sm">Título</label>
        <input
          className="input mb-3"
          placeholder="Nombre del recurso"
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* Tipo */}
        <label className="font-semibold text-sm">Tipo de recurso</label>
        <select
          className="input mb-3"
          onChange={(e) => setType(e.target.value)}
        >
          <option value="pdf">PDF</option>
          <option value="video">Video</option>
          <option value="imagen">Imagen</option>
          <option value="link">Enlace</option>
        </select>

        {/* Curso */}
        <label className="font-semibold text-sm">Curso</label>
        <select
          className="input mb-3"
          onChange={(e) => setCourseId(e.target.value)}
        >
          <option value="">Seleccionar curso</option>
          {courses.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title}
            </option>
          ))}
        </select>

        {/* URL */}
        <label className="font-semibold text-sm">URL del recurso</label>
        <input
          className="input mb-3"
          placeholder="https://..."
          onChange={(e) => setUrl(e.target.value)}
        />

        <button className="btn-primary w-full" onClick={upload}>
          Subir Material
        </button>
      </div>
    </>
  );
}
