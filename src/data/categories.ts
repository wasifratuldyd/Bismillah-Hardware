import type { Category } from "@/types/hardware";

export const CATEGORIES: Category[] = [
  {
    id: "cat-hardware-tools",
    name: "Hardware Tools",
    slug: "hardware-tools",
    description:
      "Power drills, angle grinders, rotary hammers, spanner sets, and precision hand tools.",
    iconName: "Wrench",
    productCount: 185,
    image: "/images/rotary-hammer.jpg",
  },
  {
    id: "cat-electrical-items",
    name: "Electrical Items",
    slug: "electrical-items",
    description:
      "LED floodlights, MCB circuit breakers, heavy-duty cables, switches, and switchgear.",
    iconName: "Zap",
    productCount: 140,
    image: "/images/led-floodlight.jpg",
  },
  {
    id: "cat-plumbing",
    name: "Plumbing",
    slug: "plumbing",
    description:
      "Solid brass gate valves, SS304 ball valves, UPVC pipe fittings, and water pump joints.",
    iconName: "Droplets",
    productCount: 120,
    image: "/images/brass-plumbing-valve.svg",
  },
  {
    id: "cat-paint-accessories",
    name: "Paint & Accessories",
    slug: "paint-accessories",
    description:
      "Weatherproof exterior paints, anti-rust primers, microfiber rollers, and pro brushes.",
    iconName: "PaintRoller",
    productCount: 95,
    image: "/images/exterior-paint-kit.svg",
  },
  {
    id: "cat-construction-materials",
    name: "Construction Materials",
    slug: "construction-materials",
    description:
      "Galvanized anchor bolts, structural fasteners, welding inverters, and site safety PPE.",
    iconName: "HardHat",
    productCount: 210,
    image: "/images/anchor-bolts-kit.jpg",
  },
  {
    id: "cat-sanitary-products",
    name: "Sanitary Products",
    slug: "sanitary-products",
    description:
      "Chrome basin mixers, bathroom faucets, floor traps, shower fittings, and washroom accessories.",
    iconName: "Bath",
    productCount: 110,
    image: "/images/sanitary-mixer-tap.svg",
  },
];
