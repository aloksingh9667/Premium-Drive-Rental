import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import { carsTable, categoriesTable, brandsTable, locationsTable } from "../lib/db/src/schema/index.js";

const { Pool } = pg;

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle(pool);

// ── Brands ────────────────────────────────────────────────────────────────────
const BRANDS = [
  { name: "BMW", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/BMW.svg/200px-BMW.svg.png", carCount: 5 },
  { name: "Mercedes-Benz", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Mercedes-Logo.svg/200px-Mercedes-Logo.svg.png", carCount: 5 },
  { name: "Audi", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Audi-Logo_2016.svg/200px-Audi-Logo_2016.svg.png", carCount: 4 },
  { name: "Porsche", logo: "https://upload.wikimedia.org/wikipedia/de/thumb/5/5e/Porsche_logo.svg/200px-Porsche_logo.svg.png", carCount: 3 },
  { name: "Tesla", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Tesla_Motors.svg/200px-Tesla_Motors.svg.png", carCount: 3 },
  { name: "Range Rover", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Range_Rover_logo.svg/200px-Range_Rover_logo.svg.png", carCount: 3 },
  { name: "Lamborghini", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/d/df/Lamborghini_Logo.svg/200px-Lamborghini_Logo.svg.png", carCount: 2 },
  { name: "Rolls-Royce", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Rolls-Royce_Motor_Cars_logo.svg/200px-Rolls-Royce_Motor_Cars_logo.svg.png", carCount: 2 },
];

// ── Categories ────────────────────────────────────────────────────────────────
const CATEGORIES = [
  { name: "Sedan", slug: "sedan", image: "https://images.unsplash.com/photo-1616455579100-2ceaa4eb2d37?w=400&h=260&fit=crop&q=80", carCount: 7, startingPrice: "2999", description: "Premium sedans for business and leisure" },
  { name: "SUV", slug: "suv", image: "https://images.unsplash.com/photo-1555353540-64fd1b6228fa?w=400&h=260&fit=crop&q=80", carCount: 8, startingPrice: "4999", description: "Powerful SUVs for every terrain" },
  { name: "Luxury", slug: "luxury", image: "https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=400&h=260&fit=crop&q=80", carCount: 5, startingPrice: "9999", description: "Ultra-premium luxury vehicles" },
  { name: "Sports", slug: "sports", image: "https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=400&h=260&fit=crop&q=80", carCount: 5, startingPrice: "7999", description: "High-performance sports cars" },
  { name: "Electric", slug: "electric", image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=260&fit=crop&q=80", carCount: 3, startingPrice: "3999", description: "Zero-emission electric vehicles" },
  { name: "Convertible", slug: "convertible", image: "https://images.unsplash.com/photo-1542362567-b07e54358753?w=400&h=260&fit=crop&q=80", carCount: 2, startingPrice: "6999", description: "Open-top convertibles for the free spirit" },
];

// ── Locations ─────────────────────────────────────────────────────────────────
const LOCATIONS = [
  { name: "Connaught Place", city: "Delhi", address: "N-1, Connaught Place, New Delhi 110001", isAirport: false },
  { name: "Indira Gandhi International Airport", city: "Delhi", address: "IGI Airport, Terminal 3, New Delhi 110037", isAirport: true },
  { name: "Bandra West", city: "Mumbai", address: "Linking Road, Bandra West, Mumbai 400050", isAirport: false },
  { name: "Chhatrapati Shivaji Airport", city: "Mumbai", address: "CSIA Terminal 2, Mumbai 400099", isAirport: true },
  { name: "Indiranagar", city: "Bangalore", address: "100 Feet Road, Indiranagar, Bangalore 560038", isAirport: false },
  { name: "Kempegowda International Airport", city: "Bangalore", address: "KIAL, Devanahalli, Bangalore 560300", isAirport: true },
  { name: "Jubilee Hills", city: "Hyderabad", address: "Road No. 36, Jubilee Hills, Hyderabad 500033", isAirport: false },
  { name: "Rajiv Gandhi International Airport", city: "Hyderabad", address: "RGIA, Shamshabad, Hyderabad 501218", isAirport: true },
];

// ── Cars ──────────────────────────────────────────────────────────────────────
const CARS = [
  // BMW
  {
    name: "BMW 5 Series", brand: "BMW", category: "Sedan",
    pricePerDay: "4999", rating: "4.8", reviewCount: 124, seats: 5,
    transmission: "Automatic", fuelType: "Petrol", isAvailable: true, isPopular: true,
    images: ["https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=500&fit=crop&q=90"],
    description: "The iconic BMW 5 Series combines athletic performance with executive comfort. Features a powerful turbocharged engine, adaptive suspension, and a luxurious interior.",
    features: ["Adaptive Cruise Control", "Harman Kardon Sound", "Ambient Lighting", "Heads-Up Display", "Wireless Charging"],
    location: "Delhi", mileageLimit: 300, year: 2024, color: "Alpine White",
  },
  {
    name: "BMW X5", brand: "BMW", category: "SUV",
    pricePerDay: "7499", rating: "4.9", reviewCount: 98, seats: 7,
    transmission: "Automatic", fuelType: "Diesel", isAvailable: true, isPopular: true,
    images: ["https://images.unsplash.com/photo-1555353540-64fd1b6228fa?w=800&h=500&fit=crop&q=90"],
    description: "The BMW X5 sets the benchmark for premium SUVs. Commanding presence, exceptional comfort, and xDrive all-wheel drive make every journey extraordinary.",
    features: ["xDrive AWD", "Panoramic Sunroof", "360° Camera", "Heated Seats", "Apple CarPlay"],
    location: "Delhi", mileageLimit: 300, year: 2024, color: "Carbon Black",
  },
  {
    name: "BMW 3 Series", brand: "BMW", category: "Sedan",
    pricePerDay: "3499", rating: "4.7", reviewCount: 156, seats: 5,
    transmission: "Automatic", fuelType: "Petrol", isAvailable: true, isPopular: false,
    images: ["https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&h=500&fit=crop&q=90"],
    description: "Pure driving pleasure in an elegant package. The BMW 3 Series delivers spirited performance and refined luxury for the discerning driver.",
    features: ["Sport Mode", "Live Cockpit Pro", "Parking Assistant", "LED Headlights", "Connected Drive"],
    location: "Mumbai", mileageLimit: 250, year: 2024, color: "Portimao Blue",
  },
  {
    name: "BMW M4 Competition", brand: "BMW", category: "Sports",
    pricePerDay: "12999", rating: "5.0", reviewCount: 43, seats: 4,
    transmission: "Automatic", fuelType: "Petrol", isAvailable: true, isPopular: true,
    images: ["https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&h=500&fit=crop&q=90"],
    description: "Track-bred performance meets road legality. The BMW M4 Competition delivers 510 hp of pure M-Power with carbon fibre accents and race-inspired dynamics.",
    features: ["M xDrive", "Carbon Fibre Roof", "M Track Mode", "Launch Control", "M Sport Exhaust"],
    location: "Bangalore", mileageLimit: 200, year: 2024, color: "Isle of Man Green",
  },
  {
    name: "BMW 7 Series", brand: "BMW", category: "Luxury",
    pricePerDay: "14999", rating: "4.9", reviewCount: 67, seats: 5,
    transmission: "Automatic", fuelType: "Petrol", isAvailable: true, isPopular: true,
    images: ["https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=500&fit=crop&q=90"],
    description: "The pinnacle of BMW luxury. The 7 Series impresses with its Theater Screen, executive rear lounge, and cutting-edge technology.",
    features: ["Theater Screen", "Executive Lounge", "Bowers & Wilkins Sound", "Gesture Control", "Automatic Parking"],
    location: "Hyderabad", mileageLimit: 300, year: 2024, color: "Frozen Black",
  },

  // Mercedes-Benz
  {
    name: "Mercedes C-Class", brand: "Mercedes-Benz", category: "Sedan",
    pricePerDay: "3999", rating: "4.7", reviewCount: 189, seats: 5,
    transmission: "Automatic", fuelType: "Petrol", isAvailable: true, isPopular: true,
    images: ["https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=500&fit=crop&q=90"],
    description: "The Mercedes C-Class is a paragon of automotive elegance. Its sculpted design and MBUX infotainment create a first-class driving experience.",
    features: ["MBUX Infotainment", "Burmester Sound", "Drive Pilot", "Digital Light", "Ambient Lighting (64 colours)"],
    location: "Mumbai", mileageLimit: 300, year: 2024, color: "Obsidian Black",
  },
  {
    name: "Mercedes GLE 450", brand: "Mercedes-Benz", category: "SUV",
    pricePerDay: "8999", rating: "4.8", reviewCount: 72, seats: 7,
    transmission: "Automatic", fuelType: "Petrol", isAvailable: true, isPopular: true,
    images: ["https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=800&h=500&fit=crop&q=90"],
    description: "The Mercedes GLE 450 combines SUV practicality with sports-car agility. E-ACTIVE BODY CONTROL suspension delivers an effortlessly smooth ride.",
    features: ["E-Active Body Control", "4MATIC AWD", "Widescreen Cockpit", "Active Parking Assist", "360° Camera"],
    location: "Delhi", mileageLimit: 350, year: 2024, color: "Selenite Grey",
  },
  {
    name: "Mercedes S-Class", brand: "Mercedes-Benz", category: "Luxury",
    pricePerDay: "19999", rating: "5.0", reviewCount: 38, seats: 5,
    transmission: "Automatic", fuelType: "Petrol", isAvailable: true, isPopular: true,
    images: ["https://images.unsplash.com/photo-1616455579100-2ceaa4eb2d37?w=800&h=500&fit=crop&q=90"],
    description: "The best car in the world. The Mercedes S-Class redefines luxury with 4D Burmester sound, E-Active Body Control, and rear-axle steering.",
    features: ["4D Burmester Sound", "E-Active Body Control", "MBUX Hyperscreen", "Rear-Axle Steering", "Night Vision"],
    location: "Mumbai", mileageLimit: 300, year: 2024, color: "Manufaktur Diamond White",
  },
  {
    name: "Mercedes AMG GT 63", brand: "Mercedes-Benz", category: "Sports",
    pricePerDay: "24999", rating: "5.0", reviewCount: 21, seats: 4,
    transmission: "Automatic", fuelType: "Petrol", isAvailable: true, isPopular: false,
    images: ["https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&h=500&fit=crop&q=90"],
    description: "The AMG GT 63 blurs the line between sports car and luxury sedan. 630 hp from a handcrafted 4.0L biturbo V8 makes every drive unforgettable.",
    features: ["AMG Performance 4MATIC+", "AMG Ride Control+", "AMG Track Pace", "Ceramic Brakes", "AMG Exhaust"],
    location: "Bangalore", mileageLimit: 150, year: 2024, color: "AMG Selenite Grey",
  },
  {
    name: "Mercedes EQS 580", brand: "Mercedes-Benz", category: "Electric",
    pricePerDay: "16999", rating: "4.9", reviewCount: 31, seats: 5,
    transmission: "Automatic", fuelType: "Electric", isAvailable: true, isPopular: false,
    images: ["https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=500&fit=crop&q=90"],
    description: "The future of luxury, today. The EQS 580 features MBUX Hyperscreen, 700+ km range, and ultra-low drag coefficient of just 0.20 Cd.",
    features: ["MBUX Hyperscreen", "700 km Range", "Rear-Wheel Steering", "Burmester 3D Sound", "OTA Updates"],
    location: "Delhi", mileageLimit: 400, year: 2024, color: "High-Tech Silver",
  },

  // Audi
  {
    name: "Audi A6", brand: "Audi", category: "Sedan",
    pricePerDay: "4499", rating: "4.7", reviewCount: 143, seats: 5,
    transmission: "Automatic", fuelType: "Petrol", isAvailable: true, isPopular: false,
    images: ["https://images.unsplash.com/photo-1600712242805-5f78671b24da?w=800&h=500&fit=crop&q=90"],
    description: "The Audi A6 showcases progressive design with virtual cockpit, mild-hybrid powertrain, and quattro all-wheel drive for confident performance.",
    features: ["Virtual Cockpit Plus", "quattro AWD", "Mild Hybrid", "Bang & Olufsen Sound", "Matrix LED"],
    location: "Bangalore", mileageLimit: 300, year: 2024, color: "Floret Silver",
  },
  {
    name: "Audi Q7", brand: "Audi", category: "SUV",
    pricePerDay: "7999", rating: "4.8", reviewCount: 87, seats: 7,
    transmission: "Automatic", fuelType: "Diesel", isAvailable: true, isPopular: true,
    images: ["https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&h=500&fit=crop&q=90"],
    description: "The Audi Q7 impresses with three rows of seats, adaptive air suspension, and the latest MMI touch response dual-screen infotainment system.",
    features: ["Air Suspension", "MMI Touch Response", "quattro AWD", "7 Seats", "HD Matrix LED"],
    location: "Hyderabad", mileageLimit: 350, year: 2024, color: "Mythos Black",
  },
  {
    name: "Audi R8 V10", brand: "Audi", category: "Sports",
    pricePerDay: "29999", rating: "5.0", reviewCount: 17, seats: 2,
    transmission: "Automatic", fuelType: "Petrol", isAvailable: true, isPopular: true,
    images: ["https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&h=500&fit=crop&q=90"],
    description: "Mid-engine supercar with a naturally aspirated 5.2L V10 producing 620 hp. The Audi R8 V10 is the pinnacle of everyday supercar usability.",
    features: ["V10 Natural Aspiration", "quattro AWD", "Magnetic Ride", "Carbon Fibre Interior", "Launch Control"],
    location: "Delhi", mileageLimit: 100, year: 2024, color: "Misano Red",
  },
  {
    name: "Audi e-tron GT", brand: "Audi", category: "Electric",
    pricePerDay: "13999", rating: "4.9", reviewCount: 28, seats: 4,
    transmission: "Automatic", fuelType: "Electric", isAvailable: true, isPopular: false,
    images: ["https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&h=500&fit=crop&q=90"],
    description: "Gran Turismo meets zero-emission future. The Audi e-tron GT RS delivers 646 hp, 0-100 km/h in 3.3 seconds, and 487 km of range.",
    features: ["quattro Electric AWD", "800V Fast Charging", "Air Suspension", "Matrix LED", "Head-Up Display"],
    location: "Mumbai", mileageLimit: 300, year: 2024, color: "Tactical Green",
  },

  // Porsche
  {
    name: "Porsche 911 Carrera S", brand: "Porsche", category: "Sports",
    pricePerDay: "19999", rating: "5.0", reviewCount: 54, seats: 4,
    transmission: "Automatic", fuelType: "Petrol", isAvailable: true, isPopular: true,
    images: ["https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=800&h=500&fit=crop&q=90"],
    description: "The icon. The Porsche 911 Carrera S features a 450 hp flat-six, Porsche Active Suspension Management, and rear-wheel steering for unmatched driving dynamics.",
    features: ["PASM Suspension", "Sport Chrono Package", "Bose Surround Sound", "Porsche Connect", "LED Matrix"],
    location: "Delhi", mileageLimit: 200, year: 2024, color: "GT Silver Metallic",
  },
  {
    name: "Porsche Cayenne GTS", brand: "Porsche", category: "SUV",
    pricePerDay: "13999", rating: "4.9", reviewCount: 41, seats: 5,
    transmission: "Automatic", fuelType: "Petrol", isAvailable: true, isPopular: true,
    images: ["https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=500&fit=crop&q=90"],
    description: "The sports car among SUVs. The Cayenne GTS with its 460 hp V8 and sport chassis transforms the very definition of what an SUV can be.",
    features: ["Sport Design Package", "Air Suspension", "Bose Surround Sound", "All-Wheel Drive", "PASM"],
    location: "Mumbai", mileageLimit: 250, year: 2024, color: "Chalk",
  },
  {
    name: "Porsche Taycan 4S", brand: "Porsche", category: "Electric",
    pricePerDay: "17999", rating: "4.9", reviewCount: 36, seats: 4,
    transmission: "Automatic", fuelType: "Electric", isAvailable: true, isPopular: false,
    images: ["https://images.unsplash.com/photo-1611821064430-0d40291d0f0b?w=800&h=500&fit=crop&q=90"],
    description: "Electric performance redefined. The Porsche Taycan 4S delivers 571 hp, 0-100 km/h in 4.0 seconds, and the signature Porsche driving character.",
    features: ["800V Architecture", "All-Wheel Drive", "Adaptive Air Suspension", "InnoDrive", "Sport Chrono"],
    location: "Bangalore", mileageLimit: 300, year: 2024, color: "Frozen Berry Metallic",
  },

  // Tesla
  {
    name: "Tesla Model 3", brand: "Tesla", category: "Electric",
    pricePerDay: "3999", rating: "4.6", reviewCount: 201, seats: 5,
    transmission: "Automatic", fuelType: "Electric", isAvailable: true, isPopular: true,
    images: ["https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&h=500&fit=crop&q=90"],
    description: "The world's best-selling electric car. The Tesla Model 3 offers Autopilot, 566 km range, and over-the-air updates that keep improving your car.",
    features: ["Autopilot", "566 km Range", "Supercharger Access", "OTA Updates", "15-inch Touchscreen"],
    location: "Delhi", mileageLimit: 400, year: 2024, color: "Pearl White",
  },
  {
    name: "Tesla Model S Plaid", brand: "Tesla", category: "Luxury",
    pricePerDay: "12999", rating: "5.0", reviewCount: 47, seats: 5,
    transmission: "Automatic", fuelType: "Electric", isAvailable: true, isPopular: true,
    images: ["https://images.unsplash.com/photo-1536700503339-1e4b06520771?w=800&h=500&fit=crop&q=90"],
    description: "The quickest production car ever made. The Tesla Model S Plaid reaches 100 km/h in 2.1 seconds with three motors and 1,020 hp. Simply unreal.",
    features: ["1020 hp Tri-Motor", "0-100 in 2.1s", "Yoke Steering Wheel", "17-inch Touchscreen", "600+ km Range"],
    location: "Mumbai", mileageLimit: 300, year: 2024, color: "Midnight Silver",
  },
  {
    name: "Tesla Model X", brand: "Tesla", category: "SUV",
    pricePerDay: "11999", rating: "4.8", reviewCount: 38, seats: 7,
    transmission: "Automatic", fuelType: "Electric", isAvailable: true, isPopular: false,
    images: ["https://images.unsplash.com/photo-1529946179074-87642f6204d7?w=800&h=500&fit=crop&q=90"],
    description: "The Tesla Model X with Falcon Wing doors and bioweapon defence mode is the safest, fastest, and most capable SUV in production.",
    features: ["Falcon Wing Doors", "7 Seats", "Biodefence Mode", "Autopilot", "17-inch Touchscreen"],
    location: "Bangalore", mileageLimit: 400, year: 2024, color: "Deep Blue Metallic",
  },

  // Range Rover
  {
    name: "Range Rover Sport", brand: "Range Rover", category: "SUV",
    pricePerDay: "11999", rating: "4.9", reviewCount: 63, seats: 5,
    transmission: "Automatic", fuelType: "Petrol", isAvailable: true, isPopular: true,
    images: ["https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&h=500&fit=crop&q=90"],
    description: "The Range Rover Sport Dynamic HSE combines bold design with extraordinary performance. Air suspension and Terrain Response 2 make it unstoppable.",
    features: ["Terrain Response 2", "Air Suspension", "Pivi Pro", "Meridian Sound", "Dynamic Mode"],
    location: "Delhi", mileageLimit: 300, year: 2024, color: "Carpathian Grey",
  },
  {
    name: "Range Rover Vogue", brand: "Range Rover", category: "Luxury",
    pricePerDay: "18999", rating: "4.9", reviewCount: 44, seats: 5,
    transmission: "Automatic", fuelType: "Diesel", isAvailable: true, isPopular: true,
    images: ["https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=500&fit=crop&q=90"],
    description: "The Range Rover is the definitive luxury SUV. Unmatched refinement, Configurable Terrain Response, and executive rear seating define its character.",
    features: ["Executive Rear Seating", "Air Suspension", "Meridian Signature Sound", "4-Zone Climate", "ClearSight Mirror"],
    location: "Mumbai", mileageLimit: 300, year: 2024, color: "Fuji White",
  },
  {
    name: "Range Rover Evoque", brand: "Range Rover", category: "SUV",
    pricePerDay: "5999", rating: "4.6", reviewCount: 91, seats: 5,
    transmission: "Automatic", fuelType: "Petrol", isAvailable: true, isPopular: false,
    images: ["https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&h=500&fit=crop&q=90"],
    description: "The most desirable compact SUV. The Range Rover Evoque's award-winning design, ClearSight technology, and Terrain Response make it uniquely versatile.",
    features: ["ClearSight Ground View", "Pivi Pro", "Terrain Response", "Lane Keep Assist", "Wireless Charging"],
    location: "Hyderabad", mileageLimit: 250, year: 2024, color: "Seoul Pearl Silver",
  },

  // Lamborghini
  {
    name: "Lamborghini Huracán EVO", brand: "Lamborghini", category: "Sports",
    pricePerDay: "49999", rating: "5.0", reviewCount: 12, seats: 2,
    transmission: "Automatic", fuelType: "Petrol", isAvailable: true, isPopular: true,
    images: ["https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=500&fit=crop&q=90"],
    description: "Born from racing DNA, the Huracán EVO features LDVI (Lamborghini Dinamica Veicolo Integrata) for a predictive all-wheel drive system. Pure theatre.",
    features: ["5.2L V10 610hp", "LDVI System", "Magnetic Ride Control", "8.4-inch HMI", "Full Carbon Interior"],
    location: "Delhi", mileageLimit: 100, year: 2024, color: "Arancio Borealis",
  },
  {
    name: "Lamborghini Urus S", brand: "Lamborghini", category: "SUV",
    pricePerDay: "39999", rating: "5.0", reviewCount: 9, seats: 5,
    transmission: "Automatic", fuelType: "Petrol", isAvailable: true, isPopular: true,
    images: ["https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&h=500&fit=crop&q=90"],
    description: "The world's first Super Sport Utility Vehicle. The Urus S with 666 hp twin-turbo V8 redefines what an SUV is capable of on road and track.",
    features: ["666hp Twin-Turbo V8", "6 Drive Modes", "Ceramic Brakes", "Air Suspension", "Lamborghini ANIMA"],
    location: "Mumbai", mileageLimit: 150, year: 2024, color: "Giallo Auge",
  },

  // Rolls-Royce
  {
    name: "Rolls-Royce Ghost", brand: "Rolls-Royce", category: "Luxury",
    pricePerDay: "59999", rating: "5.0", reviewCount: 8, seats: 5,
    transmission: "Automatic", fuelType: "Petrol", isAvailable: true, isPopular: true,
    images: ["https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=800&h=500&fit=crop&q=90"],
    description: "The Rolls-Royce Ghost epitomises post-opulent luxury. Its Planar Suspension and illuminated fascia create an experience that transcends transportation.",
    features: ["Planar Suspension", "Starlight Headliner", "Bespoke Audio", "Gallery Dashboard", "Spirit of Ecstasy"],
    location: "Delhi", mileageLimit: 200, year: 2024, color: "Andalusian White",
  },
  {
    name: "Rolls-Royce Cullinan", brand: "Rolls-Royce", category: "SUV",
    pricePerDay: "79999", rating: "5.0", reviewCount: 5, seats: 5,
    transmission: "Automatic", fuelType: "Petrol", isAvailable: true, isPopular: true,
    images: ["https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&h=500&fit=crop&q=90"],
    description: "The Rolls-Royce Cullinan is effortless, everywhere. The world's most luxurious SUV brings Magic Carpet Ride to any terrain with supreme composure.",
    features: ["Magic Carpet Ride", "Viewing Suite", "Bespoke Picnic Seats", "Night Vision", "Panoramic Roof"],
    location: "Mumbai", mileageLimit: 200, year: 2024, color: "Salamanca Blue",
  },

  // Mercedes Convertible
  {
    name: "Mercedes SL 55 AMG", brand: "Mercedes-Benz", category: "Convertible",
    pricePerDay: "22999", rating: "5.0", reviewCount: 14, seats: 4,
    transmission: "Automatic", fuelType: "Petrol", isAvailable: true, isPopular: false,
    images: ["https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&h=500&fit=crop&q=90"],
    description: "The roadster reborn. The Mercedes SL 55 AMG with its 476 hp and AMG Ride Control+ lets you enjoy the wind with the confidence of a sports car legend.",
    features: ["AMG Ride Control+", "Burmester Sound", "4-Layer Soft-Top", "Nappa Leather", "Digital Light"],
    location: "Bangalore", mileageLimit: 200, year: 2024, color: "Patagonia Red",
  },
  {
    name: "BMW 4 Series Convertible", brand: "BMW", category: "Convertible",
    pricePerDay: "8999", rating: "4.8", reviewCount: 26, seats: 4,
    transmission: "Automatic", fuelType: "Petrol", isAvailable: true, isPopular: false,
    images: ["https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&h=500&fit=crop&q=90"],
    description: "Drop-top elegance with sports-car soul. The BMW 4 Series Convertible features a soft-top that opens in 18 seconds and a 258 hp turbocharged engine.",
    features: ["Soft-Top in 18s", "Sport Mode", "Reversible Neck Heating", "Parking Assistant", "Live Cockpit Pro"],
    location: "Hyderabad", mileageLimit: 250, year: 2024, color: "Portimao Blue",
  },
];

async function seed() {
  console.log("🌱 Seeding database...");

  // Clear existing data
  await db.delete(carsTable);
  await db.delete(categoriesTable);
  await db.delete(brandsTable);
  await db.delete(locationsTable);
  console.log("✓ Cleared existing data");

  // Insert brands
  await db.insert(brandsTable).values(BRANDS);
  console.log(`✓ Inserted ${BRANDS.length} brands`);

  // Insert categories
  await db.insert(categoriesTable).values(CATEGORIES);
  console.log(`✓ Inserted ${CATEGORIES.length} categories`);

  // Insert locations
  await db.insert(locationsTable).values(LOCATIONS);
  console.log(`✓ Inserted ${LOCATIONS.length} locations`);

  // Insert cars
  await db.insert(carsTable).values(
    CARS.map(c => ({
      ...c,
      pricePerDay: c.pricePerDay,
      rating: c.rating,
    }))
  );
  console.log(`✓ Inserted ${CARS.length} cars`);

  console.log("✅ Seed complete!");
  await pool.end();
}

seed().catch(e => {
  console.error("Seed failed:", e);
  process.exit(1);
});
