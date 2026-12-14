export type Provider = {
  id: string; name: string; title: string; specialty: string; rating: number; reviews: number;
  completedJobs: number; yearsExperience: number; distanceKm: number; startingPrice: number;
  verified: boolean; availableToday: boolean; about: string;
  services: { name: string; price: number; duration: string }[];
};

export const categories = [
  { id: "plumbing", name: "Plumbing", description: "Leaks, taps, pipes and bathrooms", icon: "water", popular: true },
  { id: "electrical", name: "Electrical", description: "Wiring, switches and lighting", icon: "flash", popular: true },
  { id: "ac", name: "AC Repair", description: "Installation, service and repairs", icon: "snow", popular: true },
  { id: "cleaning", name: "Cleaning", description: "Home, deep and move-out cleaning", icon: "sparkles", popular: true },
  { id: "painting", name: "Painting", description: "Interior and exterior painting", icon: "color-palette" },
  { id: "carpentry", name: "Carpentry", description: "Furniture, doors and fittings", icon: "hammer" },
  { id: "appliance", name: "Appliance Repair", description: "Washing machines, fridges and more", icon: "settings" },
  { id: "gardening", name: "Gardening", description: "Garden care and landscaping", icon: "leaf" },
  { id: "pest", name: "Pest Control", description: "Insects, rodents and treatment", icon: "bug" },
  { id: "moving", name: "Moving Services", description: "Packing and local relocation", icon: "cube" },
];

export const providers: Provider[] = [
  { id: "p1", name: "Nuwan Perera", title: "Licensed Plumber", specialty: "Plumbing", rating: 4.9, reviews: 184, completedJobs: 412, yearsExperience: 9, distanceKm: 1.8, startingPrice: 2500, verified: true, availableToday: true, about: "Plumbing specialist serving Colombo with transparent pricing and reliable work.", services: [{ name: "Tap or pipe leak repair", price: 2500, duration: "1-2 hours" }, { name: "Bathroom fitting installation", price: 5500, duration: "2-4 hours" }] },
  { id: "p2", name: "Kasun Silva", title: "Electrical Technician", specialty: "Electrical", rating: 4.8, reviews: 126, completedJobs: 287, yearsExperience: 7, distanceKm: 3.2, startingPrice: 3000, verified: true, availableToday: false, about: "Safe electrical repairs, lighting installation and fault diagnosis.", services: [{ name: "Switch or socket repair", price: 3000, duration: "1 hour" }, { name: "Light fitting installation", price: 4000, duration: "1-2 hours" }] },
  { id: "p3", name: "Dilani Fernando", title: "Home Cleaning Professional", specialty: "Cleaning", rating: 4.9, reviews: 243, completedJobs: 530, yearsExperience: 6, distanceKm: 2.4, startingPrice: 4500, verified: true, availableToday: true, about: "Detailed home cleaning with flexible scheduling.", services: [{ name: "Standard home cleaning", price: 4500, duration: "3-4 hours" }, { name: "Deep cleaning", price: 8500, duration: "5-7 hours" }] },
];

export const bookings = [
  { id: "FX-10284", provider: providers[0], service: "Tap or pipe leak repair", date: "Today, 4:30 PM", status: "In progress", price: 2500 },
  { id: "FX-10251", provider: providers[2], service: "Standard home cleaning", date: "Sat, 10:00 AM", status: "Upcoming", price: 4500 },
  { id: "FX-09876", provider: providers[1], service: "Light fitting installation", date: "12 Nov", status: "Completed", price: 4000 },
];

export const providerRequests = [
  { id: "r1", customer: "Alex Fernando", service: "Tap or pipe leak repair", location: "Colombo 07, 2.1 km away", preferred: "Today, 5:00 PM", description: "Kitchen tap is leaking continuously.", quotationRequired: false },
  { id: "r2", customer: "Ishara Jayawardena", service: "Bathroom fitting installation", location: "Nugegoda, 4.6 km away", preferred: "Tomorrow, 9:00 AM", description: "Need a new shower mixer installed.", quotationRequired: true },
];
