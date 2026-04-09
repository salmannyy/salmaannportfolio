import * as LucideIcons from 'lucide-react';
import { useInView } from '../hooks/useInView';

export function HeroSection() {
  const [ref, isVisible] = useInView();

  const scrollToPortfolio = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-center pt-16 lg:pt-0">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text */}
          <div className={`space-y-6 ${isVisible ? 'animate-fade-left' : 'opacity-0'}`}>
            <div
              className={`inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-xs text-zinc-400 ${
                isVisible ? 'animate-fade-in delay-200' : 'opacity-0'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Available for opportunities
            </div>
            <h1
              className={`text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight ${
                isVisible ? 'animate-fade-up delay-100' : 'opacity-0'
              }`}
            >
              Hi, I'm <br />
              <span className="gradient-text glow-text-blue">Mr. Salman</span>
            </h1>
            <p
              className={`text-lg md:text-xl font-light text-zinc-400 ${
                isVisible ? 'animate-fade-up delay-300' : 'opacity-0'
              }`}
            >
              Student <span className="text-zinc-600 mx-2">|</span> Future Business Professional
            </p>
            <p
              className={`text-sm text-zinc-500 leading-relaxed max-w-md ${
                isVisible ? 'animate-fade-up delay-400' : 'opacity-0'
              }`}
            >
              I am a responsible and orderly person. I am looking forward to my first work
              experience and eager to contribute my skills in a professional environment.
            </p>
            <div
              className={`flex flex-wrap gap-4 pt-2 ${
                isVisible ? 'animate-fade-up delay-500' : 'opacity-0'
              }`}
            >
              <button
                onClick={scrollToPortfolio}
                className="btn-primary px-7 py-3.5 rounded-xl text-white font-semibold text-sm flex items-center gap-2"
              >
                View My Work
                <LucideIcons.ArrowRight width={16} />
              </button>
              <button className="btn-outline px-7 py-3.5 rounded-xl text-blue-400 font-semibold text-sm flex items-center gap-2">
                <LucideIcons.Download width={16} />
                Download CV
              </button>
            </div>
            {/* Social links */}
            <div
              className={`flex items-center gap-4 pt-4 ${
                isVisible ? 'animate-fade-up delay-600' : 'opacity-0'
              }`}
            >
              <a
                href="mailto:salman.khanichi@gmail.com"
                className="w-10 h-10 rounded-xl glass flex items-center justify-center text-zinc-500 hover:text-blue-400 hover:border-blue-500/30 transition-all duration-300"
              >
                <LucideIcons.Mail width={18} />
              </a>
              <a
                href="tel:+923342067515"
                className="w-10 h-10 rounded-xl glass flex items-center justify-center text-zinc-500 hover:text-blue-400 hover:border-blue-500/30 transition-all duration-300"
              >
                <LucideIcons.Phone width={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl glass flex items-center justify-center text-zinc-500 hover:text-blue-400 hover:border-blue-500/30 transition-all duration-300"
              >
                <LucideIcons.Github width={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl glass flex items-center justify-center text-zinc-500 hover:text-blue-400 hover:border-blue-500/30 transition-all duration-300"
              >
                <LucideIcons.Linkedin width={18} />
              </a>
            </div>
          </div>

          {/* Profile Image */}
          <div className={`flex justify-center lg:justify-end ${isVisible ? 'animate-fade-right delay-300' : 'opacity-0'}`}>
            <div className="relative">
              {/* Glow behind image */}
              <div className="absolute -inset-4 bg-gradient-to-br from-blue-500/20 via-purple-500/10 to-cyan-500/10 rounded-full blur-3xl"></div>
              {/* Rotating rings */}
              <div
                className="absolute -inset-3 rounded-full border border-dashed border-blue-500/20 animate-[rotate-slow_20s_linear_infinite]"
              ></div>
              <div
                className="absolute -inset-6 rounded-full border border-dashed border-purple-500/10 animate-[rotate-slow_30s_linear_infinite_reverse]"
              ></div>
              {/* Image container */}
              <div className="relative w-[280px] h-[280px] md:w-[340px] md:h-[340px] lg:w-[380px] lg:h-[380px] rounded-full overflow-hidden glass-strong glow-blue animate-float">
               <img
  src="/dist/assets/salu2(2).jpeg"
  alt="Mr. Salman"
  className="w-full h-full object-cover"
/>
                <div className="absolute inset-0 bg-gradient-to-t from-dark-300/60 via-transparent to-transparent"></div>
              </div>
              {/* Floating badges */}
              <div
                className="absolute -left-4 top-1/4 glass-strong rounded-xl px-3 py-2 flex items-center gap-2 animate-float"
                style={{ animationDelay: '1s' }}
              >
                <LucideIcons.Code2 width={16} className="text-blue-400" />
                <span className="text-xs text-zinc-300 font-medium">Developer</span>
              </div>
              <div
                className="absolute -right-4 bottom-1/4 glass-strong rounded-xl px-3 py-2 flex items-center gap-2 animate-float"
                style={{ animationDelay: '2s' }}
              >
                <LucideIcons.Briefcase width={16} className="text-purple-400" />
                <span className="text-xs text-zinc-300 font-medium">Business</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-[10px] text-zinc-600 uppercase tracking-widest">Scroll</span>
        <LucideIcons.ChevronDown width={16} className="text-zinc-600" />
      </div>
    </section>
  );
}
