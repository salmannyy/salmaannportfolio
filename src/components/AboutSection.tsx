import * as LucideIcons from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { SectionHeading } from './SectionHeading';

export function AboutSection() {
  const [ref, isVisible] = useInView();

  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading
          label="About Me"
          title="Get To Know Me"
          subtitle="A brief introduction about who I am and what drives me."
        />
        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${
            isVisible ? 'animate-fade-up' : 'opacity-0'
          }`}
        >
          {/* Image */}
          <div className="flex justify-center">
            <div className="relative w-[300px] h-[360px] rounded-2xl overflow-hidden glass-strong glow-purple gradient-border">
              <img
                src="/dist/assets/salu1 (1).jpeg"
                alt="About"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-300/80 via-dark-300/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="glass rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                      <LucideIcons.UserCheck width={18} className="text-white" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-zinc-200">Business Admin Student</div>
                      <div className="text-[10px] text-zinc-500">Karachi, Pakistan</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Text */}
          <div className="space-y-6">
            <div className="glass rounded-2xl p-6 hover-card gradient-border">
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <LucideIcons.GraduationCap width={20} className="text-blue-400" />
                Student
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Currently pursuing Business Administration, building a strong foundation in business
                principles, management, and organizational skills that will shape my professional career.
              </p>
            </div>
            <div className="glass rounded-2xl p-6 hover-card gradient-border">
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <LucideIcons.ShieldCheck width={20} className="text-purple-400" />
                Personality
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                I am a responsible and organized individual who values discipline, punctuality, and
                attention to detail. These qualities help me maintain high standards in everything I do.
              </p>
            </div>
            <div className="glass rounded-2xl p-6 hover-card gradient-border">
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <LucideIcons.Rocket width={20} className="text-cyan-400" />
                Goal
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Looking forward to my first work experience where I can apply my academic knowledge,
                develop practical skills, and grow as a professional in the business world.
              </p>
            </div>
            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { num: '8+', label: 'Skills' },
                { num: '2', label: 'Degrees' },
                { num: '4+', label: 'Projects' },
              ].map((stat, i) => (
                <div key={i} className="glass rounded-xl p-4 text-center hover-card">
                  <div className="text-xl font-bold gradient-text">{stat.num}</div>
                  <div className="text-[10px] text-zinc-500 uppercase tracking-wider mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
