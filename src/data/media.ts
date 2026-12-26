import burnRate from '../assets/burn-rate.jpg';
import watching from '../assets/social-network.jpg';
import watchingNarrow from '../assets/social-network-narrow.jpg';

export const book = {
  title: 'Burn Rate: Launching a Startup and Losing My Mind',
  author: 'Andy Dunn',
  url: 'https://www.barnesandnoble.com/w/burn-rate-andy-dunn/1139996505',
  description:
    'Recounts how Andy Dunn built Bonobos while living with bipolar disorder, and what that showed him about startup pressure and mental health.',
  image: burnRate,
  alt: 'Cover of Burn Rate by Andy Dunn',
};

export const video = {
  title: 'The Social Network',
  description: 'Follows Mark Zuckerberg’s creation of Facebook and the two lawsuits that fractured his friendships.',
  url: 'https://www.imdb.com/title/tt1285016/',
  image: watching,
  // Near-square crop for small screens that keeps the whole title.
  imageNarrow: watchingNarrow,
  alt: 'Title art for The Social Network',
};
