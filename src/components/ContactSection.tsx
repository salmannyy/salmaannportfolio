import { useState } from 'react';
import * as LucideIcons from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { SectionHeading } from './SectionHeading';
import { contactInfo, ContactInfo } from '../data/portfolio';

export function ContactSection() {
  const [ref, isVisible] = useInView();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', message: '' });
  };

  const getIcon = (iconName: string) => {
    const IconComponent = LucideIcons[iconName as keyof typeof LucideIcons] as React.FC<{ width: number; style?: React.CSSProperties }>;
    return IconComponent;
  };

  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeading
          label="Contact"
          title="Get In Touch"
          subtitle="Feel free to reach out for any inquiries or opportunities."
        />
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Info cards */}
          <div className={`lg:col-span-2 space-y-4 ${isVisible ? 'animate-fade-left' : 'opacity-0'}`}>
            {contactInfo.map((info: ContactInfo, i: number) => {
              const IconComponent = getIcon(info.icon);
              return (
                <a
                  key={i}
                  href={info.href}
                  className="glass rounded-2xl p-5 flex items-center gap-4 hover-card gradient-border block"
                  style={{ animationDelay: `${i * 0.15}s` }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${info.color}15` }}
                  >
                    {IconComponent && <IconComponent width={20} style={{ color: info.color }} />}
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                      {info.label}
                    </div>
                    <div className="text-sm text-zinc-200 font-medium mt-0.5 break-all">
                      {info.value}
                    </div>
                  </div>
                </a>
              );
            })}

            {/* Map placeholder */}
            <div className="glass rounded-2xl overflow-hidden h-[180px] relative gradient-border">
              <img
                src="https://picsum.photos/seed/karachi-map/600/300.jpg"
                alt="Location"
                className="w-full h-full object-cover opacity-40"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <LucideIcons.MapPin width={28} className="text-blue-400 mx-auto" />
                  <p className="text-xs text-zinc-400 mt-2">Lyari, Karachi</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className={`lg:col-span-3 ${isVisible ? 'animate-fade-right' : 'opacity-0'}`}>
            <form
              onSubmit={handleSubmit}
              className="glass rounded-2xl p-6 md:p-8 gradient-border space-y-5"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2 block">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="John Doe"
                    className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-3 text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-blue-500/40 focus:ring-1 focus:ring-blue-500/20 transition-all"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2 block">
                    Your Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    placeholder="john@example.com"
                    className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-3 text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-blue-500/40 focus:ring-1 focus:ring-blue-500/20 transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2 block">
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={5}
                  placeholder="Write your message here..."
                  className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-3 text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-blue-500/40 focus:ring-1 focus:ring-blue-500/20 transition-all resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                className="btn-primary w-full py-3.5 rounded-xl text-white font-semibold text-sm flex items-center justify-center gap-2"
              >
                {submitted ? (
                  <>
                    <LucideIcons.CheckCircle width={18} />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <LucideIcons.Send width={16} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
