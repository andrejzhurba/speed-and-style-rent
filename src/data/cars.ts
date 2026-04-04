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
  isFeatured?: boolean;
  specs: { label: string; value: string }[];
}

export const cars: Car[] = [
  {
    id: "lamborghini-aventador-sv",
    name: "Lamborghini Aventador SV",
    brand: "Lamborghini",
    category: "sports",
    image: carLamborghini, // Using existing asset for now
    price: 6499,
    seats: 2,
    fuel: "Petrol",
    transmission: "Automatic",
    deposit: false,
    description: "Rent the Lamborghini Aventador SV in Kyiv and experience one of the most aggressive and iconic supercars.",
    specs: [],
  },
  {
    id: "lamborghini-urus",
    name: "Lamborghini Urus",
    brand: "Lamborghini",
    category: "suv",
    image: carLamborghini,
    price: 3000,
    seats: 5,
    fuel: "Petrol",
    transmission: "Automatic",
    deposit: false,
    description: "Mansory turns the Lamborghini Urus into an ultra-exclusive, 900-horsepower beast machine.",
    specs: [],
  },
  {
    id: "lamborghini-aventador-svj",
    name: "Lamborghini Aventador SVJ",
    brand: "Lamborghini",
    category: "sports",
    image: carLamborghini,
    price: 9999,
    seats: 2,
    fuel: "Petrol",
    transmission: "Automatic",
    deposit: false,
    description: "The Lamborghini Aventador SVJ is built for drivers who want the most extreme side of the Lamborghini.",
    specs: [],
  },
  {
    id: "lamborghini-urus-s",
    name: "Lamborghini Urus S",
    brand: "Lamborghini",
    category: "suv",
    image: carLamborghini,
    price: 3000,
    seats: 5,
    fuel: "Petrol",
    transmission: "Automatic",
    deposit: false,
    description: "Experience super-SUV performance with the Lamborghini Urus, a powerful luxury SUV engineered for explosive...",
    specs: [],
  },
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
    description: "Rent the Bentley Bentayga and enjoy a perfect combination of luxury, power, and SUV comfort.",
    specs: [],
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
    specs: [],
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
    description: "Experience pure Italian performance. The Ferrari 488 GTB delivers breathtaking acceleration.",
    specs: [],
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
    description: "Iconic design meets supercar-level performance. The 911 Turbo S blends speed, prestige, and comfort.",
    specs: [],
  },
];

export const brands = [
  "Ferrari", "Lamborghini", "Porsche", "McLaren",
  "Rolls Royce", "Bentley", "Mercedes", "BMW",
  "Aston Martin", "Maserati", "Range Rover", "Audi",
];
