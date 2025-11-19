import { useState } from "react";
import { logout, getUser } from "../data/auth";
import { useNavigate, Link } from "react-router-dom";

export default function Navbar() {
  const nav = useNavigate();
  const user = getUser();
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-primary text-white px-6 py-4 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center">

        {/* LOGO */}
        <Link to="/dashboard">
          <h1 className="font-bold text-xl tracking-wide hover:opacity-80 transition">
            UNEMI — Plataforma Educativa
          </h1>
        </Link>

        {/* MENÚ DROPDOWN */}
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="bg-white text-primary font-semibold px-4 py-2 rounded-lg hover:bg-slate-100 transition"
          >
            {user?.name || "Mi cuenta"}
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-56 bg-white text-primary rounded-lg shadow-lg overflow-hidden animate-fadeIn z-50">

              {/* ROL */}
              <div className="px-4 py-2 border-b bg-slate-100 font-semibold">
                Rol: {user.role.toUpperCase()}
              </div>

              {/* OPCIONES SEGÚN ROL */}
              {user.role === "estudiante" && (
                <>
                  <Link
                    to="/student/courses"
                    className="block px-4 py-2 hover:bg-slate-100"
                    onClick={() => setOpen(false)}
                  >
                    📘 Mis cursos
                  </Link>

                  <Link
                    to="/student/progress"
                    className="block px-4 py-2 hover:bg-slate-100"
                    onClick={() => setOpen(false)}
                  >
                    📊 Mi progreso
                  </Link>

                  <Link
                    to="/student/library"
                    className="block px-4 py-2 hover:bg-slate-100"
                    onClick={() => setOpen(false)}
                  >
                    📚 Biblioteca
                  </Link>
                </>
              )}

              {user.role === "docente" && (
                <>
                  <Link
                    to="/teacher/courses"
                    className="block px-4 py-2 hover:bg-slate-100"
                    onClick={() => setOpen(false)}
                  >
                    📘 Gestionar cursos
                  </Link>

                  <Link
                    to="/teacher/create"
                    className="block px-4 py-2 hover:bg-slate-100"
                    onClick={() => setOpen(false)}
                  >
                    ➕ Crear curso
                  </Link>

                  <Link
                    to="/teacher/feedback"
                    className="block px-4 py-2 hover:bg-slate-100"
                    onClick={() => setOpen(false)}
                  >
                    💬 Retroalimentación
                  </Link>
                </>
              )}

              {/* CERRAR SESIÓN */}
              <button
                className="w-full text-left px-4 py-2 bg-red-600 text-white hover:bg-red-700 transition"
                onClick={() => {
                  logout();
                  nav("/");
                }}
              >
                🔓 Cerrar sesión
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
