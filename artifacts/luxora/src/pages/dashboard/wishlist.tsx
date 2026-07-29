import { Link } from "wouter";
import { Heart, Star, Users, Zap, Fuel, Trash2, ArrowRight, Car, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

export default function WishlistPage() {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart, items: cartItems } = useCart();

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-foreground">My Wishlist</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            {items.length === 0 ? "No saved cars yet" : `${items.length} saved car${items.length > 1 ? "s" : ""} waiting for you`}
          </p>
        </div>
        <Button asChild variant="outline" className="border-border rounded-xl hover:border-primary">
          <Link href="/cars"><Car className="w-4 h-4 mr-2" /> Browse More Cars</Link>
        </Button>
      </div>

      {items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-border p-20 text-center shadow-sm">
          <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-5">
            <Heart className="w-10 h-10 text-red-300" />
          </div>
          <h3 className="font-serif text-xl font-bold text-foreground mb-2">Your wishlist is empty</h3>
          <p className="text-muted-foreground text-sm mb-6">Save cars you love from the Cars page and come back to book them later</p>
          <Button asChild className="bg-primary hover:bg-accent text-primary-foreground rounded-xl px-8">
            <Link href="/cars">Explore Cars <ArrowRight className="w-4 h-4 ml-2" /></Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {items.map(car => {
            const inCart = cartItems.some(i => i.id === car.id);
            return (
              <div key={car.id} className="bg-white rounded-2xl border border-border shadow-sm hover:shadow-lg hover:border-primary/30 transition-all group relative overflow-hidden flex flex-col">
                {/* Remove */}
                <button
                  onClick={() => removeFromWishlist(car.id)}
                  className="absolute top-4 right-4 z-10 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-red-400 hover:text-white hover:bg-red-500 transition-all shadow-sm"
                  title="Remove from wishlist"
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
                      <button
                        onClick={() => addToCart({ id: car.id, name: car.name, brand: car.brand, type: car.category, fuel: car.fuel, trans: car.trans, seats: car.seats, price: car.price, img: car.img })}
                        className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors flex items-center gap-1 ${inCart ? "bg-primary/10 text-primary border border-primary/20" : "bg-muted hover:bg-muted/70 text-foreground"}`}
                        title={inCart ? "In Cart" : "Add to Cart"}
                      >
                        <ShoppingCart className="w-3.5 h-3.5" /> {inCart ? "In Cart" : "Add"}
                      </button>
                      <Link href={`/cars/${car.id}`} className="px-4 py-2 rounded-xl bg-primary hover:bg-accent text-primary-foreground text-sm font-medium transition-colors">
                        Book
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
