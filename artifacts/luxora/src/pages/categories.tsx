import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export default function Categories() {
  const categories = [
    { name: "Luxury", count: 45, price: 9999, img: "https://images.unsplash.com/photo-1549314419-48cbab64fc29?w=600", desc: "Premium sedans and executives" },
    { name: "Sports", count: 24, price: 14999, img: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=600", desc: "High performance & speed" },
    { name: "SUV", count: 86, price: 4999, img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600", desc: "Spacious and powerful" },
    { name: "Electric", count: 15, price: 5999, img: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600", desc: "Zero emissions, full power" },
    { name: "Convertible", count: 12, price: 12999, img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600", desc: "Open top driving experience" },
    { name: "Sedan", count: 120, price: 2999, img: "https://images.unsplash.com/photo-1550355291-bbee04a92027?w=600", desc: "Comfortable city drives" },
    { name: "Off Road", count: 28, price: 8999, img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600", desc: "Adventure ready vehicles" },
    { name: "Family", count: 64, price: 3999, img: "https://images.unsplash.com/photo-1542362567-b07e54358753?w=600", desc: "7-seaters and minivans" },
    { name: "Pickup", count: 18, price: 4500, img: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=600", desc: "Utility and cargo space" },
  ];

  return (
    <div className="bg-background min-h-screen pb-20">
      {/* Hero Banner */}
      <div className="bg-secondary text-white h-48 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          <img src="https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=1200&auto=format&fit=crop" className="w-full h-full object-cover" alt="Categories" />
        </div>
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <div className="relative z-20 text-center">
          <h1 className="font-serif text-4xl font-bold mb-2">Categories</h1>
          <div className="text-sm text-muted-foreground font-medium flex justify-center items-center gap-2">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>&gt;</span>
            <span className="text-primary">Categories</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-16">
        <div className="text-center mb-12">
          <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">Our Fleet</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">Explore By Category</h2>
        </div>

        {/* 3x3 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, i) => (
            <Link key={i} href={`/cars?category=${cat.name.toLowerCase()}`} className="group block">
              <div className="relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all h-64 border border-border bg-white">
                <div className="absolute inset-0 z-0 bg-muted">
                  <img src={cat.img} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                {/* Gradient overlay just at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
                
                <div className="absolute inset-0 z-20 p-6 flex flex-col justify-end">
                  <div className="flex justify-between items-end">
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-white mb-1">{cat.name}</h3>
                      <p className="text-white/70 text-sm font-medium">{cat.count} Cars Available</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground transform translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all">
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Popular Collections Section */}
      <div className="container mx-auto px-4 mt-24 mb-12">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">Popular Collections</h2>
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
    </div>
  );
}