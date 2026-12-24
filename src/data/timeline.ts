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
  /** Image box fill, for `contain` images that have their own background. */
  background?: string;
  /** 600px description instead of 480px. */
  wide?: boolean;
}

/** Oldest first. */
export const timeline: TimelineEntry[] = [
  {
    date: 'Sep 2021',
    title: 'Enroll at Northern Valley Demarest',
    description: 'Played baseball, made some friends, and studied occasionally.',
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
      'Built an e-commerce store with my friend selling grip-strength products. $2k in revenue over 7 months.',
    image: lumegrip,
    alt: 'Lumegrip logo',
    fit: 'cover',
  },
  {
    date: 'Jun 2025',
    title: 'Growth at Radiance',
    description:
      'Joined my step-aunt’s company, Radiance, as a growth intern, making social media campaigns and doing business dev tasks.',
    image: radiance,
    alt: 'Radiance logo',
    fit: 'cover',
  },
  {
    date: 'Aug 2025',
    title: 'Enroll at Lehigh',
    description:
      'Enrolled at Lehigh as a finance major. Fell in love with AI over winter break and switched to business analytics and marketing. Made great friends, joined a fraternity (Delta Upsilon), and got decently involved.',
    image: lehigh,
    alt: 'Lehigh University logo',
    fit: 'contain',
    background: '#542104', // sampled from the logo file (sRGB)
    wide: true,
  },
  {
    date: 'Aug 2026',
    title: 'AI Club',
    description: 'Alumni relations chair and Swiss Army knife for Lehigh’s AI club.',
    image: aiClub,
    alt: 'Lehigh AI club logo',
    fit: 'cover',
  },
  {
    date: 'Dec 2026',
    title: 'Content creation',
    description: 'Started posting content chasing my dream of building or joining a startup full-time.',
    image: contentCreation,
    alt: 'Ben’s Instagram profile photo',
    fit: 'cover',
  },
  {
    date: 'Jan 2027',
    title: 'Levyr',
    description:
      'Currently building Levyr, an open-source, end-to-end networking application to replace your expensive outreach platform. Releasing in January 2027.',
    image: levyr,
    alt: 'Levyr icon',
    fit: 'cover',
    wide: true,
  },
];
