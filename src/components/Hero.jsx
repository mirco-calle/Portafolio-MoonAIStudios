import showreel from "../assets/showreel.png";
export function Hero() {
  return (
    <div
      onClick={() => window.open("https://youtu.be/d0Yje-X--yA", "_blank")}
      className="relative w-full aspect-video md:aspect-[21/9] bg-black group cursor-pointer overflow-hidden rounded-2xl"
      style={{
        backgroundImage: `url(${showreel})`,
        backgroundSize: "cover",
        backgroundPosition: "top",
      }}
    >
      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-black/40 to-transparent opacity-80"></div>

      {/* Play Button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <button
          onClick={() => window.open("https://youtu.be/d0Yje-X--yA", "_blank")}
          className="flex shrink-0 items-center justify-center rounded-full size-20 bg-primary/90 text-white shadow-[0_0_30px_rgba(13,127,242,0.6)] hover:scale-105 hover:bg-primary transition-all duration-300"
        >
          <span className="material-symbols-outlined text-4xl">play_arrow</span>
        </button>
      </div>

      {/* Featured Tag */}
      <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10">
        <span className="inline-block px-3 py-1 bg-primary/20 border border-primary/40 text-primary text-[10px] md:text-xs font-black uppercase tracking-[0.25em] rounded-lg mb-4 backdrop-blur-md">
          Showreel 2025
        </span>
        <h2 className="text-white text-3xl md:text-5xl lg:text-7xl font-black leading-tight drop-shadow-2xl max-w-4xl tracking-tight">
          Showreel Cinematográfico con IA
        </h2>
      </div>
    </div>
  );
}
