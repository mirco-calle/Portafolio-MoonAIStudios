import React from "react";
import { useNavigate } from "react-router-dom";

export function Services() {
  const navigate = useNavigate();
  const services = [
    {
      title: "Edición de Anuncios para Redes Sociales",
      price: "$50 - $180",
      icon: "campaign",
      description:
        "Edición estratégica de anuncios para Meta Ads, TikTok y YouTube. Enfoque en retención, claridad del mensaje y conversión.",
      features: [
        "Optimización para formato vertical (9:16)",
        "Subtítulos dinámicos y ganchos iniciales",
        "Edición con Filmora + soporte IA",
        "Entrega optimizada para Ads",
      ],
    },
    {
      title: "Publicidad para Construcción y Proyectos Inmobiliarios",
      price: "$100 - $200",
      icon: "apartment",
      description:
        "Videos promocionales para constructoras y desarrollos. Enfoque en confianza, profesionalismo y presentación técnica.",
      features: [
        "Edición profesional con narrativa comercial",
        "Integración de renders y planos",
        "Corrección básica de color",
        "Versión adaptada para redes",
      ],
    },
    {
      title: "Videos Promocionales para Software y Tecnología",
      price: "$200 - $400",
      icon: "memory",
      description:
        "Edición de videos demostrativos y publicitarios para software, apps y soluciones tecnológicas.",
      features: [
        "Edición de screen recordings",
        "Animación básica de textos explicativos",
        "Enfoque en beneficios y propuesta de valor",
        "Formato optimizado para landing y redes",
      ],
    },
    {
      title: "Colorización Cinematográfica Profesional",
      price: "$150 - $300",
      icon: "palette",
      description:
        "Corrección y gradación de color con DaVinci Resolve para lograr un acabado profesional y consistente.",
      features: [
        "Corrección primaria y secundaria",
        "Color matching entre tomas",
        "Look cinematográfico personalizado",
        "Entrega en alta calidad",
      ],
    },
  ];

  return (
    <div className="flex-1 px-5 pt-8 pb-32 max-w-7xl mx-auto">
      <div className="mb-12 text-center md:text-left">
        <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4 dark:text-white">
          Nuestros Servicios
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl font-medium">
          Postproducción de vídeo premium adaptada a tu visión. Elevamos tu
          marca con contenido de alta calidad.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="group bg-white dark:bg-slate-800/20 rounded-3xl border border-gray-100 dark:border-gray-800 p-8 flex flex-col gap-6 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:border-primary/20"
          >
            <div className="flex justify-between items-start">
              <div className="p-4 bg-primary/10 rounded-2xl group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-4xl">
                  {service.icon}
                </span>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold tracking-[0.2em] mb-1">
                  Desde
                </p>
                <p className="text-3xl font-black text-slate-900 dark:text-white">
                  {service.price}
                </p>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-black mb-3 dark:text-white">
                {service.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed mb-6 font-medium">
                {service.description}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {service.features.map((feature, fIndex) => (
                  <li
                    key={fIndex}
                    className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300 font-semibold"
                  >
                    <span className="material-symbols-outlined text-primary text-xl">
                      check_circle
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <button
              onClick={() => navigate("/contact")}
              className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black py-4 rounded-2xl text-sm uppercase tracking-widest transition-all hover:bg-primary dark:hover:bg-primary hover:text-white dark:hover:text-white shadow-lg active:scale-[0.98]"
            >
              Solicitar Presupuesto
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
