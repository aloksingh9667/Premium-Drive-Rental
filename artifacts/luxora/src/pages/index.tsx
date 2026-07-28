import { Button } from "@/components/ui/button";
import { useListFeaturedCars, useListCategories } from "@workspace/api-client-react";
import { Link } from "wouter";
import { ArrowRight, Star, ShieldCheck, Clock, CreditCard, Users, Search, Heart } from "lucide-react";

export default function Home() {
  // We would use these hooks normally
  // const { data: categories } = useListCategories();
  // const { data: featuredCars } = useListFeaturedCars();

  const mockCategories = [
    { name: "Luxury", count: 45, price: 9999, img: "https://images.unsplash.com/photo-1549314419-48cbab64fc29?w=600&auto=format&fit=crop" },
    { name: "Sports", count: 24, price: 14999, img: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=600&auto=format&fit=crop" },
    { name: "SUV", count: 86, price: 4999, img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&auto=format&fit=crop" },
    { name: "Sedan", count: 120, price: 2999, img: "https://images.unsplash.com/photo-1550355291-bbee04a92027?w=600&auto=format&fit=crop" },
    { name: "Electric", count: 15, price: 5999, img: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&auto=format&fit=crop" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden bg-secondary">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1503376713175-1082c3c973a9?q=80&w=2500&auto=format&fit=crop" 
            alt="Luxury Car Dark" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10 pt-16">
          <div className="max-w-2xl">
            <h1 className="text-white font-serif text-5xl md:text-7xl font-bold leading-tight mb-4">
              Drive the <br/>
              <span className="italic text-primary">Extraordinary</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed max-w-lg">
              Discover unmatched comfort and luxury. Premium self-drive car rental service across major cities in India.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-accent h-14 px-8 text-lg rounded-full">
                Book Now
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 hover:text-white h-14 px-8 text-lg rounded-full backdrop-blur-sm bg-transparent">
                <Search className="w-5 h-5 mr-2" /> Explore Fleet
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b border-border py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x-0 md:divide-x divide-border">
            <div className="text-center px-4">
              <h3 className="font-mono text-3xl font-bold text-foreground mb-1">25K+</h3>
              <p className="text-muted-foreground text-sm uppercase tracking-wider">Satisfied Customers</p>
            </div>
            <div className="text-center px-4">
              <h3 className="font-mono text-3xl font-bold text-foreground mb-1">10K+</h3>
              <p className="text-muted-foreground text-sm uppercase tracking-wider">Cars Available</p>
            </div>
            <div className="text-center px-4">
              <h3 className="font-mono text-3xl font-bold text-foreground mb-1">50+</h3>
              <p className="text-muted-foreground text-sm uppercase tracking-wider">Locations</p>
            </div>
            <div className="text-center px-4">
              <div className="flex items-center justify-center gap-1 mb-1">
                <h3 className="font-mono text-3xl font-bold text-foreground">4.9</h3>
                <Star className="w-6 h-6 fill-primary text-primary pb-1" />
              </div>
              <p className="text-muted-foreground text-sm uppercase tracking-wider">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Browse by Category */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">Our Fleet</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">Browse by Category</h2>
            </div>
            <Link href="/categories" className="hidden md:flex items-center text-primary font-medium hover:text-accent transition-colors group">
              View All <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="flex overflow-x-auto pb-8 -mx-4 px-4 snap-x snap-mandatory hide-scrollbar gap-6">
            {mockCategories.map((cat, i) => (
              <Link key={i} href={`/cars?category=${cat.name.toLowerCase()}`} className="min-w-[280px] sm:min-w-[320px] bg-white rounded-2xl overflow-hidden border border-border shadow-sm group hover:shadow-lg transition-all snap-start block">
                <div className="h-[200px] overflow-hidden">
                  <img src={cat.img} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="font-serif font-bold text-xl text-foreground">{cat.name}</h3>
                    <span className="bg-secondary/5 text-secondary px-2 py-1 rounded text-xs font-medium">{cat.count} Cars</span>
                  </div>
                  <p className="text-muted-foreground text-sm">From <span className="font-mono font-bold text-primary">₹{cat.price}</span> /day</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">Curated For You</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">Featured Collections</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            <div className="group relative h-[300px] rounded-2xl overflow-hidden shadow-md">
              <img src="https://images.unsplash.com/photo-1549314419-48cbab64fc29?w=800&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Luxury" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <h3 className="font-serif text-2xl font-bold text-white mb-1">Luxury Collection</h3>
                <Link href="/cars?collection=luxury" className="inline-flex items-center text-primary font-medium hover:text-accent text-sm mt-2">
                  Explore <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
            <div className="group relative h-[300px] rounded-2xl overflow-hidden shadow-md">
              <img src="https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Adventure" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <h3 className="font-serif text-2xl font-bold text-white mb-1">Adventure Collection</h3>
                <Link href="/cars?collection=adventure" className="inline-flex items-center text-primary font-medium hover:text-accent text-sm mt-2">
                  Explore <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
            <div className="group relative h-[300px] rounded-2xl overflow-hidden shadow-md">
              <img src="https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Family" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <h3 className="font-serif text-2xl font-bold text-white mb-1">Family Collection</h3>
                <Link href="/cars?collection=family" className="inline-flex items-center text-primary font-medium hover:text-accent text-sm mt-2">
                  Explore <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
            <div className="group relative h-[300px] rounded-2xl overflow-hidden shadow-md">
              <img src="https://images.unsplash.com/photo-1550355291-bbee04a92027?w=800&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Budget" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <h3 className="font-serif text-2xl font-bold text-white mb-1">Budget Collection</h3>
                <Link href="/cars?collection=budget" className="inline-flex items-center text-primary font-medium hover:text-accent text-sm mt-2">
                  Explore <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending / Popular Cars */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">Most Loved</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">Trending Cars</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-xl overflow-hidden border border-border shadow-sm group hover:shadow-md transition-shadow relative flex flex-col">
                <button className="absolute top-4 right-4 z-10 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white text-muted-foreground hover:text-destructive transition-colors">
                  <Heart className="w-4 h-4" />
                </button>
                <div className="h-48 overflow-hidden bg-muted relative">
                  <img src="https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=600" alt="Car" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-xs text-muted-foreground font-medium mb-1 uppercase tracking-wider">Porsche</p>
                  <h3 className="font-serif font-bold text-lg text-foreground leading-tight mb-2">911 Carrera S</h3>
                  
                  <div className="flex items-center gap-1 mb-4">
                    <Star className="w-4 h-4 fill-primary text-primary" />
                    <span className="text-sm font-medium">4.9</span>
                    <span className="text-xs text-muted-foreground">(120 reviews)</span>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
                    <div>
                      <p className="font-mono text-lg font-bold text-primary">₹19,999 <span className="text-sm font-sans text-muted-foreground font-normal">/day</span></p>
                    </div>
                    <Link href="/cars/1" className="bg-secondary hover:bg-secondary/90 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                      Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white px-8 h-12 rounded-full">
              View All Cars
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 bg-secondary text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4 text-primary">
                <CreditCard className="w-8 h-8" />
              </div>
              <h4 className="font-serif font-bold text-lg mb-2">No Hidden Charges</h4>
              <p className="text-muted-foreground text-sm">Pay exactly what you see. Transparent pricing always.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4 text-primary">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h4 className="font-serif font-bold text-lg mb-2">24/7 Customer Support</h4>
              <p className="text-muted-foreground text-sm">We are here to help you anytime, anywhere.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4 text-primary">
                <Clock className="w-8 h-8" />
              </div>
              <h4 className="font-serif font-bold text-lg mb-2">Flexible Cancellation</h4>
              <p className="text-muted-foreground text-sm">Plans change. Cancel up to 24 hours before pickup.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4 text-primary">
                <Users className="w-8 h-8" />
              </div>
              <h4 className="font-serif font-bold text-lg mb-2">Trusted by 25K+ Users</h4>
              <p className="text-muted-foreground text-sm">Join our community of satisfied luxury drivers.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}