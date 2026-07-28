import { useState } from "react";
import { Link } from "wouter";
import { Heart, Star, Users, Zap, Fuel, Trash2, ArrowRight, Car } from "lucide-react";
import { Button } from "@/components/ui/button";

const INITIAL = [
  { id: 1, name: "Porsche 911 Carrera S", brand: "Porsche", price: 19999, img: "https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=500&h=320&fit=crop&q=80", seats: 2, trans: "Auto", fuel: "Petrol", rating: 4.9, reviews: 120, category: "Sports" },
  { id: 2, name: "Range Rover Evoque", brand: "Land Rover", price: 7499, img: "https://images.unsplash.com/photo-1562141989-c5c79ac8f576?w=500&h=320&fit=crop&q=80", seats: 5, trans: "Auto", fuel: "Diesel", rating: 4.8, reviews: 98, category: "SUV" },
  { id: 3, name: "Tesla Model 3", brand: "Tesla", price: 5999, img: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=500&h=320&fit=crop&q=80", seats: 5, trans: "Auto", fuel: "Electric", rating: 4.9, reviews: 112, category: "Electric" },
  { id: 4, name: "Audi R8 V10", brand: "Audi", price: 18499, img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=500&h=320&fit=crop&q=80", seats: 2, trans: "Auto", fuel: "Petrol", rating: 4.9, reviews: 75, category: "Sports" },
  { id: 5, name: "BMW M4 Competition", brand: "BMW", price: 14999, img: "https://images.unsplash.com/photo-1555353540-64fd1b6228fa?w=500&h=320&fit=crop&q=80", seats: 4, trans: "Auto", fuel: "Petrol", rating: 4.7, reviews: 88, category: "Sports" },
];

export default function WishlistPage() {
  const [items, setItems] = useState(INITIAL);

  const remove = (id: number) => setItems(p => p.filter(c => c.id !== id));

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-foreground">My Wishlist</h1>
          <p className="text-muted-foreground mt-1 text-sm">{items.length} saved cars waiting for you</p>
        </div>
        <Button asChild variant="outline" className="border-border rounded-xl hover:border-primary">
          <Link href="/cars"><Car className="w-4 h-4 mr-2" /> Browse More Cars</Link>
        </Button>
      </div>

      {items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-border p-20 text-center shadow-sm">
          <Heart className="w-14 h-14 text-muted-foreground/30 mx-auto mb-5" />
          <h3 className="font-serif text-xl font-bold text-foreground mb-2">Your wishlist is empty</h3>
          <p className="text-muted-foreground text-sm mb-6">Save cars you love and come back to book them later</p>
          <Button asChild className="bg-primary hover:bg-accent text-primary-foreground rounded-xl px-8">
            <Link href="/cars">Explore Cars <ArrowRight className="w-4 h-4 ml-2" /></Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {items.map(car => (
            <div key={car.id} className="bg-white rounded-2xl border border-border shadow-sm hover:shadow-lg hover:border-primary/30 transition-all group relative overflow-hidden flex flex-col">
              {/* Remove */}
              <button
                onClick={() => remove(car.id)}
                className="absolute top-4 right-4 z-10 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all shadow-sm"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              <span className="absolute top-4 left-4 z-10 bg-primary/90 text-primary-foreground text-[10px] font-bold uppercase px-2 py-1 rounded-full">
                {car.category}
              </span>

              <div className="h-48 overflow-hidden">
                <img src={car.img} alt={car.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>

              <div className="p-5 flex-1 flex flex-col gap-3">
                <div>
                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">{car.brand}</p>
                  <h3 className="font-serif font-bold text-lg text-foreground mt-0.5">{car.name}</h3>
                </div>

                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map(i => <Star key={i} className={`w-3.5 h-3.5 ${i <= Math.floor(car.rating) ? "fill-primary text-primary" : "text-muted-foreground/30"}`} />)}
                  <span className="text-sm font-semibold ml-1">{car.rating}</span>
                  <span className="text-xs text-muted-foreground">({car.reviews})</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  <span className="bg-muted px-2.5 py-1 rounded-lg text-xs font-medium text-muted-foreground flex items-center gap-1"><Users className="w-3 h-3" /> {car.seats} Seats</span>
                  <span className="bg-muted px-2.5 py-1 rounded-lg text-xs font-medium text-muted-foreground flex items-center gap-1"><Zap className="w-3 h-3" /> {car.trans}</span>
                  <span className="bg-muted px-2.5 py-1 rounded-lg text-xs font-medium text-muted-foreground flex items-center gap-1"><Fuel className="w-3 h-3" /> {car.fuel}</span>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-border mt-auto">
                  <p className="font-mono text-xl font-bold text-primary">
                    ₹{car.price.toLocaleString()} <span className="text-xs font-sans text-muted-foreground font-normal">/day</span>
                  </p>
                  <div className="flex gap-2">
                    <Link href={`/cars/${car.id}`} className="px-4 py-2 rounded-xl bg-muted hover:bg-muted/70 text-sm font-medium text-foreground transition-colors">
                      View
                    </Link>
                    <Link href={`/booking?car=${car.id}`} className="px-4 py-2 rounded-xl bg-primary hover:bg-accent text-primary-foreground text-sm font-medium transition-colors">
                      Book
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
