import type { ImageMetadata } from 'astro';
import northernValley from '../assets/northern-valley.png';
import bkronEats from '../assets/bkron-eats.png';
import lumegrip from '../assets/lumegrip.png';
import radiance from '../assets/radiance.png';
import lehigh from '../assets/lehigh.jpg';
import aiClub from '../assets/ai-club.jpg';
import contentCreation from '../assets/content-creation.jpg';
import levyr from '../assets/levyr.png';

export interface TimelineEntry {
  date: string;
  title: string;
  description: string;
  image: ImageMetadata;
  alt: string;
  fit: 'contain' | 'cover';
  /** Image box fill: the image’s own background colour, when it isn’t white. */
  background?: string;
  /** Fade the image’s edges into the fill, where its background isn’t one flat colour. */
  feather?: boolean;
  /** Size of the image relative to the box, when not the usual 0.75. */
  scale?: number;
}

/** Oldest first. */
export const timeline: TimelineEntry[] = [
  {
    date: 'Sep 2021',
    title: 'Enroll at Northern Valley Demarest',
    description: 'Played baseball, made some friends, and studied from time to time.',
    image: northernValley,
    alt: 'Northern Valley Demarest logo',
    fit: 'contain',
  },
  {
    date: 'Sep 2021',
    title: 'BKron Eats',
    description: 'Started a food review Instagram page. My main identity throughout high school.',
    image: bkronEats,
    alt: 'BKron Eats logo',
    fit: 'contain',
  },
  {
    date: 'Oct 2023',
    title: 'Lumegrip',
    description:
      'Built an e-commerce store selling grip-strength products. $2k in revenue over 7 months.',
    image: lumegrip,
    alt: 'Lumegrip logo',
    fit: 'cover',
    background: '#000',
  },
  {
    date: 'Jun 2025',
    title: 'Growth at Radiance',
    description:
      'Joined my step-aunt’s company, Radiance, as a growth intern, making social media campaigns.',
    image: radiance,
    alt: 'Radiance logo',
    fit: 'cover',
    background: '#191919',
  },
  {
    date: 'Aug 2025',
    title: 'Enroll at Lehigh',
    description:
      'Enrolled as a business analytics and marketing major. Made friends, joined a frat, and got involved.',
    image: lehigh,
    alt: 'Lehigh University logo',
    fit: 'contain',
    background: '#542104', // sampled from the logo file (sRGB)
  },
  {
    date: 'Aug 2026',
    title: 'AI Club',
    description: 'Alumni relations chair and Swiss Army knife for Lehigh’s biggest student organization.',
    image: aiClub,
    alt: 'Lehigh AI club logo',
    fit: 'cover',
    background: '#46190a',
    feather: true,
  },
  {
    date: 'Dec 2026',
    title: 'Content creation',
    description: 'Started posting content chasing my dream of building or joining a startup full-time.',
    image: contentCreation,
    alt: 'Ben’s Instagram profile photo',
    fit: 'cover',
    background: '#000',
  },
  {
    date: 'Dec 2026',
    title: 'Levyr',
    description:
      'Built Levyr, a personal networking and outreach platform to replace expensive existing tools.',
    image: levyr,
    alt: 'Levyr icon',
    fit: 'cover',
    background: '#000',
    scale: 0.9375, // 25% larger than the others
  },
];
