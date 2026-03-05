export function PortfolioItem({ title, category, image, videoUrl }) {
  const link = videoUrl || "https://youtu.be/d0Yje-X--yA";

  return (
    <div className="group flex flex-col gap-3 cursor-pointer">
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ver ${title} en YouTube`}
      >
        <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-surface-dark border border-gray-800 group-hover:border-primary/50 transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(13,127,242,0.15)]">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
            style={{
              backgroundImage: `url("${image}")`,
            }}
          ></div>
          <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
          <div className="absolute bottom-2 right-2 size-8 bg-black/60 rounded-full flex items-center justify-center backdrop-blur-sm">
            <span className="material-symbols-outlined text-white text-sm">
              play_arrow
            </span>
          </div>
        </div>
      </a>
      <div>
        <a href={link} target="_blank" rel="noopener noreferrer">
          <h3 className="text-slate-900 dark:text-white text-base font-bold leading-tight group-hover:text-primary transition-colors">
            {title}
          </h3>
        </a>
        <p className="text-slate-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wide mt-1">
          {category}
        </p>
      </div>
    </div>
  );
}
