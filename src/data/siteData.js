export const navItems = [
  { key: 'accommodation', label: 'Rooms' },
  { key: 'rides', label: 'Rides' },
  { key: 'marketplace', label: 'Marketplace' },
  { key: 'jobs', label: 'Jobs' },
  { key: 'events', label: 'Events' },
  { key: 'dating', label: 'Dating' },
];

export const posts = {
  accommodation: [
    { id: 'acc-1', title: '1 Roommate Needed Near Campus', subtitle: '$500/month • Available Next Month', location: 'Chicago, IL 60616', user: 'Rahul K.' },
    { id: 'acc-2', title: 'Shared Apartment Available', subtitle: '$650/month • Utilities Included', location: 'Dallas, TX 75201', user: 'Priya S.' },
    { id: 'acc-3', title: 'Short-Term Room for Summer', subtitle: '$700/month • Furnished', location: 'Boston, MA 02118', user: 'Shreya P.' },
  ],
  rides: [
    { id: 'ride-1', title: 'City to City Ride Available', subtitle: 'Saturday • 3 Seats • $20', location: 'New York, NY 10001 → New Jersey', user: 'Arjun P.' },
    { id: 'ride-2', title: 'Need Ride to Airport', subtitle: 'Friday 6:30 PM', location: 'Atlanta, GA 30303', user: 'Neha R.' },
    { id: 'ride-3', title: 'Weekend Ride Share', subtitle: 'Round Trip • Gas Split', location: 'Austin, TX 78701', user: 'Vamsi K.' },
  ],
  marketplace: [
    { id: 'market-1', title: 'Study Table + Chair', subtitle: '$40 • Good Condition', location: 'Phoenix, AZ 85004', user: 'Kiran M.' },
    { id: 'market-2', title: 'Winter Jacket', subtitle: '$25 • Size M', location: 'Boston, MA 02118', user: 'Akhil V.' },
    { id: 'market-3', title: 'Rice Cooker + Utensils', subtitle: '$30 • Bundle', location: 'Seattle, WA 98101', user: 'Deepa N.' },
  ],
  jobs: [
    { id: 'job-1', title: 'Part-Time Cashier Needed', subtitle: '$16/hour • Evening Shift', location: 'Edison, NJ 08817', user: 'Patel Grocers' },
    { id: 'job-2', title: 'Full-Time IT Support Role', subtitle: 'Immediate Opening • Full-Time', location: 'Austin, TX 78701', user: 'Venkat R.' },
    { id: 'job-3', title: 'Restaurant Weekend Staff', subtitle: 'Flexible Hours', location: 'Chicago, IL 60616', user: 'Tandoor House' },
  ],
  events: [
    { id: 'event-1', title: 'Sunday Cricket Match', subtitle: '10 AM • Need 8 Players', location: 'San Jose, CA 95112', user: 'Cricket Club' },
    { id: 'event-2', title: 'Volleyball Meetup', subtitle: 'Friday 7 PM', location: 'Seattle, WA 98101', user: 'Sports Group' },
    { id: 'event-3', title: 'Ugadi Community Dinner', subtitle: 'Family Friendly Event', location: 'Dallas, TX 75201', user: 'Telugu Association' },
  ],
};

export const heroStats = [
  { title: 'Accommodation', text: 'Find roommates, shared housing, temporary stays, subleases, and city-based room options.' },
  { title: 'Rides', text: 'Get airport rides, daily commute help, intercity travel partners, and shared trip options.' },
  { title: 'Jobs', text: 'Discover part-time jobs, full-time roles, referrals, internships, and local work opportunities.' },
  { title: 'Marketplace', text: 'Buy and sell useful items like furniture, kitchen essentials, electronics, books, and winter wear.' },
  { title: 'Events', text: 'Join cricket, volleyball, meetups, cultural gatherings, celebrations, and local community activities.' },
  { title: 'Dating', text: 'Meet Indian singles, create a profile, connect safely, and build friendships or meaningful relationships.' },
];

export const conversations = [
  {
    name: 'Ananya',
    meta: 'Dating Match',
    unread: 2,
    messages: [
      { sender: 'them', text: 'Hi! I saw your profile and wanted to connect.' },
      { sender: 'me', text: 'Hi Ananya, nice to connect with you.' },
    ],
  },
  {
    name: 'Rahul K.',
    meta: 'Room Post',
    unread: 1,
    messages: [
      { sender: 'them', text: 'The room is still available from next month.' },
      { sender: 'me', text: 'Can you share rent and utilities details?' },
    ],
  },
  {
    name: 'Patel Grocers',
    meta: 'Job Post',
    unread: 3,
    messages: [
      { sender: 'them', text: 'We are hiring for evening and weekend shifts.' },
      { sender: 'me', text: 'I am interested in the part-time role.' },
    ],
  },
];

export const datingProfiles = [
  {
    name: 'Ananya',
    age: 24,
    role: 'Working Professional',
    bio: 'Love cricket, chai, road trips, and meeting new people.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Rohit',
    age: 26,
    role: 'Graduate Student',
    bio: 'Gym, volleyball, movies, and exploring new cities.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop',
  },
];
