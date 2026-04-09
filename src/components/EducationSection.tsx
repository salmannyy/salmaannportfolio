import * as LucideIcons from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { SectionHeading } from './SectionHeading';
import { education, Education } from '../data/portfolio';

export function EducationSection() {
  const [ref, isVisible] = useInView();

  const getIcon = (iconName: string) => {
    const IconComponent = LucideIcons[iconName as keyof typeof LucideIcons] as React.FC<{ width: number; className?: string }>;
    return IconComponent;
  };

  return (
    <section id="education" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading
          label="Education"
          title="My Journey"
          subtitle="Academic milestones that have shaped my knowledge and character."
        />
        <div ref={ref} className="max-w-2xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-0.5 timeline-line"></div>

          <div className="space-y-8">
            {education.map((edu: Education, i: number) => {
              const IconComponent = getIcon(edu.icon);
              return (
                <div
                  key={i}
                  className={`relative flex gap-6 md:gap-8 ${
                    isVisible ? 'animate-fade-up' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${i * 0.2}s` }}
                >
                  {/* Dot */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl glass-strong flex items-center justify-center timeline-dot">
                      {IconComponent && <IconComponent width={22} className="text-blue-400" />}
                    </div>
                  </div>
                  {/* Content */}
                  <div className="glass rounded-2xl p-6 hover-card gradient-border flex-1 pt-4">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-blue-400 mb-2">
                      {edu.period}
                    </span>
                    <h3 className="text-lg font-bold text-zinc-100">{edu.degree}</h3>
                    <p className="text-sm text-purple-400 font-medium mt-1">{edu.institution}</p>
                    <p className="text-sm text-zinc-500 leading-relaxed mt-3">{edu.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Languages */}
          <div className={`mt-16 ${isVisible ? 'animate-fade-up delay-400' : 'opacity-0'}`}>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <LucideIcons.Languages width={20} className="text-cyan-400" />
              Languages
            </h3>
            <div className="glass rounded-2xl p-6 hover-card gradient-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                    <span className="text-lg">🇵🇰</span>
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-zinc-200">Urdu</span>
                    <span className="text-xs text-zinc-500 ml-2">Native</span>
                  </div>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
