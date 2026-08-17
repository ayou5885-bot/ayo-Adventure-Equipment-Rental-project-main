// All site content lives here so imagery and copy are easy to swap.
// Every business detail is fictional and for demonstration only.

export const IMAGES = {
  hero: 'https://images.pexels.com/photos/629159/pexels-photo-629159.jpeg?auto=compress&cs=tinysrgb&w=1920',
  heroAlt: 'Foggy mountain peaks surrounded by forests at dawn',

  // Featured gear categories
  camping: 'https://images.pexels.com/photos/15076999/pexels-photo-15076999.jpeg?auto=compress&cs=tinysrgb&w=1280',
  hiking: 'https://images.pexels.com/photos/1687514/pexels-photo-1687514.jpeg?auto=compress&cs=tinysrgb&w=1280',
  mountain: 'https://images.pexels.com/photos/8193927/pexels-photo-8193927.jpeg?auto=compress&cs=tinysrgb&w=1280',
  water: 'https://images.pexels.com/photos/5704472/pexels-photo-5704472.jpeg?auto=compress&cs=tinysrgb&w=1280',
  cooking: 'https://images.pexels.com/photos/6271469/pexels-photo-6271469.jpeg?auto=compress&cs=tinysrgb&w=1280',
  kits: 'https://images.pexels.com/photos/821750/pexels-photo-821750.jpeg?auto=compress&cs=tinysrgb&w=1280',

  // Build your adventure
  weekendCamping: 'https://images.pexels.com/photos/31861369/pexels-photo-31861369.jpeg?auto=compress&cs=tinysrgb&w=1100',
  mountainExpedition: 'https://images.pexels.com/photos/35760695/pexels-photo-35760695.jpeg?auto=compress&cs=tinysrgb&w=1100',
  waterAdventure: 'https://images.pexels.com/photos/9493260/pexels-photo-9493260.jpeg?auto=compress&cs=tinysrgb&w=1100',
  multiDayHike: 'https://images.pexels.com/photos/10771819/pexels-photo-10771819.jpeg?auto=compress&cs=tinysrgb&w=1100',

  // Collection products
  alpineTent: 'https://images.pexels.com/photos/38449244/pexels-photo-38449244.jpeg?auto=compress&cs=tinysrgb&w=1100',
  trailPack: 'https://images.pexels.com/photos/5531437/pexels-photo-5531437.jpeg?auto=compress&cs=tinysrgb&w=1100',
  summitSleeping: 'https://images.pexels.com/photos/19039998/pexels-photo-19039998.jpeg?auto=compress&cs=tinysrgb&w=1100',
  explorerKayak: 'https://images.pexels.com/photos/32465070/pexels-photo-32465070.jpeg?auto=compress&cs=tinysrgb&w=1100',
  campKitchen: 'https://images.pexels.com/photos/4909104/pexels-photo-4909104.jpeg?auto=compress&cs=tinysrgb&w=1100',
  ridgeBike: 'https://images.pexels.com/photos/700420/pexels-photo-700420.jpeg?auto=compress&cs=tinysrgb&w=1100',

  // Adventure stories
  story1: 'https://images.pexels.com/photos/28917755/pexels-photo-28917755.jpeg?auto=compress&cs=tinysrgb&w=1400',
  story2: 'https://images.pexels.com/photos/18193574/pexels-photo-18193574.jpeg?auto=compress&cs=tinysrgb&w=1400',
  story3: 'https://images.pexels.com/photos/29311667/pexels-photo-29311667.jpeg?auto=compress&cs=tinysrgb&w=1400',

  // Gallery
  gallery1: 'https://images.pexels.com/photos/12310955/pexels-photo-12310955.jpeg?auto=compress&cs=tinysrgb&w=1200',
  gallery2: 'https://images.pexels.com/photos/9629915/pexels-photo-9629915.jpeg?auto=compress&cs=tinysrgb&w=1200',
  gallery3: 'https://images.pexels.com/photos/30439251/pexels-photo-30439251.jpeg?auto=compress&cs=tinysrgb&w=1200',
  gallery4: 'https://images.pexels.com/photos/15049754/pexels-photo-15049754.jpeg?auto=compress&cs=tinysrgb&w=1200',
  gallery5: 'https://images.pexels.com/photos/15306971/pexels-photo-15306971.jpeg?auto=compress&cs=tinysrgb&w=1200',
  gallery6: 'https://images.pexels.com/photos/33054066/pexels-photo-33054066.png?auto=compress&cs=tinysrgb&w=1200',
  gallery7: 'https://images.pexels.com/photos/8968390/pexels-photo-8968390.jpeg?auto=compress&cs=tinysrgb&w=1200',
  gallery8: 'https://images.pexels.com/photos/18261765/pexels-photo-18261765.jpeg?auto=compress&cs=tinysrgb&w=1200',

  // About
  about: 'https://images.pexels.com/photos/14040199/pexels-photo-14040199.jpeg?auto=compress&cs=tinysrgb&w=1400',

  // Final CTA
  finalCta: 'https://images.pexels.com/photos/28624263/pexels-photo-28624263.jpeg?auto=compress&cs=tinysrgb&w=1920',
};

export const NAV_LINKS = [
  { label: 'Gear', href: '#gear' },
  { label: 'Adventures', href: '#adventures' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Stories', href: '#stories' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const GEAR_CATEGORIES = [
  {
    name: 'Camping',
    description: 'Shelters, sleep systems and camp comfort built for the wild.',
    image: IMAGES.camping,
    count: '14 items',
  },
  {
    name: 'Hiking',
    description: 'Trail-ready packs, poles and layering for any distance.',
    image: IMAGES.hiking,
    count: '11 items',
  },
  {
    name: 'Mountain',
    description: 'Technical gear for altitude, rock and unpredictable weather.',
    image: IMAGES.mountain,
    count: '9 items',
  },
  {
    name: 'Water',
    description: 'Kayaks, boards and dry kit for lakes, rivers and coast.',
    image: IMAGES.water,
    count: '8 items',
  },
  {
    name: 'Cooking',
    description: 'Compact stoves, cookware and camp kitchen essentials.',
    image: IMAGES.cooking,
    count: '12 items',
  },
  {
    name: 'Adventure Kits',
    description: 'Pre-built bundles curated for specific trips and terrain.',
    image: IMAGES.kits,
    count: '6 kits',
  },
];

export const ADVENTURES = [
  {
    id: 'weekend-camping',
    label: 'Weekend Camping',
    image: IMAGES.weekendCamping,
    blurb: 'Two nights. One ridge. Everything you need to disappear for the weekend.',
    gear: ['Lightweight Tent', 'Sleeping Bag', 'Portable Stove', 'Camping Chair', 'Headlamp'],
  },
  {
    id: 'mountain-expedition',
    label: 'Mountain Expedition',
    image: IMAGES.mountainExpedition,
    blurb: 'High altitude, thin air and a route that demands respect. We bring the weight.',
    gear: ['4-Season Tent', 'Insulated Sleeping System', 'Crampons', 'Ice Axe', 'Harness', 'GPS Beacon'],
  },
  {
    id: 'water-adventure',
    label: 'Water Adventure',
    image: IMAGES.waterAdventure,
    blurb: 'Flat water, slow current and a horizon that keeps pulling you forward.',
    gear: ['Touring Kayak', 'Buoyancy Aid', 'Dry Bags', 'Paddle', 'Waterproof Map Case'],
  },
  {
    id: 'multi-day-hike',
    label: 'Multi-Day Hike',
    image: IMAGES.multiDayHike,
    blurb: 'Four days on the trail. Light pack, long views, zero compromises.',
    gear: ['Trail Pack 60L', 'Trekking Poles', 'Water Filter', 'Trail Kitchen', 'Lightweight Shelter'],
  },
];

export const COLLECTION = [
  {
    name: 'AYO Alpine Tent',
    category: 'Camping',
    description: 'Three-season, two-person shelter that shrugs off wind and weather.',
    price: 24,
    image: IMAGES.alpineTent,
  },
  {
    name: 'AYO Trail Pack',
    category: 'Hiking',
    description: 'A 60-litre load-hauler with a harness that disappears on long days.',
    price: 18,
    image: IMAGES.trailPack,
  },
  {
    name: 'AYO Summit Sleeping System',
    category: 'Mountain',
    description: 'Sub-zero rated bag and pad combo for nights above the treeline.',
    price: 21,
    image: IMAGES.summitSleeping,
  },
  {
    name: 'AYO Explorer Kayak',
    category: 'Water',
    description: 'Stable touring kayak with storage for a full day on the water.',
    price: 32,
    image: IMAGES.explorerKayak,
  },
  {
    name: 'AYO Camp Kitchen',
    category: 'Cooking',
    description: 'Stove, cookset and prep surface that packs into a single bag.',
    price: 15,
    image: IMAGES.campKitchen,
  },
  {
    name: 'AYO Ridge Bike',
    category: 'Mountain',
    description: 'Trail-ready hardtail tuned for long climbs and loose descents.',
    price: 38,
    image: IMAGES.ridgeBike,
  },
];

export const STEPS = [
  {
    number: '01',
    title: 'Choose',
    description: 'Pick the adventure that calls. We map the gear to the terrain.',
  },
  {
    number: '02',
    title: 'Reserve',
    description: 'Select your equipment and lock in your dates in minutes.',
  },
  {
    number: '03',
    title: 'Collect',
    description: 'Pick up clean, checked and ready-to-go gear at your collection point.',
  },
  {
    number: '04',
    title: 'Explore',
    description: 'Step off the grid. Go make the memory. We handle the rest.',
  },
];

export const STORIES = [
  {
    kicker: 'Mountain · 3 days',
    headline: '42 KM.\n3 DAYS.\nONE RIDGE.',
    excerpt:
      'We left the trailhead before dawn with packs we did not own and a route sketched on the back of a map. By the second night the ridge had narrowed to a spine of rock and sky, and the only sound was wind moving through the gap. We slept in a shelter we would return on Monday.',
    image: IMAGES.story1,
  },
  {
    kicker: 'Trail · Solo',
    headline: 'SHE WALKED\nUNTIL THE MAP\nRAN OUT.',
    excerpt:
      'Five days, one pack, and a trail that kept climbing past the last marker on the guide. She carried nothing she would not use and nothing she could not replace at the next town. The point was not the distance. The point was how light it felt.',
    image: IMAGES.story2,
  },
  {
    kicker: 'Water · Dusk',
    headline: 'THE LAKE\nHELD THE\nLAST LIGHT.',
    excerpt:
      'Three boats, a glassy lake, and a sun that took its time going down. They paddled until the water turned to copper and the shoreline became a silhouette. Nobody spoke for the final mile. Some trips are measured in distance. This one was measured in quiet.',
    image: IMAGES.story3,
  },
];

export const BENEFITS = [
  {
    title: 'Premium Equipment',
    description: 'Carefully selected equipment designed for real outdoor adventures.',
    icon: 'Tent',
  },
  {
    title: 'Less To Carry',
    description: 'Rent what you need without filling your garage with equipment.',
    icon: 'Package',
  },
  {
    title: 'Ready For The Wild',
    description: 'Equipment is prepared and checked before every rental.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Adventure Without Ownership',
    description: 'Experience more without owning everything.',
    icon: 'Compass',
  },
];

export const STATS = [
  { value: '2,400+', label: 'Adventures equipped' },
  { value: '48+', label: 'Gear options' },
  { value: '17', label: 'Adventure routes' },
  { value: '98%', label: 'Demo satisfaction rate' },
];

export const GALLERY = [
  { src: IMAGES.gallery1, alt: 'Snow-capped mountain peaks under a dramatic cloudy sky', span: 'tall' },
  { src: IMAGES.gallery2, alt: 'Two hikers with backpacks on a dense forest path', span: 'wide' },
  { src: IMAGES.gallery3, alt: 'Tranquil lake with mist rising over forested hills', span: 'normal' },
  { src: IMAGES.gallery4, alt: 'Mountain biker mid-air on an autumn forest trail', span: 'normal' },
  { src: IMAGES.gallery5, alt: 'Outdoor kitchen setup overlooking a mountain range at sunset', span: 'wide' },
  { src: IMAGES.gallery6, alt: 'Mountain campsite at dusk with colorful tents', span: 'tall' },
  { src: IMAGES.gallery7, alt: 'Foggy mountain lake surrounded by misty peaks', span: 'normal' },
  { src: IMAGES.gallery8, alt: 'Mountain peak partially obscured by clouds', span: 'normal' },
];
