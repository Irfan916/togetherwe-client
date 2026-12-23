export const siteConfig = {
  name: "TogetherWe",
  tagline: "Together for a Better Tomorrow",
  description:
    "A community-driven platform to create, join and track social service events in your area.",
  email: "hello@togetherwe.org.bd",
  phone: "+880 1712-345678",
  address: "Mirpur 10, Dhaka, Bangladesh",
  // One source of truth for community numbers, used on every page.
  stats: [
    { value: "120+", label: "Events Organized" },
    { value: "850+", label: "Volunteers" },
    { value: "45+", label: "Communities" },
    { value: "25+", label: "Active Campaigns" },
  ],
} as const;

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;

export const images = {
  hero: img("photo-1416879595882-3373a0480b5b"),
  volunteers: img("photo-1559027615-cd4628902d4a"),
  hands: img("photo-1593113598332-cd288d649433"),
  children: img("photo-1488521787991-ed7bbaae773c"),
  community: img("photo-1469571486292-0ba58a3f068b"),
  friends: img("photo-1529156069898-49953e39b3ac"),
  charity: img("photo-1544027993-37dbfe43562a"),
  cleanup: img("photo-1618477461853-cf6ed80faba5"),
  donation: img("photo-1532629345422-7515f3d16bb6"),
  food: img("photo-1593113646773-028c64a8f1b8"),
  blood: img("photo-1615461066841-6116e61058f4"),
  education: img("photo-1503676260728-1c00da094a0b"),
  team: img("photo-1523240795612-9a054b0db644"),
  nature: img("photo-1441974231531-c6227db76b6e"),
} as const;

export const galleryImages = [
  { src: images.volunteers, alt: "Volunteers working together outdoors", caption: "Community Cleanup, Dhanmondi" },
  { src: images.hero, alt: "Planting a young tree", caption: "Tree Plantation Drive, Mohammadpur" },
  { src: images.food, alt: "Volunteers packing food parcels", caption: "Food Distribution, New Market" },
  { src: images.children, alt: "Children smiling at a community event", caption: "Charity Event, Uttara" },
  { src: images.donation, alt: "Donation boxes ready to hand out", caption: "Winter Clothes Distribution, Mirpur 10" },
  { src: images.community, alt: "A large group of community members", caption: "Volunteer Meetup, Dhaka" },
  { src: images.education, alt: "Books and learning materials", caption: "Free Learning Camp, Mirpur" },
  { src: images.friends, alt: "Friends laughing together", caption: "Community Day, Gulshan" },
] as const;
