import { Link } from "wouter";
import { Search, SlidersHorizontal, ChevronDown, Heart, Star, LayoutGrid, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { useListCars } from "@workspace/api-client-react";

export default function CarsList() {
  // Use hook in real app
  // const { data } = useListCars();

  const mockCars = [
    { id: 1, name: "Porsche 911 Carrera S", brand: "Porsche", price: 19999, img: "https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=600", seats: 2, trans: "Auto", fuel: "Petrol", rating: 4.9, reviews: 120, popular: true },
    { id: 2, name: "Mercedes Benz S-Class", brand: "Mercedes", price: 14999, img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600", seats: 4, trans: "Auto", fuel: "Petrol", rating: 4.8, reviews: 85, popular: false },
    { id: 3, name: "BMW 7 Series", brand: "BMW", price: 15499, img: "https://images.unsplash.com/photo-1555353540-64fd1b6228fa?w=600", seats: 4, trans: "Auto", fuel: "Diesel", rating: 4.7, reviews: 92, popular: true },
    { id: 4, name: "Range Rover Evoque", brand: "Land Rover", price: 11999, img: "https://images.unsplash.com/photo-1562141989-c5c79ac8f576?w=600", seats: 5, trans: "Auto", fuel: "Diesel", rating: 4.6, reviews: 150, popular: false },
    { id: 5, name: "Audi A6", brand: "Audi", price: 10999, img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600", seats: 5, trans: "Auto", fuel: "Petrol", rating: 4.5, reviews: 78, popular: false },
    { id: 6, name: "Volvo Q7", brand: "Volvo", price: 12499, img: "https://images.unsplash.com/photo-1620292723707-1607a976378e?w=600", seats: 7, trans: "Auto", fuel: "Diesel", rating: 4.8, reviews: 112, popular: true },
  ];

  return (
    <div className="bg-background min-h-screen pb-20">
      {/* Hero Banner */}
      <div className="bg-secondary text-white h-48 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&auto=format&fit=crop" className="w-full h-full object-cover" alt="Cars" />
        </div>
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <div className="relative z-20 text-center">
          <h1 className="font-serif text-4xl font-bold mb-2">All Cars</h1>
          <div className="text-sm text-muted-foreground font-medium flex justify-center items-center gap-2">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>&gt;</span>
            <span className="text-primary">Cars</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8 flex flex-col md:flex-row gap-8">
        {/* Left Sidebar Filters */}
        <aside className="w-full md:w-[280px] shrink-0 space-y-8">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <Input className="pl-10 h-12 bg-white border-border" placeholder="Search Cars..." />
          </div>

          <div className="bg-white rounded-xl border border-border p-6 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-border">
              <h3 className="font-serif font-bold text-lg">Filters</h3>
              <SlidersHorizontal className="w-5 h-5 text-muted-foreground" />
            </div>

            <div className="space-y-4">
              <h4 className="font-medium text-sm text-foreground">Category</h4>
              <button className="w-full flex justify-between items-center bg-muted/50 p-3 rounded-lg text-sm border border-border">
                <span>Any Category</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium text-sm text-foreground">Brand</h4>
              <button className="w-full flex justify-between items-center bg-muted/50 p-3 rounded-lg text-sm border border-border">
                <span>Any Brand</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium text-sm text-foreground">Fuel Type</h4>
              <div className="space-y-3">
                {[
                  { label: "Petrol", count: 120 },
                  { label: "Diesel", count: 85 },
                  { label: "Electric", count: 30 },
                  { label: "Hybrid", count: 21 },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox id={`fuel-${i}`} />
                      <label htmlFor={`fuel-${i}`} className="text-sm font-medium leading-none text-foreground/80">{item.label}</label>
                    </div>
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="font-medium text-sm text-foreground">Price Range</h4>
              </div>
              <div className="pt-4">
                <Slider defaultValue={[20]} max={100} step={1} className="w-full" />
                <div className="flex justify-between items-center mt-4 text-sm font-mono font-medium">
                  <span>₹999</span>
                  <span>₹20,000+</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium text-sm text-foreground">Features</h4>
              <div className="space-y-3">
                {["AC", "GPS", "Bluetooth", "Child Seat", "Camera"].map((item, i) => (
                  <div key={i} className="flex items-center space-x-2">
                    <Checkbox id={`feat-${i}`} />
                    <label htmlFor={`feat-${i}`} className="text-sm font-medium leading-none text-foreground/80">{item}</label>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 flex gap-3">
              <Button className="flex-1 bg-primary hover:bg-accent text-primary-foreground font-medium">Apply</Button>
              <Button variant="outline" className="flex-1">Reset</Button>
            </div>
          </div>
        </aside>

        {/* Right Content */}
        <main className="flex-1">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <p className="text-muted-foreground text-sm font-medium">Showing <span className="text-foreground">1-12</span> of 256 cars</p>
            <div className="flex items-center gap-3">
              <div className="flex bg-white rounded-lg border border-border p-1">
                <button className="p-1.5 bg-secondary text-white rounded shadow-sm"><LayoutGrid className="w-4 h-4" /></button>
                <button className="p-1.5 text-muted-foreground hover:text-foreground"><List className="w-4 h-4" /></button>
              </div>
              <button className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-border text-sm font-medium">
                Sort by: Recommended <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockCars.map((car) => (
              <div key={car.id} className="bg-white rounded-xl overflow-hidden border border-border shadow-sm group hover:shadow-md transition-shadow relative flex flex-col">
                {car.popular && (
                  <div className="absolute top-4 left-4 z-10 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
                    Popular
                  </div>
                )}
                <button className="absolute top-4 right-4 z-10 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white text-muted-foreground hover:text-destructive transition-colors">
                  <Heart className="w-4 h-4" />
                </button>
                
                <div className="h-48 overflow-hidden bg-muted relative">
                  <img src={car.img} alt={car.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="text-xs text-muted-foreground font-medium mb-1 uppercase tracking-wider">{car.brand}</p>
                      <h3 className="font-serif font-bold text-lg text-foreground leading-tight">{car.name}</h3>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1 mb-4">
                    <Star className="w-4 h-4 fill-primary text-primary" />
                    <span className="text-sm font-medium">{car.rating}</span>
                    <span className="text-xs text-muted-foreground">({car.reviews} reviews)</span>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                    <span className="bg-muted px-2 py-1 rounded text-xs font-medium text-muted-foreground flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-primary block"></span>{car.seats} Seats
                    </span>
                    <span className="bg-muted px-2 py-1 rounded text-xs font-medium text-muted-foreground flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-primary block"></span>{car.trans}
                    </span>
                    <span className="bg-muted px-2 py-1 rounded text-xs font-medium text-muted-foreground flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-primary block"></span>{car.fuel}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
                    <div>
                      <p className="text-xs text-muted-foreground mb-0.5">Price</p>
                      <p className="font-mono text-xl font-bold text-primary">₹{car.price.toLocaleString()} <span className="text-sm font-sans text-muted-foreground font-normal">/day</span></p>
                    </div>
                    <Link href={`/cars/${car.id}`} className="bg-secondary hover:bg-secondary/90 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                      Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-12 gap-2">
            <Button variant="outline" className="w-10 h-10 p-0 border-primary text-primary bg-primary/5">1</Button>
            <Button variant="outline" className="w-10 h-10 p-0 text-muted-foreground">2</Button>
            <Button variant="outline" className="w-10 h-10 p-0 text-muted-foreground">3</Button>
            <span className="w-10 h-10 flex items-center justify-center text-muted-foreground">...</span>
            <Button variant="outline" className="w-10 h-10 p-0 text-muted-foreground">22</Button>
            <Button variant="outline" className="w-10 h-10 p-0 text-muted-foreground">&gt;</Button>
          </div>
        </main>
      </div>
    </div>
  );
}