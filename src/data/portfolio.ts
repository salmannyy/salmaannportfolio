export interface NavItem {
  id: string;
  label: string;
  icon: string;
}

export interface Skill {
  name: string;
  level: number;
  icon: string;
  color: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  description: string;
  icon: string;
}

export interface Project {
  title: string;
  category: string;
  image: string;
  description: string;
}

export interface ContactInfo {
  icon: string;
  label: string;
  value: string;
  href: string;
  color: string;
}



export const navItems: NavItem[] = [
  { id: 'home', label: 'Home', icon: 'Home' },
  { id: 'about', label: 'About', icon: 'User' },
  { id: 'skills', label: 'Skills', icon: 'Code2' },
  { id: 'education', label: 'Education', icon: 'GraduationCap' },
  { id: 'portfolio', label: 'Portfolio', icon: 'Briefcase' },
  { id: 'contact', label: 'Contact', icon: 'Mail' },
];

export const skills: Skill[] = [
  { name: 'MS Office', level: 85, icon: 'FileSpreadsheet', color: '#3b82f6' },
  { name: 'HTML', level: 80, icon: 'Code', color: '#f97316' },
  { name: 'CSS', level: 75, icon: 'Palette', color: '#06b6d4' },
  { name: 'JavaScript', level: 50, icon: 'Terminal', color: '#eab308' },
  { name: 'GitHub', level: 70, icon: 'Github', color: '#a1a1aa' },
  { name: 'SEO', level: 60, icon: 'Search', color: '#10b981' },
  { name: 'MySQL', level: 55, icon: 'Database', color: '#8b5cf6' },
  { name: 'Flutter', level: 70, icon: 'Smartphone', color: '#6366f1' },
  { name: 'React.js', level: 80, icon: 'Atom', color: '#06b6d4' },
];

export const education: Education[] = [
  {
    degree: 'Intermediate',
    institution: 'Government College',
    period: '2023 – 2024',
    description: 'Completed intermediate education with a focus on building a strong academic foundation for business studies.',
    icon: 'BookOpen',
  },
  {
    degree: 'Matriculation',
    institution: 'Pride Zone Academy, Lyari',
    period: '2021 – 2023',
    description: 'Successfully completed matriculation, developing discipline, time management, and a passion for learning.',
    icon: 'Award',
  },
];

export const portfolioProjects: Project[] = [
 
  {
    title: 'Personal Portfolio Website',
    category: 'Web Development',
    image: 'https://picsum.photos/seed/portfolio-web/600/400.jpg',
    description: 'A responsive portfolio built with HTML, CSS, and JavaScript.',
  },
  {
    title: 'Business Landing Page',
    category: 'UI/UX Design',
    image: 'https://picsum.photos/seed/business-land/600/400.jpg',
    description: 'Modern landing page design for a startup business.',
  },
  {
    title: 'Database Management System',
    category: 'MySQL / PHP',
    image: 'https://picsum.photos/seed/db-system/600/400.jpg',
    description: 'Student record management system using PHP and MySQL.',
  },
  {
    title: 'SEO Optimization Project',
    category: 'SEO',
    image: 'https://picsum.photos/seed/seo-proj/600/400.jpg',
    description: 'On-page and off-page SEO analysis for a local business.',
  },
];

export const contactInfo: ContactInfo[] = [
  { icon: 'Phone', label: 'Phone', value: '+92 3342067515', href: 'tel:+923342067515', color: '#3b82f6' },
  { icon: 'Mail', label: 'Email', value: 'salman.khanichi@gmail.com', href: 'mailto:salman.khanichi@gmail.com', color: '#8b5cf6' },
  { icon: 'MapPin', label: 'Location', value: 'Nawalane, Lyari, Karachi', href: '#', color: '#06b6d4' },
];
