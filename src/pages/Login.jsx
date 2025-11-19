import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getUser } from "../data/auth";

export default function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  const login = () => {
    const user = getUser();
    if (!user) return alert("No estás registrado");

    if (user.email !== email || user.pass !== pass) {
      return alert("Credenciales incorrectas");
    }

    // 🔥 SOLO REDIRIGE AQUÍ (ESTA ES LA RUTA CORRECTA)
    nav("/dashboard");
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="card w-96">
        <h2 className="text-center text-primary text-2xl font-bold mb-4">
          Iniciar Sesión
        </h2>

        <input
          className="input mb-3"
          placeholder="Correo"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="input mb-3"
          type="password"
          placeholder="Contraseña"
          onChange={(e) => setPass(e.target.value)}
        />

        <button className="btn-primary w-full" onClick={login}>
          Entrar
        </button>

        <p className="text-center mt-3">
          ¿No tienes cuenta?
          <Link className="text-primary font-semibold" to="/register">
            {" "}
            Registrarse
          </Link>
        </p>
      </div>
    </div>
  );
}
