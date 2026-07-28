import { Link } from "wouter";
import { Search, ChevronDown, Heart, Star, LayoutGrid, List, Users, Zap, Fuel, ChevronLeft, ChevronRight as ChevronRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";

const CARS = [
  { id: 1, name: "Porsche 911 Carrera S", brand: "Porsche", price: 19999, img: "https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=600&h=400&fit=crop&q=80", seats: 2, trans: "Automatic", fuel: "Petrol", rating: 4.9, reviews: 120, popular: true },
  { id: 2, name: "Range Rover Evoque", brand: "Land Rover", price: 7499, img: "https://images.unsplash.com/photo-1562141989-c5c79ac8f576?w=600&h=400&fit=crop&q=80", seats: 5, trans: "Automatic", fuel: "Diesel", rating: 4.8, reviews: 98, popular: true },
  { id: 3, name: "BMW X5", brand: "BMW", price: 6499, img: "https://images.unsplash.com/photo-1555353540-64fd1b6228fa?w=600&h=400&fit=crop&q=80", seats: 5, trans: "Automatic", fuel: "Diesel", rating: 4.7, reviews: 85, popular: true },
  { id: 4, name: "Audi A6", brand: "Audi", price: 4999, img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&h=400&fit=crop&q=80", seats: 5, trans: "Automatic", fuel: "Petrol", rating: 4.6, reviews: 78, popular: false },
  { id: 5, name: "Chevrolet Camaro", brand: "Chevrolet", price: 3999, img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&h=400&fit=crop&q=80", seats: 4, trans: "Manual", fuel: "Petrol", rating: 4.5, reviews: 66, popular: false },
  { id: 6, name: "Tesla Model 3", brand: "Tesla", price: 5999, img: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&h=400&fit=crop&q=80", seats: 5, trans: "Automatic", fuel: "Electric", rating: 4.9, reviews: 112, popular: true },
  { id: 7, name: "Toyota Fortuner", brand: "Toyota", price: 3499, img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&h=400&fit=crop&q=80", seats: 7, trans: "Automatic", fuel: "Diesel", rating: 4.6, reviews: 91, popular: false },
  { id: 8, name: "Mahindra Thar", brand: "Mahindra", price: 2299, img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&h=400&fit=crop&q=80", seats: 4, trans: "Manual", fuel: "Diesel", rating: 4.7, reviews: 80, popular: false },
  { id: 9, name: "Mercedes C-Class", brand: "Mercedes", price: 5499, img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=400&fit=crop&q=80", seats: 5, trans: "Automatic", fuel: "Petrol", rating: 4.8, reviews: 101, popular: true },
];

export default function CarsList() {
  return (
    <div className="bg-background min-h-screen pb-20">
      {/* Hero Banner */}
      <div className="relative h-52 md:h-64 overflow-hidden bg-secondary flex items-end pb-10">
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1400&h=500&fit=crop&q=80"
          alt="All Cars"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />
        <div className="relative z-20 container mx-auto px-6">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-2">All Cars</h1>
          <div className="text-sm font-medium flex items-center gap-2 text-white/60">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>&gt;</span>
            <span className="text-primary">Cars</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8 flex flex-col md:flex-row gap-8">
        {/* Left Sidebar Filters */}
        <aside className="w-full md:w-[260px] shrink-0 space-y-5">
          <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-border mb-5">
              <h3 className="font-serif font-bold text-lg">Filters</h3>
              <button className="text-primary text-xs font-semibold hover:text-accent transition-colors">Clear All</button>
            </div>

            {/* Search */}
            <div className="mb-6">
              <h4 className="font-medium text-sm text-foreground mb-2">Search Cars</h4>
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input className="pl-9 h-10 text-sm" placeholder="Search by brand, model..." />
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="font-medium text-sm text-foreground mb-2">Category</h4>
                <button className="w-full flex justify-between items-center bg-muted/50 p-2.5 rounded-xl text-sm border border-border hover:border-primary transition-colors">
                  <span className="text-muted-foreground">All Categories</span>
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>

              <div>
                <h4 className="font-medium text-sm text-foreground mb-2">Brand</h4>
                <button className="w-full flex justify-between items-center bg-muted/50 p-2.5 rounded-xl text-sm border border-border hover:border-primary transition-colors">
                  <span className="text-muted-foreground">All Brands</span>
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>

              <div>
                <h4 className="font-medium text-sm text-foreground mb-3">Fuel Type</h4>
                <div className="space-y-2.5">
                  {[{ label: "Petrol", count: 120 }, { label: "Diesel", count: 85 }, { label: "Electric", count: 30 }, { label: "Hybrid", count: 21 }].map((item, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Checkbox id={`fuel-${i}`} />
                        <label htmlFor={`fuel-${i}`} className="text-sm font-medium text-foreground/80 cursor-pointer">{item.label}</label>
                      </div>
                      <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{item.count}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium text-sm text-foreground mb-2">Transmission</h4>
                <button className="w-full flex justify-between items-center bg-muted/50 p-2.5 rounded-xl text-sm border border-border hover:border-primary transition-colors">
                  <span className="text-muted-foreground">All Transmission</span>
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>

              <div>
                <h4 className="font-medium text-sm text-foreground mb-2">Seats</h4>
                <button className="w-full flex justify-between items-center bg-muted/50 p-2.5 rounded-xl text-sm border border-border hover:border-primary transition-colors">
                  <span className="text-muted-foreground">Any</span>
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>

              <div>
                <h4 className="font-medium text-sm text-foreground mb-3">Price Range (per day)</h4>
                <div className="pt-2">
                  <Slider defaultValue={[60]} max={100} step={1} className="w-full" />
                  <div className="flex justify-between items-center mt-3 text-sm font-mono font-medium">
                    <span className="text-muted-foreground">₹ 999</span>
                    <span className="text-muted-foreground">₹ 20,000+</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-sm text-foreground mb-3">Features</h4>
                <div className="space-y-2.5">
                  {["AC", "GPS", "Bluetooth", "Child Seat", "Camera"].map((item, i) => (
                    <div key={i} className="flex items-center space-x-2">
                      <Checkbox id={`feat-${i}`} />
                      <label htmlFor={`feat-${i}`} className="text-sm font-medium text-foreground/80 cursor-pointer">{item}</label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <Button className="flex-1 bg-primary hover:bg-accent text-primary-foreground rounded-xl h-10">Apply Filters</Button>
              </div>
              <button className="w-full text-sm text-muted-foreground hover:text-primary transition-colors font-medium">Reset Filters</button>
            </div>
          </div>
        </aside>

        {/* Right Content */}
        <main className="flex-1">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <p className="text-muted-foreground text-sm font-medium">
              Showing <span className="text-foreground font-semibold">1–9</span> of <span className="text-foreground font-semibold">256</span> cars
            </p>
            <div className="flex items-center gap-3">
              <div className="flex bg-white rounded-lg border border-border p-1 gap-1">
                <button className="p-1.5 bg-secondary text-white rounded shadow-sm"><LayoutGrid className="w-4 h-4" /></button>
                <button className="p-1.5 text-muted-foreground hover:text-foreground rounded"><List className="w-4 h-4" /></button>
              </div>
              <button className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-border text-sm font-medium hover:border-primary transition-colors">
                Sort by: Popular <ChevronDown className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {CARS.map((car) => (
              <div key={car.id} className="bg-white rounded-2xl overflow-hidden border border-border shadow-sm group hover:shadow-lg hover:border-primary/30 transition-all relative flex flex-col">
                {car.popular && (
                  <span className="absolute top-4 left-4 z-10 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                    Popular
                  </span>
                )}
                <button className="absolute top-4 right-4 z-10 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white text-muted-foreground hover:text-destructive transition-colors">
                  <Heart className="w-4 h-4" />
                </button>

                <div className="h-44 overflow-hidden bg-muted">
                  <img
                    src={car.img}
                    alt={car.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-xs text-muted-foreground font-medium mb-0.5 uppercase tracking-wider">{car.brand}</p>
                  <h3 className="font-serif font-bold text-base text-foreground leading-tight mb-2">{car.name}</h3>

                  <div className="flex items-center gap-1 mb-3">
                    <Star className="w-3.5 h-3.5 fill-primary text-primary" />
                    <span className="text-sm font-semibold">{car.rating}</span>
                    <span className="text-xs text-muted-foreground">({car.reviews})</span>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="bg-muted px-2 py-1 rounded-lg text-xs font-medium text-muted-foreground flex items-center gap-1">
                      <Users className="w-3 h-3" /> {car.seats} Seats
                    </span>
                    <span className="bg-muted px-2 py-1 rounded-lg text-xs font-medium text-muted-foreground flex items-center gap-1">
                      <Zap className="w-3 h-3" /> {car.trans}
                    </span>
                    <span className="bg-muted px-2 py-1 rounded-lg text-xs font-medium text-muted-foreground flex items-center gap-1">
                      <Fuel className="w-3 h-3" /> {car.fuel}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-border mt-auto">
                    <p className="font-mono text-lg font-bold text-primary">
                      ₹{car.price.toLocaleString()} <span className="text-sm font-sans text-muted-foreground font-normal">/day</span>
                    </p>
                    <Link href={`/cars/${car.id}`} className="bg-secondary hover:bg-secondary/80 text-white px-4 py-2 rounded-xl text-xs font-semibold transition-colors">
                      Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-12 gap-2 items-center">
            <button className="w-10 h-10 rounded-xl flex items-center justify-center border border-border bg-white text-muted-foreground hover:border-primary hover:text-primary transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            {[1, 2, 3, 4, 5].map((p) => (
              <button key={p} className={`w-10 h-10 rounded-xl text-sm font-medium transition-colors ${p === 1 ? "bg-primary text-primary-foreground" : "bg-white border border-border text-muted-foreground hover:border-primary hover:text-primary"}`}>
                {p}
              </button>
            ))}
            <span className="w-10 h-10 flex items-center justify-center text-muted-foreground text-sm">...</span>
            <button className="w-10 h-10 rounded-xl text-sm font-medium bg-white border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors">22</button>
            <button className="w-10 h-10 rounded-xl flex items-center justify-center border border-border bg-white text-muted-foreground hover:border-primary hover:text-primary transition-colors">
              <ChevronRightIcon className="w-4 h-4" />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
