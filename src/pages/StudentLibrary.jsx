import Navbar from "../components/Navbar";
import { getLibrary } from "../data/library";
import { useState } from "react";

export default function StudentLibrary() {
  const library = getLibrary();
  const [openCategory, setOpenCategory] = useState(null);

  const toggle = (index) => {
    setOpenCategory(openCategory === index ? null : index);
  };

  return (
    <>
      <Navbar />

      <div className="max-w-4xl mx-auto mt-10">
        <h2 className="text-3xl font-bold text-primary mb-6">
          Biblioteca de enfermería
        </h2>

        <p className="text-slate-600 mb-8">
          Material de apoyo para el desarrollo de habilidades no prácticas.
        </p>

        {/* Categorías */}
        <div className="space-y-6">
          {library.map((cat, idx) => (
            <div key={idx} className="card">
              <button
                className="w-full text-left text-xl font-semibold text-primary"
                onClick={() => toggle(idx)}
              >
                {cat.category}
              </button>

              {/* Items */}
              {openCategory === idx && (
                <div className="mt-4 space-y-4">
                  {cat.items.map((item, i) => (
                    <div
                      key={i}
                      className="bg-slate-100 border border-slate-300 rounded-lg p-4"
                    >
                      <p className="font-semibold text-slate-800">
                        {item.title}
                      </p>
                      <p className="text-sm text-slate-500">Tipo: {item.type}</p>

                      {/* Botones */}
                      {item.type === "pdf" && (
                        <button className="btn-primary w-auto mt-2">
                          Ver PDF
                        </button>
                      )}

                      {item.type === "video" && (
                        <iframe
                          className="w-full mt-3 rounded-lg"
                          height="250"
                          src={item.url}
                          title={item.title}
                          allowFullScreen
                        ></iframe>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
