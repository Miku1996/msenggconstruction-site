export const site = {
  name: "CrestBuild",
  tagline: "Built right. Built safe. Built on schedule.",
  phone: "+1 (000) 000-0000",
  phoneHref: "tel:+10000000000",
  email: "quotes@crestbuild.example",
  emailHref: "mailto:quotes@crestbuild.example",
  location: "Serving your city & nearby areas",
};

export type Service = {
  title: string;
  description: string;
  bullets: string[];
  icon: "helmet" | "crane" | "home" | "wrench";
};

export const services: Service[] = [
  {
    title: "General Contracting",
    description:
      "End-to-end delivery with tight scheduling, trusted subs, and clear communication.",
    bullets: ["Cost & schedule control", "Trade coordination", "Quality inspections"],
    icon: "crane",
  },
  {
    title: "Residential Builds",
    description:
      "Custom homes and additions designed for comfort, durability, and energy efficiency.",
    bullets: ["Foundations & framing", "Exterior envelope", "Interior finishes"],
    icon: "home",
  },
  {
    title: "Commercial Fit-Out",
    description:
      "Retail, office, and hospitality spaces built to code and ready for opening day.",
    bullets: ["Permits & compliance", "MEP coordination", "Punch-list closeout"],
    icon: "wrench",
  },
  {
    title: "Safety & Site Management",
    description:
      "A safety-first culture with documented processes and daily site discipline.",
    bullets: ["Toolbox talks", "PPE & access control", "Clean, organized sites"],
    icon: "helmet",
  },
];

export type Project = {
  name: string;
  type: string;
  location: string;
  year: string;
  imageUrl: string;
};

// Photo URLs (Unsplash) - safe for demos; replace with your own later.
export const projects: Project[] = [
  {
    name: "Riverside Modern Residence",
    type: "Residential",
    location: "Riverside",
    year: "2025",
    imageUrl:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80",
  },
  {
    name: "Downtown Office Fit-Out",
    type: "Commercial",
    location: "City Center",
    year: "2025",
    imageUrl:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80",
  },
  {
    name: "Industrial Warehouse Upgrade",
    type: "Industrial",
    location: "East Park",
    year: "2024",
    imageUrl:
      "https://images.unsplash.com/photo-1541976590-713941681591?auto=format&fit=crop&w=1600&q=80",
  },
  {
    name: "Retail Storefront Renovation",
    type: "Renovation",
    location: "West Market",
    year: "2024",
    imageUrl:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80",
  },
  {
    name: "Hillside Addition & Deck",
    type: "Residential",
    location: "Hillside",
    year: "2023",
    imageUrl:
      "https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=1600&q=80",
  },
  {
    name: "Concrete & Steel Retrofit",
    type: "Industrial",
    location: "North Yard",
    year: "2023",
    imageUrl:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80",
  },
];

