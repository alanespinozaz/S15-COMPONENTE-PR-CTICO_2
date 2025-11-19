import { useState } from "react";
import { registerUser } from "../data/auth";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    pass: "",
    role: "estudiante",
  });

  const register = () => {
    if (!form.name || !form.email || !form.pass) {
      return alert("Todos los campos son obligatorios");
    }

    registerUser(form);
    alert("Registro exitoso");
    nav("/");
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="card w-96">
        <h2 className="text-center text-primary text-2xl font-bold mb-4">
          Registrarse
        </h2>

        <input
          className="input mb-3"
          placeholder="Nombre"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          className="input mb-3"
          placeholder="Correo"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          className="input mb-3"
          placeholder="Contraseña"
          onChange={(e) => setForm({ ...form, pass: e.target.value })}
        />

        <label className="font-semibold">Rol</label>
        <select
          className="input mb-4"
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="estudiante">Estudiante</option>
          <option value="docente">Docente</option>
        </select>

        <button className="btn-primary w-full" onClick={register}>
          Registrarme
        </button>
      </div>
    </div>
  );
}
