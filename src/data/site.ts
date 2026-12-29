/** Site-wide facts and links. Edit here, not in individual pages. */
export const site = {
  name: 'Another Tech Meetup',
  tagline: 'Technology. Curiosity. Community.',
  description:
    'Another Tech Meetup is an independent technology community founded in Panama City, Florida, in 2023. Returning in 2027 with three seasonal gatherings: Spring, Summer and Fall. Open to everyone.',
  location: 'Panama City, Florida',
  founders: ['Sam Rodriguez', 'Sammie Walker'],
  established: 2023,
  returning: 2027,
  email: 'hello@anothertechmeetup.com',
  social: [
    { label: 'Instagram', handle: '@anothertechmeetup', url: 'https://www.instagram.com/anothertechmeetup/' },
    { label: 'Facebook', handle: 'Another Tech Meetup', url: 'https://www.facebook.com/profile.php?id=100095130699633' },
  ],
  interview: {
    title: 'Member Feature: Sam Rodriguez',
    publisher: 'My Space Downtown',
    author: 'Jean Kindem',
    year: 2023,
    url: 'https://myspacedowntown.com/enter-blog/member-feature-sam-rodriguez',
  },
} as const;

export const nav = [
  { label: 'Meetups', href: '/meetups/' },
  { label: 'About', href: '/about/' },
  { label: 'Archive', href: '/archive/' },
  { label: 'Photos', href: '/photos/' },
  { label: 'Get involved', href: '/get-involved/' },
] as const;
