import carBentley from "@/assets/car-bentley.jpg";
import carRollsRoyce from "@/assets/car-rolls-royce.jpg";
import carFerrari from "@/assets/car-ferrari.jpg";
import carLamborghini from "@/assets/car-lamborghini.jpg";
import carPorsche from "@/assets/car-porsche.jpg";
import carMercedes from "@/assets/car-mercedes.jpg";
import carBmw from "@/assets/car-bmw.jpg";
import carMclaren from "@/assets/car-mclaren.jpg";

export interface Car {
  id: string;
  name: string;
  brand: string;
  category: "sports" | "convertible" | "luxury" | "suv";
  image: string;
  price: number;
  seats: number;
  fuel: string;
  transmission: string;
  deposit: boolean;
  description: string;
  specs: { label: string; value: string }[];
}

export const cars: Car[] = [
  {
    id: "bentley-bentayga",
    name: "Bentley Bentayga",
    brand: "Bentley",
    category: "suv",
    image: carBentley,
    price: 3000,
    seats: 5,
    fuel: "Petrol",
    transmission: "Automatic",
    deposit: false,
    description: "Rent the Bentley Bentayga and enjoy a perfect combination of luxury, power, and SUV comfort. One of the most prestigious luxury SUVs in the world.",
    specs: [
      { label: "Engine", value: "4.0L V8 Twin-Turbo" },
      { label: "Power", value: "542 HP" },
      { label: "0-100 km/h", value: "4.5s" },
      { label: "Top Speed", value: "290 km/h" },
    ],
  },
  {
    id: "rolls-royce-cullinan",
    name: "Rolls Royce Cullinan",
    brand: "Rolls Royce",
    category: "suv",
    image: carRollsRoyce,
    price: 3800,
    seats: 5,
    fuel: "Petrol",
    transmission: "Automatic",
    deposit: false,
    description: "The pinnacle of luxury SUVs. Exceptional comfort, elegance, and an unmistakable presence on every road.",
    specs: [
      { label: "Engine", value: "6.75L V12 Twin-Turbo" },
      { label: "Power", value: "563 HP" },
      { label: "0-100 km/h", value: "5.2s" },
      { label: "Top Speed", value: "250 km/h" },
    ],
  },
  {
    id: "ferrari-488-gtb",
    name: "Ferrari 488 GTB",
    brand: "Ferrari",
    category: "sports",
    image: carFerrari,
    price: 4500,
    seats: 2,
    fuel: "Petrol",
    transmission: "Automatic",
    deposit: false,
    description: "Experience pure Italian performance. The Ferrari 488 GTB delivers breathtaking acceleration and an unforgettable driving experience.",
    specs: [
      { label: "Engine", value: "3.9L V8 Twin-Turbo" },
      { label: "Power", value: "661 HP" },
      { label: "0-100 km/h", value: "3.0s" },
      { label: "Top Speed", value: "330 km/h" },
    ],
  },
  {
    id: "lamborghini-huracan-evo",
    name: "Lamborghini Huracán EVO Spyder",
    brand: "Lamborghini",
    category: "convertible",
    image: carLamborghini,
    price: 3300,
    seats: 2,
    fuel: "Petrol",
    transmission: "Automatic",
    deposit: false,
    description: "Open-top V10 performance. A thrilling convertible supercar built for explosive acceleration and an unmistakable combination of power and freedom.",
    specs: [
      { label: "Engine", value: "5.2L V10" },
      { label: "Power", value: "631 HP" },
      { label: "0-100 km/h", value: "3.1s" },
      { label: "Top Speed", value: "325 km/h" },
    ],
  },
  {
    id: "porsche-911-turbo-s",
    name: "Porsche 911 Turbo S",
    brand: "Porsche",
    category: "sports",
    image: carPorsche,
    price: 3200,
    seats: 4,
    fuel: "Petrol",
    transmission: "Automatic",
    deposit: false,
    description: "Iconic design meets supercar-level performance. The 911 Turbo S blends speed, prestige, and comfort in one legendary package.",
    specs: [
      { label: "Engine", value: "3.8L Flat-6 Twin-Turbo" },
      { label: "Power", value: "640 HP" },
      { label: "0-100 km/h", value: "2.7s" },
      { label: "Top Speed", value: "330 km/h" },
    ],
  },
  {
    id: "mercedes-maybach-s580",
    name: "Mercedes Maybach S580",
    brand: "Mercedes",
    category: "luxury",
    image: carMercedes,
    price: 2699,
    seats: 4,
    fuel: "Petrol",
    transmission: "Automatic",
    deposit: false,
    description: "First-class luxury, advanced comfort, and a truly prestigious drive. Perfect for business trips, VIP transfers, and special occasions.",
    specs: [
      { label: "Engine", value: "4.0L V8 Biturbo" },
      { label: "Power", value: "496 HP" },
      { label: "0-100 km/h", value: "4.8s" },
      { label: "Top Speed", value: "250 km/h" },
    ],
  },
  {
    id: "bmw-740i",
    name: "BMW 740i",
    brand: "BMW",
    category: "luxury",
    image: carBmw,
    price: 1200,
    seats: 5,
    fuel: "Petrol",
    transmission: "Automatic",
    deposit: false,
    description: "A luxury sedan combining elegant design, advanced technology, and exceptional comfort. The perfect choice for business and VIP travel.",
    specs: [
      { label: "Engine", value: "3.0L Inline-6 Turbo" },
      { label: "Power", value: "375 HP" },
      { label: "0-100 km/h", value: "5.2s" },
      { label: "Top Speed", value: "250 km/h" },
    ],
  },
  {
    id: "mclaren-720s",
    name: "McLaren 720S",
    brand: "McLaren",
    category: "sports",
    image: carMclaren,
    price: 5000,
    seats: 2,
    fuel: "Petrol",
    transmission: "Automatic",
    deposit: false,
    description: "Aerodynamic mastery meets raw power. The McLaren 720S delivers an otherworldly driving experience with stunning performance.",
    specs: [
      { label: "Engine", value: "4.0L V8 Twin-Turbo" },
      { label: "Power", value: "710 HP" },
      { label: "0-100 km/h", value: "2.9s" },
      { label: "Top Speed", value: "341 km/h" },
    ],
  },
];

export const brands = [
  "Ferrari", "Lamborghini", "Porsche", "McLaren",
  "Rolls Royce", "Bentley", "Mercedes", "BMW",
  "Aston Martin", "Maserati", "Range Rover", "Audi",
];
