export const getLibrary = () => {
  return [
    {
      category: "Signos Vitales",
      items: [
        { 
          title: "Guía de medición de presión arterial",
          type: "pdf",
          url: "#"
        },
        {
          title: "Frecuencia respiratoria normal",
          type: "pdf",
          url: "#"
        },
      ],
    },

    {
      category: "Protocolos Clínicos",
      items: [
        {
          title: "Manejo inicial del paciente crítico",
          type: "pdf",
          url: "#"
        },
        {
          title: "Protocolo ABCDE",
          type: "pdf",
          url: "#"
        },
      ],
    },

    {
      category: "Procedimientos No Invasivos",
      items: [
        {
          title: "Oxigenoterapia: indicaciones",
          type: "pdf",
          url: "#"
        },
        {
          title: "Nebulización correctamente aplicada",
          type: "video",
          url: "https://www.youtube.com/embed/aqO88kVRrx8"
        },
      ],
    },

    {
      category: "Videos Educativos",
      items: [
        {
          title: "Evaluación primaria del paciente",
          type: "video",
          url: "https://www.youtube.com/embed/1M3p1UuG5xo"
        },
        {
          title: "Cuidados básicos de enfermería",
          type: "video",
          url: "https://www.youtube.com/embed/G7P8oEgzjjI"
        }
      ],
    }
  ];
};

/* 👇 ESTA LÍNEA ES LA QUE ARREGLA TU ERROR */
export const library = getLibrary();
