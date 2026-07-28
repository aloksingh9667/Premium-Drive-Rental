import { Link } from "wouter";
import { ArrowRight, Target, Eye, CheckCircle, Star, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";

const STATS = [
  { value: "25K+", label: "Satisfied Customers" },
  { value: "100+", label: "Premium Cars" },
  { value: "50+", label: "Locations" },
  { value: "4.9", label: "Customer Rating", star: true },
];

const WHY_ITEMS = [
  { title: "Wide Range", desc: "500+ Premium Cars in every segment" },
  { title: "Best Prices", desc: "Competitive pricing for every budget" },
  { title: "Flexible Booking", desc: "Free cancellation, easy rescheduling" },
  { title: "24/7 Support", desc: "Round-the-clock customer assistance" },
  { title: "Safety First", desc: "Fully insured and sanitized vehicles" },
  { title: "No Hidden Costs", desc: "Transparent pricing, always" },
];

const JOURNEY = [
  { year: "2018", label: "Founded", desc: "Luxora was born with 10 cars in Mumbai" },
  { year: "2019", label: "Expanding Cities", desc: "Expanded to 5 major cities" },
  { year: "2021", label: "Growing Fast", desc: "Crossed 10,000 happy customers" },
  { year: "2023", label: "500+ Cars", desc: "Fleet grew to 500+ premium vehicles" },
  { year: "2025", label: "The Future", desc: "Pan-India presence and EV fleet" },
];

const TESTIMONIALS = [
  { name: "Rohit Sharma", role: "Mumbai", rating: 5, text: "Absolutely premium experience! The car was spotless and the service was outstanding." },
  { name: "Ananya Patel", role: "Bangalore", rating: 5, text: "Best self-drive rental I've used. Smooth booking, great cars, zero hassle." },
  { name: "Vikram Singh", role: "Delhi", rating: 5, text: "Took a Porsche for a weekend drive to Manali. Unforgettable experience!" },
];

export default function AboutPage() {
  return (
    <div className="bg-background min-h-screen pb-20">
      {/* Hero */}
      <div className="relative h-80 md:h-[420px] overflow-hidden bg-secondary flex items-end pb-16">
        <img
          src="https://images.unsplash.com/photo-1617531653332-bd46c16f7d9f?w=1400&h=700&fit=crop&q=80"
          alt="About Luxora"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
        <div className="relative z-10 container mx-auto px-6 md:px-12 max-w-3xl">
          <span className="text-primary font-bold tracking-widest text-xs uppercase mb-3 block">Our Story</span>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-white leading-tight mb-4">
            Driven by Passion,<br />
            <span className="italic text-primary">Defined by Excellence.</span>
          </h1>
          <p className="text-white/70 text-base md:text-lg max-w-xl">
            Luxora is more than just a self-drive rental service. We're a premium automotive experience that empowers you to explore freedom, comfort, and trust.
          </p>
        </div>
      </div>

      {/* Stats */}
      <section className="container mx-auto px-4 -mt-8 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl border border-border grid grid-cols-2 md:grid-cols-4 divide-x divide-border overflow-hidden">
          {STATS.map((s, i) => (
            <div key={i} className="p-6 text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <span className="font-mono text-3xl md:text-4xl font-black text-foreground">{s.value}</span>
                {s.star && <Star className="w-6 h-6 fill-primary text-primary" />}
              </div>
              <p className="text-muted-foreground text-xs uppercase tracking-wider font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Story */}
      <section className="container mx-auto px-4 mt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-primary font-bold tracking-widest text-xs uppercase mb-3 block">Best Story</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
              Redefining The Way<br />You Drive
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              At Luxora, we believe that every journey deserves a premium experience. Founded in 2018, we started with a simple vision — to make luxury self-drive cars accessible, reliable, and affordable for everyone.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Today, we are proud to be one of India's most trusted self-drive rental brands, with a fleet of 500+ premium vehicles across 50+ locations. From a weekend getaway to a cross-country road trip, Luxora is your perfect co-pilot.
            </p>
            <Button asChild className="bg-primary text-primary-foreground hover:bg-accent rounded-full px-8 h-12">
              <Link href="/cars">Explore Our Fleet <ArrowRight className="w-4 h-4 ml-2" /></Link>
            </Button>
          </div>
          <div className="relative h-80 md:h-[440px] rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=800&h=600&fit=crop&q=80"
              alt="Luxora Car"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="container mx-auto px-4 mt-20">
        <div className="text-center mb-12">
          <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">What Drives Us</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">Our Mission & Vision</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl border border-border p-8 shadow-sm">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-5">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-foreground mb-3">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              To deliver a world-class self-drive rental experience that combines luxury, reliability, and affordability — empowering every Indian to explore the country on their own terms.
            </p>
          </div>
          <div className="bg-secondary rounded-2xl border border-secondary p-8 shadow-sm">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-5">
              <Eye className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-white mb-3">Our Vision</h3>
            <p className="text-white/70 leading-relaxed">
              To become India's most loved premium self-drive brand — known for exceptional vehicles, seamless technology, and a customer experience that rivals the world's best automotive brands.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="container mx-auto px-4 mt-20">
        <div className="text-center mb-12">
          <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">Our Advantages</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">Why Choose Luxora?</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {WHY_ITEMS.map((item, i) => (
            <div key={i} className="bg-white rounded-2xl border border-border p-5 text-center hover:border-primary hover:shadow-md transition-all">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                <CheckCircle className="w-5 h-5 text-primary" />
              </div>
              <h4 className="font-semibold text-sm text-foreground mb-1">{item.title}</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="container mx-auto px-4 mt-20">
        <div className="text-center mb-12">
          <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">Our Growth</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">Our Journey</h2>
        </div>
        <div className="flex flex-col md:flex-row items-start md:items-center gap-0 md:gap-0 overflow-x-auto pb-4">
          {JOURNEY.map((step, i) => (
            <div key={i} className="flex md:flex-col items-center md:items-center gap-4 md:gap-0 flex-1 min-w-[160px] text-center relative group">
              {i < JOURNEY.length - 1 && (
                <div className="hidden md:block absolute left-1/2 top-5 w-full h-0.5 bg-border z-0" style={{ left: '50%', width: '100%' }} />
              )}
              <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold z-10 shrink-0 shadow-md">
                {i + 1}
              </div>
              <div className="md:mt-4 text-left md:text-center">
                <p className="font-mono font-black text-primary text-lg">{step.year}</p>
                <p className="font-semibold text-sm text-foreground">{step.label}</p>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 mt-20">
        <div className="text-center mb-12">
          <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">Happy Customers</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">Trusted by Thousands</h2>
          <div className="flex items-center justify-center gap-1 mt-3">
            {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-primary text-primary" />)}
            <span className="font-mono font-bold text-foreground ml-2">4.9</span>
            <span className="text-muted-foreground text-sm ml-1">/ 5.0 (2,300+ Reviews)</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="bg-white rounded-2xl border border-border p-6 shadow-sm hover:shadow-md transition-shadow">
              <Quote className="w-8 h-8 text-primary/30 mb-4" />
              <p className="text-muted-foreground leading-relaxed mb-6 italic">"{t.text}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="font-bold text-primary text-sm">{t.name.charAt(0)}</span>
                </div>
                <div>
                  <p className="font-semibold text-sm text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 fill-primary text-primary" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
