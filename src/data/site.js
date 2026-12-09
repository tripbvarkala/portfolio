import photos from './photos.json';

export const site = {
  name: 'Trip B Varkala',
  whatsapp: '917907332514',
  phone: '+91 79073 32514',
  phoneHref: 'tel:+917907332514',
  domain: 'https://tripbvarkala.com',
  email: 'hello@example.com', // PLACEHOLDER
  address: 'Thiruvambadi Rd, Kurakkanni, Varkala, Kerala 695141, India',
  mapsUrl: 'https://maps.app.goo.gl/EwdFF2QYMYo2bZpA9?g_st=aw',
  mapsEmbedUrl: 'https://maps.google.com/maps?q=Trip+b+varkala,+Thiruvambadi+Rd,+Kurakkanni,+Varkala,+Keralam+695141&z=16&output=embed',
  socials: { Instagram: '#', Facebook: '#' }, // PLACEHOLDER
};

export const messages = {
  general: 'Hi Trip B Varkala! I would like to know more about your services.',
  stays: 'Hi, I would like to enquire about available rooms and pricing.',
  surfing: 'Hi, I would like to know more about your surfing sessions.',
  kayaking: 'Hi, I would like to enquire about your kayaking experiences.',
  yoga: 'Hi, I would like to know more about your yoga sessions.',
  rentals: 'Hi, I would like to enquire about scooter and bike rentals.',
};

export const picks = photos;

export function getPhoto(key) {
  const p = picks[key];
  if (!p) throw new Error('Unknown photo: ' + key);
  return p;
}

export function waLink(service = 'general', item = '') {
  const text = messages[service] + (item ? ` I'm interested in: ${item}.` : '');
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Experiences', to: '/#experiences', isExperiences: true },
  { label: 'About Us', to: '/about/' },
  { label: 'Contact', to: '/contact/' },
];

export const services = [
  { id: 'stays', name: 'Rooms & Stays', short: 'Stays', url: '/stays/', button: 'Enquire About Rooms', photo: 'cottage', line: 'Wake up to palms and sea air.' },
  { id: 'surfing', name: 'Surfing', short: 'Surf', url: '/surfing/', button: 'Enquire About Surfing', photo: 'surf', line: 'Learn on warm Arabian Sea waves.' },
  { id: 'kayaking', name: 'Kayaking', short: 'Kayak', url: '/kayaking/', button: 'Enquire About Kayaking', photo: 'kayak', line: 'Paddle quiet backwaters and mangroves.' },
  { id: 'yoga', name: 'Yoga & Wellness', short: 'Yoga', url: '/yoga/', button: 'Enquire About Sessions', photo: 'yogaSunset', line: 'Breathe with the tide.' },
  { id: 'rentals', name: 'Scooter & Bike Rentals', short: 'Ride', url: '/rentals/', button: 'Enquire About Rentals', photo: 'ride', line: 'Take the coast road at your pace.' },
];

export const places = [
  { name: 'North Cliff', type: 'coast', photo: '/assets/images/places/north-cliff.webp', alt: 'Palm-topped red cliffs of North Cliff overlooking golden sand and ocean waves', lat: 8.7405, lon: 76.7032, note: 'Cafés and sea views along the red cliff path.' },
  { name: 'Papanasam Beach', type: 'coast', photo: '/assets/images/places/papanasam-beach.webp', alt: 'Travellers sitting on Papanasam Beach sand facing ocean waves and red cliffs', lat: 8.7325, lon: 76.7055, note: 'The main beach, known for its natural spring.' },
  { name: 'Black Beach', type: 'coast', photo: '/assets/images/places/black-beach.webp', alt: 'Rocky shoreline beneath palm-lined coastal cliffs at Black Beach', lat: 8.7455, lon: 76.6990, note: 'Quieter sand below the northern cliffs.' },
  { name: 'Janardana Swami Temple', type: 'culture', photo: '/assets/images/places/janardana-swami-temple.webp', alt: 'Traditional South Indian temple gopuram gateway at Janardana Swami Temple', lat: 8.7318, lon: 76.7120, note: 'A centuries-old temple close to the beach.' },
  { name: 'Anjengo Fort', type: 'culture', photo: '/assets/images/places/anjengo-fort.webp', alt: 'Historic stone walls of Anjengo Fort surrounded by palms beside the sea', lat: 8.6670, lon: 76.7575, note: 'Old coastal fort walls south of town.' },
  { name: 'Kappil', type: 'water', photo: '/assets/images/places/kappil-backwaters.webp', alt: 'Coconut palms lining the calm backwaters at Kappil', lat: 8.7800, lon: 76.6760, note: 'Where backwater and sea sit side by side.' },
  { name: 'Mangrove channels', type: 'water', photo: '/assets/images/places/mangrove-channels.webp', alt: 'Calm green mangrove channel framed by coastal foliage and palms', lat: 8.8100, lon: 76.6600, note: 'Narrow green channels, best by paddle.' },
  { name: 'Edava', type: 'hidden', photo: '/assets/images/places/edava-coast.webp', alt: 'Brick coastal cliff walkway overlooking quiet northern beaches near Edava', lat: 8.7620, lon: 76.6905, note: 'Lightly visited beaches north of the cliff.' },
  { name: 'Ponnumthuruthu', type: 'hidden', photo: '/assets/images/places/ponnumthuruthu-island.webp', alt: 'Small palm-covered island across calm backwaters with a wooden boat at Ponnumthuruthu', lat: 8.6960, lon: 76.7420, note: 'A small island reached by boat.' },
];
