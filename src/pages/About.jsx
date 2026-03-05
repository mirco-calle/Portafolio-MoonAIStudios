import React from "react";
import { useNavigate } from "react-router-dom";
import profile from "../assets/profile.png";

export function About() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col h-full max-w-6xl mx-auto">
      {/* Project Hero Section */}
      <div className="px-4 py-4 md:py-6">
        <div
          className="group relative bg-cover bg-center flex flex-col justify-end overflow-hidden rounded-3xl h-[24rem] md:h-[32rem] lg:h-[36rem] shadow-2xl shadow-primary/10 transition-transform duration-500 hover:scale-[1.005]"
          style={{
            backgroundImage: `linear-gradient(0deg, rgba(16, 25, 34, 0.95) 0%, rgba(16, 25, 34, 0.4) 40%, rgba(16, 25, 34, 0) 100%), url('https://lh3.googleusercontent.com/aida-public/AB6AXuAAvq9WYjDzcumO38wtb7KrjNJDkcPOGc7__UkErLaKxYQuDSXL5TIImDeEc8tvg3Qsu51F1EjB69Xzj7zALpiPywhs_vW7kDpjExlrlYQ4zD8UP0rNfNRrA79TA4szuIlQ-pgXbJUnYWbj9tEiGI9oSDP9yr-LQO1fGKMyf-IKy4mjf8QC2MA-Xar1maIjEzfyMyMuELBJ3Jv09BkzpROnKxAyzB5U70NhbccbnfXJb_DJLWPQkQ3ARzy5niBz6ON1WK7BvcT_668')`,
          }}
        >
          {/* Play Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity">
            <div className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white shadow-lg">
              <span className="material-symbols-outlined text-[40px] md:text-[50px] ml-1">
                play_arrow
              </span>
            </div>
          </div>
          <div className="flex flex-col p-6 md:p-10 z-10 transition-transform duration-300 group-hover:translate-x-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="inline-flex items-center rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold text-primary ring-1 ring-inset ring-primary/30 uppercase tracking-wider">
                Version del Director
              </span>
              <span className="inline-flex items-center rounded-full bg-slate-800/80 px-3 py-1 text-xs font-semibold text-slate-300 ring-1 ring-inset ring-white/10 uppercase tracking-wider">
                4K HDR
              </span>
            </div>
            <h1 className="text-white tracking-tight text-3xl md:text-5xl font-black leading-tight mb-3">
              El Camino
            </h1>
            <p className="text-slate-300 text-sm md:text-base font-medium leading-relaxed max-w-xl">
              Un viaje cinematográfico a través de los camino de Bolivia. Este
              corte presenta un corto hecho con IA.
            </p>
          </div>
        </div>
      </div>

      {/* Meta Data */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 px-4 mb-10">
        <div className="bg-white dark:bg-slate-800/40 rounded-2xl p-5 border border-gray-100 dark:border-gray-700/50 backdrop-blur-sm shadow-sm transition-all hover:border-primary/30">
          <p className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-2">
            Role
          </p>
          <p className="text-slate-900 dark:text-white font-extrabold text-lg">
            Editor Principal
          </p>
        </div>
        <div className="bg-white dark:bg-slate-800/40 rounded-2xl p-5 border border-gray-100 dark:border-gray-700/50 backdrop-blur-sm shadow-sm transition-all hover:border-primary/30">
          <p className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-2">
            Duración
          </p>
          <p className="text-slate-900 dark:text-white font-extrabold text-lg">
            10 minutos
          </p>
        </div>
        <div className="col-span-2 bg-white dark:bg-slate-800/40 rounded-2xl p-5 border border-gray-100 dark:border-gray-700/50 backdrop-blur-sm shadow-sm transition-all hover:border-primary/30 flex items-center justify-between">
          <div>
            <p className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-2">
              Software usado
            </p>
            <p className="text-slate-900 dark:text-white font-extrabold text-base md:text-lg">
              Filmora • Capcut • DaVinci Resolve
            </p>
          </div>
          <span className="material-symbols-outlined text-primary text-3xl opacity-50">
            laptop_mac
          </span>
        </div>
      </div>

      <div className="h-px bg-gray-200 dark:bg-gray-800/50 mx-4 mb-10"></div>

      {/* About Me Section */}
      <div className="px-4">
        <h2 className="text-slate-900 dark:text-white tracking-tight text-3xl font-black mb-8 flex items-center gap-4">
          <span className="w-1.5 h-8 bg-primary rounded-full"></span>
          Sobre mi
        </h2>
        <div className="flex flex-col gap-8 md:flex-row md:items-center bg-white dark:bg-slate-800/20 p-6 md:p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
          <div className="relative shrink-0 self-center md:self-auto">
            <div
              className="bg-center bg-no-repeat aspect-[3/4] bg-cover rounded-2xl w-40 md:w-48 shadow-2xl border-4 border-white dark:border-slate-800"
              style={{
                backgroundImage: `url(${profile})`,
              }}
            ></div>
            <div className="absolute -bottom-3 -right-3 bg-primary text-white p-2 rounded-xl shadow-xl flex items-center justify-center border-4 border-white dark:border-slate-900">
              <span className="material-symbols-outlined text-[20px] font-bold">
                verified
              </span>
            </div>
          </div>
          <div className="flex flex-col flex-1">
            <h3 className="text-slate-900 dark:text-white text-3xl font-black mb-2">
              MIRCO CALLE
            </h3>
            <div className="flex items-center gap-3 mb-4">
              <p className="text-primary font-bold text-lg">
                Editor y Creador de Contenido
              </p>
              <span className="w-1 h-1 bg-slate-400 rounded-full"></span>
              <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 text-sm font-semibold">
                <span className="material-symbols-outlined text-[18px]">
                  location_on
                </span>
                La Paz, Bolivia
              </div>
            </div>
            <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed mb-6 font-medium">
              Transformo ideas en anuncios de alto impacto para redes sociales.
              Ayudo a empresas de construcción y tecnología a destacar, generar
              confianza y aumentar conversiones mediante edición profesional y
              herramientas de IA.
            </p>
            <div className="flex flex-wrap gap-4">
              {/* Could add social mini buttons here */}
            </div>
          </div>
        </div>
      </div>

      {/* Technical Arsenal */}
      <div className="px-4 mt-16">
        <h3 className="text-slate-900 dark:text-white text-2xl font-black mb-8">
          Technical Arsenal
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { name: "Filmora", icon: "movie_edit" },
            { name: "Capcut", icon: "auto_awesome_motion" },
            { name: "DaVinci Resolve", icon: "colorize" },
            { name: "Blender 3D", icon: "3d_rotation" },
          ].map((skill, index) => (
            <div
              key={index}
              className="group flex items-center justify-between p-4 md:p-5 rounded-2xl bg-white dark:bg-slate-800/10 border border-gray-100 dark:border-gray-800 hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-primary group-hover:text-white group-hover:bg-primary transition-all shadow-inner">
                  <span className="material-symbols-outlined text-[28px]">
                    {skill.icon}
                  </span>
                </div>
                <span className="text-slate-900 dark:text-slate-200 font-bold text-lg">
                  {skill.name}
                </span>
              </div>
              <div className="flex gap-1.5 px-2">
                {[1, 2, 3, 4, 5].map((dot) => (
                  <div
                    key={dot}
                    className={`h-2 w-5 md:w-6 rounded-full transition-all duration-500 ${
                      dot <= 4
                        ? "bg-primary shadow-[0_0_8px_rgba(13,127,242,0.4)]"
                        : "bg-primary/10"
                    }`}
                  ></div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recognition */}
      <div className="px-4 mt-16">
        <h3 className="text-slate-500 dark:text-slate-400 text-xs font-black uppercase tracking-[0.3em] mb-6">
          Reconocimientos
        </h3>
        <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide snap-x">
          <div className="shrink-0 flex items-center gap-4 p-5 rounded-2xl bg-white dark:bg-slate-800/30 border border-gray-100 dark:border-gray-700/50 shadow-sm snap-start">
            <div className="bg-yellow-500/10 p-3 rounded-xl">
              <span className="material-symbols-outlined text-yellow-500 text-3xl">
                trophy
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">
                Mejor Edición
              </span>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Empresa Constructora ECConstruc
              </span>
            </div>
          </div>
          <div className="shrink-0 flex items-center gap-4 p-5 rounded-2xl bg-white dark:bg-slate-800/30 border border-gray-100 dark:border-gray-700/50 shadow-sm snap-start">
            <div className="bg-blue-400/10 p-3 rounded-xl">
              <span className="material-symbols-outlined text-blue-400 text-3xl border-gray-100">
                star
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">
                Staff Pick
              </span>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Moon Studios 2024
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="mt-16 px-4 pb-12">
        <div className="bg-gradient-to-r from-primary to-blue-600 rounded-3xl p-10 text-center shadow-xl shadow-primary/20 relative overflow-hidden group">
          <div className="relative z-10">
            <h3 className="text-white text-3xl font-black mb-4 tracking-tight">
              ¿Tienes un proyecto en mente?
            </h3>
            <p className="text-white/80 text-lg font-medium mb-8 max-w-lg mx-auto">
              Trabajemos juntos para llevar tu marca al siguiente nivel con
              contenido de alto impacto.
            </p>
            <button
              onClick={() => navigate("/contact")}
              className="bg-white text-primary px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all"
            >
              Colaboremos Ahora
            </button>
            <p className="text-white/60 text-xs mt-6 font-bold uppercase tracking-widest">
              Respondo en menos de 24 horas
            </p>
          </div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.2),transparent)] opacity-100"></div>
          <div className="absolute top-0 right-0 p-10 opacity-10">
            <span className="material-symbols-outlined text-white text-[200px] -rotate-12 select-none">
              send
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
