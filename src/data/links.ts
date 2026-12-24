export const links = {
  instagram: 'https://www.instagram.com/bkron.ai/',
  linkedin: 'https://www.linkedin.com/in/benkronfeld/',
  github: 'https://github.com/benkronfeld',
  resume: '/resume.pdf',
  levyr: 'https://www.levyr.network/',
  email: 'mailto:ben.e.kronfeld@gmail.com',
} as const;

/** Links shown in both the header and the footer. */
export const navLinks = [
  { label: 'Instagram', href: links.instagram },
  { label: 'LinkedIn', href: links.linkedin },
  { label: 'GitHub', href: links.github },
  { label: 'Resume', href: links.resume },
];
