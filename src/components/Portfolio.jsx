import { PortfolioItem } from "./PortfolioItem";
import thumbanailSass from "../assets/thumbnail-saas.png";
import thumbnailConstruction from "../assets/thumbnail-construction.jpg";

const portfolioItems = [
  {
    id: 1,
    title: "Saas Comercial",
    category: "Video Comercial",
    image: thumbanailSass,
    videoUrl: "https://youtu.be/QH8cKMJf1ms",
  },
  {
    id: 2,
    title: "Construction Comercial",
    category: "Video Comercial",
    image: thumbnailConstruction,
    videoUrl: "https://youtu.be/f3kWSUimBnk",
  },
];

export function Portfolio() {
  return (
    <div className="px-4 pt-8 pb-24">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-slate-900 dark:text-white text-xl font-bold tracking-tight">
          Selecciona un proyecto
        </h2>
        <a
          className="text-primary text-sm font-medium hover:text-blue-400 transition-colors"
          href="#"
        >
          Ver Todos
        </a>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {portfolioItems.map((item) => (
          <PortfolioItem key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
}
