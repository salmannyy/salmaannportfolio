import { useState } from 'react';
import { useInView } from '../hooks/useInView';
import { SectionHeading } from './SectionHeading';
import { portfolioProjects, Project } from '../data/portfolio';

export function PortfolioSection() {
  const [ref, isVisible] = useInView();
  const [activeFilter, setActiveFilter] = useState('All');
  const categories = ['All', ...new Set(portfolioProjects.map((p) => p.category))];
  const filtered =
    activeFilter === 'All'
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === activeFilter);

  return (
    <section id="portfolio" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading
          label="Portfolio"
          title="My Projects"
          subtitle="A showcase of projects I've worked on during my learning journey."
        />

        {/* Filters */}
        <div
          ref={ref}
          className={`flex flex-wrap justify-center gap-2 mb-10 ${
            isVisible ? 'animate-fade-up' : 'opacity-0'
          }`}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
                activeFilter === cat
                  ? 'btn-primary text-white'
                  : 'glass text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((project: Project, i: number) => (
            <div
              key={project.title}
              className={`portfolio-card glass rounded-2xl overflow-hidden hover-card gradient-border ${
                isVisible ? 'animate-fade-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="relative h-[220px] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="portfolio-img w-full h-full object-cover"
                />
                <div className="portfolio-overlay absolute inset-0 bg-gradient-to-t from-dark-300 via-dark-300/60 to-transparent opacity-0 flex items-end p-6">
                  <div>
                    <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-blue-400 mb-2">
                      {project.category}
                    </span>
                    <p className="text-sm text-zinc-300">{project.description}</p>
                  </div>
                </div>
              </div>
              <div className="p-5">
                <span className="text-[10px] font-bold uppercase tracking-widest text-purple-400">
                  {project.category}
                </span>
                <h3 className="text-base font-semibold text-zinc-100 mt-1">{project.title}</h3>
                <p className="text-xs text-zinc-500 mt-2 line-clamp-2">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
