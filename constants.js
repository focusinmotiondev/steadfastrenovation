// ═══════════════════════════════════════════════════════════════
// STEADFAST RENOVATION LTD — Theme & Constants
// ═══════════════════════════════════════════════════════════════

export const C = {
  accent: "#C9A96E",
  accentLight: "#D4BC88",
  accentDark: "#B8944F",
  bg: "#F7F5F0",
  bgAlt: "#EFEAE3",
  bgDark: "#1A1A1A",
  white: "#FFFFFF",
  text: "#1A1A1A",
  textMid: "#5C5549",
  textLight: "#8A8279",
  border: "#E2DDD5",
  borderLight: "#EDEBE6",
};

export const NAV_ITEMS = [
  { label: "Home", page: "home" },
  { label: "Services", page: "services" },
  { label: "Projects", page: "projects" },
  { label: "Before & After", page: "beforeafter" },
  { label: "About", page: "about" },
  { label: "Contact", page: "contact" },
];

export const SERVICES = [
  { title: "Kitchens", slug: "kitchen", desc: "Custom cabinetry, premium countertops, modern layouts, and smart storage solutions designed around how you actually cook and live.", img: "/images/kitchen-white-marble-island.png", features: ["Custom Cabinetry", "Countertop Installation", "Island Design", "Appliance Integration", "Lighting Design", "Plumbing Upgrades"] },
  { title: "Bathrooms", slug: "bathroom", desc: "Spa-inspired ensuites, powder rooms, and family bathrooms featuring heated floors, frameless glass, and luxury tile work.", img: "/images/bathroom-marble-tub-shower.png", features: ["Walk-in Showers", "Freestanding Tubs", "Heated Floors", "Custom Vanities", "Tile Work", "Fixture Upgrades"] },
  { title: "Basements", slug: "basement", desc: "From unfinished shells to entertainment hubs, home offices, gyms, or income-generating apartments. We maximize every square foot.", img: "/images/basement-entertainment-fireplace.png", features: ["Home Theatres", "Wet Bars", "Home Offices", "Guest Suites", "Gym Spaces", "Egress Windows"] },
  { title: "Full Home", slug: "full", desc: "Complete interior and exterior transformations. We handle structural changes, open-concept conversions, additions, and everything in between.", img: "/images/foyer-columns.png", features: ["Open Concept", "Structural Changes", "Second Storeys", "Whole-Home Design", "Permit Management", "Trade Coordination"] },
  { title: "Custom Builds", slug: "custom", desc: "Purpose-built spaces designed from the ground up. Home offices, laneway suites, garage conversions, and bespoke additions.", img: "/images/living-room-stone-fireplace.png", features: ["Laneway Suites", "Garage Conversions", "Home Additions", "ADU Construction", "Custom Design", "Zoning Support"] },
  { title: "Exterior", slug: "exterior", desc: "Curb appeal that lasts. Siding, roofing, windows, doors, decks, landscaping, and outdoor living spaces built for Canadian weather.", img: "/images/door-after.png", features: ["Siding & Cladding", "Roofing", "Windows & Doors", "Decks & Patios", "Landscaping", "Outdoor Kitchens"] },
];

export const PROJECTS = [
  { title: "Modern Kitchen", sub: "White cabinetry, marble countertops, crystal pendant lighting", category: "Kitchen", img: "/images/kitchen-white-crystal-pendant.png" },
  { title: "Luxury Bathroom", sub: "Walk-in shower, marble tile, frameless glass enclosure", category: "Bathroom", img: "/images/bathroom-marble-shower.png" },
  { title: "Basement Entertainment", sub: "3D geometric tile, electric fireplace, custom TV wall", category: "Basement", img: "/images/basement-entertainment-fireplace.png" },
  { title: "Custom Staircase", sub: "Curved iron balusters, hardwood treads, geometric accent wall", category: "Full Home", img: "/images/staircase-geometric-tile.png" },
  { title: "Powder Room", sub: "Fluted accent wall, vessel sink, gold-framed mirror", category: "Bathroom", img: "/images/powder-room-vessel-sink.png" },
  { title: "Kitchen Renovation", sub: "Grey cabinets, quartz countertops, stainless appliances", category: "Kitchen", img: "/images/kitchen-grey-cabinets.png" },
  { title: "Full Home Interior", sub: "Open concept, columns, coffered ceilings, hardwood floors", category: "Full Home", img: "/images/foyer-columns.png" },
  { title: "Entertainment Wall", sub: "Black fluted panels, LED strips, integrated TV mount", category: "Custom", img: "/images/entertainment-unit-dark.png" },
  { title: "Master Bathroom", sub: "Soaker tub, glass shower, marble tile, rain shower panel", category: "Bathroom", img: "/images/bathroom-soaker-tub.png" },
  { title: "Grand Staircase", sub: "Curved design, iron spindles, white columns, hardwood", category: "Full Home", img: "/images/staircase-grand-curved.png" },
  { title: "Kitchen Remodel", sub: "Cream cabinets, marble backsplash, stainless hood, island", category: "Kitchen", img: "/images/kitchen-cream-cabinets.png" },
  { title: "Basement Lounge", sub: "Coffered ceiling, wainscoting, open layout, hardwood", category: "Basement", img: "/images/basement-coffered-ceiling.png" },
  { title: "Home Gym", sub: "Treadmill, Echo Bike, ceiling-mounted TV, floor-to-ceiling windows", category: "Custom", img: "/images/home-gym.png" },
  { title: "Stone Fireplace", sub: "Stone surround, wood beam ceiling, chandelier, mounted TV", category: "Custom", img: "/images/living-room-stone-fireplace.png" },
  { title: "Bathroom Vanity", sub: "LED mirror, navy vanity, marble countertop, grey tile", category: "Bathroom", img: "/images/bathroom-grey-led-mirror.png" },
  { title: "Kitchen Design", sub: "White cabinets, grey counters, black crown molding, pendants", category: "Kitchen", img: "/images/kitchen-white-pendants.png" },
  { title: "Marble Kitchen", sub: "Full marble island, gold cage pendant, velvet bar stools", category: "Kitchen", img: "/images/kitchen-marble-island-wide.png" },
  { title: "Kitchen with Patio", sub: "White marble counters, natural light, patio door access", category: "Kitchen", img: "/images/kitchen-marble-patio.png" },
  { title: "Crystal Kitchen", sub: "Crystal chandelier, quartz waterfall island, gas range", category: "Kitchen", img: "/images/kitchen-crystal-chandelier.png" },
  { title: "Master Bedroom", sub: "Tufted headboard, hardwood floors, recessed lighting", category: "Full Home", img: "/images/bedroom-master-tufted.png" },
  { title: "Custom Bar", sub: "Built-in shelving, wine fridge, glass-front cabinets", category: "Custom", img: "/images/bar-custom-builtin.png" },
  { title: "Black Powder Room", sub: "Fluted panels, gold arch mirror, black vessel sink", category: "Bathroom", img: "/images/powder-room-black-gold.png" },
  { title: "Entertainment Feature", sub: "Black fluted panels, LED accents, floating console", category: "Custom", img: "/images/entertainment-wall-black-fluted.png" },
];

// Before & After — real project photos
export const BEFORE_AFTER = [
  { title: "Front Door Upgrade", before: "/images/door-before.png", after: "/images/door-after.png", video: "/images/door-before-after.mp4", featured: true },
  { title: "Fireplace Feature Wall", before: "/images/fireplace-before.png", after: "/images/entertainment-wall-black-fluted.png" },
  { title: "Basement Transformation", before: "/images/basement-framing.png", after: "/images/basement-entertainment-fireplace.png" },
];

// In-progress / crew shots for About and other pages
export const CREW_SHOTS = [
  { title: "Backsplash Installation", img: "/images/crew-backsplash.png" },
  { title: "Stone Countertop Install", img: "/images/crew-stone-slab.png" },
  { title: "Staircase Railing Work", img: "/images/crew-staircase-install.png" },
  { title: "Drywall & Ceiling Work", img: "/images/crew-drywall-ceiling.png" },
  { title: "Window Installation", img: "/images/crew-window-install.png" },
];
