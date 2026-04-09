import * as LucideIcons from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { SectionHeading } from './SectionHeading';
import { skills, Skill } from '../data/portfolio';

export function SkillsSection() {
  const [ref, isVisible] = useInView();

  const getIcon = (iconName: string) => {
    const IconComponent = LucideIcons[iconName as keyof typeof LucideIcons] as React.FC<{ width: number; style?: React.CSSProperties }>;
    return IconComponent;
  };

  return (
    <section id="skills" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading
          label="My Skills"
          title="What I Know"
          subtitle="Technical skills I've been developing through self-learning and coursework."
        />
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((skill: Skill, i: number) => {
            const IconComponent = getIcon(skill.icon);
            return (
              <div
                key={skill.name}
                className={`skill-card glass rounded-2xl p-5 hover-card gradient-border ${
                  isVisible ? 'animate-fade-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="skill-icon w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ background: `${skill.color}15` }}
                    >
                      {IconComponent && (
                        <IconComponent width={18} style={{ color: skill.color }} />
                      )}
                    </div>
                    <span className="text-sm font-semibold text-zinc-200">{skill.name}</span>
                  </div>
                  <span className="text-xs font-bold text-zinc-500">{skill.level}%</span>
                </div>
                <div className="progress-bar-bg h-2">
                  <div
                    className="progress-bar-fill"
                    style={{
                      width: isVisible ? `${skill.level}%` : '0%',
                      background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88)`,
                    }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
