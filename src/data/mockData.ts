export type Provider = {
  area: string;
  id: string;
  name: string;
  title: string;
  specialty: string;
  yearsExperience: number;
  startingPrice: number;
  verified?: boolean;
  availableToday: boolean;
  about: string;
  services: { name: string; price: number }[];
};

export const categories = [
  {
    id: "plumbing",
    name: "Plumbing",
    description: "Leaks, taps, pipes and bathrooms",
    icon: "water",
    popular: true,
  },
  {
    id: "electrical",
    name: "Electrical",
    description: "Wiring, switches and lighting",
    icon: "flash",
    popular: true,
  },
  {
    id: "ac",
    name: "AC Repair",
    description: "Installation, service and repairs",
    icon: "snow",
    popular: true,
  },
  {
    id: "cleaning",
    name: "Cleaning",
    description: "Home, deep and move-out cleaning",
    icon: "sparkles",
    popular: true,
  },
  { id: "painting", name: "Painting", description: "Interior and exterior painting", icon: "color-palette" },
  { id: "carpentry", name: "Carpentry", description: "Furniture, doors and fittings", icon: "hammer" },
  {
    id: "appliance",
    name: "Appliance Repair",
    description: "Washing machines, fridges and more",
    icon: "settings",
  },
  { id: "gardening", name: "Gardening", description: "Garden care and landscaping", icon: "leaf" },
  { id: "pest", name: "Pest Control", description: "Insects, rodents and treatment", icon: "bug" },
  { id: "moving", name: "Moving Services", description: "Packing and local relocation", icon: "cube" },
];
