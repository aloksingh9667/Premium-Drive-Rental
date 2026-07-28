import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

const CATEGORIES = [
  { name: "SUV", count: "120+", price: 2499, img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400&h=280&fit=crop&q=80", icon: "🚙" },
  { name: "Luxury", count: "80+", price: 4999, img: "https://images.unsplash.com/photo-1549314419-48cbab64fc29?w=400&h=280&fit=crop&q=80", icon: "✨" },
  { name: "Sedan", count: "150+", price: 1999, img: "https://images.unsplash.com/photo-1550355291-bbee04a92027?w=400&h=280&fit=crop&q=80", icon: "🚗" },
  { name: "Sports", count: "50+", price: 6999, img: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=400&h=280&fit=crop&q=80", icon: "🏎️" },
  { name: "Electric", count: "50+", price: 2299, img: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=280&fit=crop&q=80", icon: "⚡" },
  { name: "Off Road", count: "40+", price: 3499, img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&h=280&fit=crop&q=80", icon: "🏔️" },
  { name: "Family", count: "60+", price: 2199, img: "https://images.unsplash.com/photo-1542362567-b07e54358753?w=400&h=280&fit=crop&q=80", icon: "👨‍👩‍👧" },
  { name: "Convertible", count: "25+", price: 4199, img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=280&fit=crop&q=80", icon: "🌞" },
  { name: "Pickup", count: "20+", price: 3199, img: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=400&h=280&fit=crop&q=80", icon: "🛻" },
];

const COLLECTIONS = [
  { name: "Luxury Collection", desc: "Experience ultimate comfort", img: "https://images.unsplash.com/photo-1549314419-48cbab64fc29?w=600&h=400&fit=crop&q=80" },
  { name: "Adventure Collection", desc: "Built for every terrain", img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&h=400&fit=crop&q=80" },
  { name: "Family Collection", desc: "Perfect for the whole family", img: "https://images.unsplash.com/photo-1542362567-b07e54358753?w=600&h=400&fit=crop&q=80" },
  { name: "Budget Collection", desc: "Best value for money", img: "https://images.unsplash.com/photo-1550355291-bbee04a92027?w=600&h=400&fit=crop&q=80" },
];

export default function Categories() {
  return (
    <div className="bg-background min-h-screen pb-20">
      {/* Hero Banner */}
      <div className="relative h-56 md:h-72 overflow-hidden bg-secondary flex items-end pb-10">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1400&h=600&fit=crop&q=80"
          alt="Categories"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30" />
        <div className="relative z-10 container mx-auto px-6">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-2">Categories</h1>
          <div className="text-sm font-medium flex items-center gap-2 text-white/60">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span>&gt;</span>
            <span className="text-primary">Categories</span>
          </div>
        </div>
      </div>

      {/* Explore By Category */}
      <section className="container mx-auto px-4 mt-16">
        <div className="mb-10">
          <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">Choose Your Ride</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">Explore By Category</h2>
          <p className="text-muted-foreground mt-2 text-sm">Choose from a wide range of cars that suits your style and journey</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, i) => (
            <Link
              key={i}
              href={`/cars?category=${cat.name.toLowerCase()}`}
              className="group bg-white rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl hover:border-primary transition-all block"
            >
              {/* Icon badge */}
              <div className="flex items-center gap-2 px-4 pt-4 pb-2">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-xl">
                  {cat.icon}
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-foreground leading-none">{cat.name}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{cat.count} Cars</p>
                </div>
              </div>
              {/* Car image */}
              <div className="h-40 overflow-hidden mx-3 mb-3 rounded-xl bg-muted">
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Price */}
              <div className="px-4 pb-4 flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  From <span className="font-mono font-bold text-primary">₹{cat.price.toLocaleString()}</span> <span className="text-xs">/day</span>
                </p>
                <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary transform translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Collections */}
      <section className="container mx-auto px-4 mt-20">
        <div className="mb-10">
          <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">Curated For You</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">Popular Collections</h2>
          <p className="text-muted-foreground mt-2 text-sm">Curated collections for your next adventure</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {COLLECTIONS.map((col, i) => (
            <Link key={i} href={`/cars?collection=${col.name.toLowerCase().replace(" ", "-")}`} className="group relative h-[280px] rounded-2xl overflow-hidden shadow-md block">
              <img
                src={col.img}
                alt={col.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <h3 className="font-serif text-xl font-bold text-white mb-1">{col.name}</h3>
                <p className="text-white/60 text-xs mb-3">{col.desc}</p>
                <span className="inline-flex items-center text-primary font-medium hover:text-accent text-sm mt-1">
                  Explore <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trust Badges */}
      <section className="container mx-auto px-4 mt-16">
        <div className="bg-white rounded-2xl border border-border px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 divide-x-0 md:divide-x divide-border">
          {[
            { icon: "🚫", title: "No Hidden Charges", sub: "Transparent pricing" },
            { icon: "💬", title: "24/7 Customer Support", sub: "We're here to help" },
            { icon: "↩️", title: "Flexible Cancellation", sub: "Cancel anytime" },
            { icon: "⭐", title: "Trusted by 25K+ Users", sub: "4.9 star rated" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 px-4">
              <span className="text-2xl">{item.icon}</span>
              <div>
                <p className="font-semibold text-sm text-foreground">{item.title}</p>
                <p className="text-xs text-muted-foreground">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="container mx-auto px-4 mt-12">
        <div className="bg-secondary rounded-2xl px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-xl font-bold text-white mb-1">Subscribe to our newsletter</h3>
            <p className="text-muted-foreground text-sm">Get exclusive offers &amp; updates</p>
          </div>
          <div className="flex w-full md:w-auto">
            <input type="email" placeholder="Enter your email address" className="bg-white/10 text-white placeholder:text-white/50 px-4 py-3 rounded-l-xl outline-none text-sm flex-1 md:w-72 border border-white/10" />
            <button className="bg-primary text-primary-foreground hover:bg-accent px-6 py-3 rounded-r-xl text-sm font-semibold transition-colors">Subscribe</button>
          </div>
        </div>
      </section>
    </div>
  );
}
