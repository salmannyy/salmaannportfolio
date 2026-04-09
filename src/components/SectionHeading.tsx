import { useInView } from '../hooks/useInView';

interface SectionHeadingProps {
  label: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ label, title, subtitle }: SectionHeadingProps) {
  const [ref, isVisible] = useInView();

  return (
    <div ref={ref} className={`text-center mb-12 ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
      <span className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] text-blue-400 mb-3">
        {label}
      </span>
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{title}</h2>
      {subtitle && (
        <p className="text-sm text-zinc-500 mt-3 max-w-md mx-auto">{subtitle}</p>
      )}
      <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-600"></div>
    </div>
  );
}
