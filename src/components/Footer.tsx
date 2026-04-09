import * as LucideIcons from 'lucide-react';

export function Footer() {
  const socialIcons = ['Github', 'Linkedin', 'Mail', 'Phone'] as const;

  const getIcon = (iconName: string) => {
    const IconComponent = LucideIcons[iconName as keyof typeof LucideIcons] as React.FC<{ width: number }>;
    return IconComponent;
  };

  return (
    <footer className="border-t border-white/5 py-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
            S
          </div>
          <span className="text-sm text-zinc-500">© 2025 Mr. Salman. All rights reserved.</span>
        </div>
        <div className="flex items-center gap-4">
          {socialIcons.map((iconName, i) => {
            const IconComponent = getIcon(iconName);
            return (
              <a
                key={i}
                href="#"
                className="w-8 h-8 rounded-lg glass flex items-center justify-center text-zinc-600 hover:text-blue-400 transition-all duration-300"
              >
                {IconComponent && <IconComponent width={15} />}
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
