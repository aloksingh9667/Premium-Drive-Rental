import { Link, useParams } from "wouter";
import { ArrowLeft, Calendar, Clock, User, Share2, Heart, Facebook, Twitter, Linkedin, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const RELATED = [
  {
    id: 2,
    title: "How to Choose the Right Car for Your Journey",
    img: "https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=400&h=260&fit=crop&q=80",
    date: "Apr 20, 2024",
    readTime: "3 min read",
    category: "Car Reviews",
  },
  {
    id: 3,
    title: "Weekend Getaways from Bangalore",
    img: "https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?w=400&h=260&fit=crop&q=80",
    date: "Apr 12, 2024",
    readTime: "4 min read",
    category: "Travel Tips",
  },
  {
    id: 4,
    title: "Self Drive Car Rental vs Taxi: Which is Better?",
    img: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=400&h=260&fit=crop&q=80",
    date: "Mar 30, 2024",
    readTime: "3 min read",
    category: "Travel Tips",
  },
];

export default function BlogDetailPage() {
  const params = useParams<{ id: string }>();

  return (
    <div className="bg-background min-h-screen pb-20">
      {/* Hero */}
      <div className="relative h-72 md:h-[420px] overflow-hidden bg-secondary">
        <img
          src="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1400&h=700&fit=crop&q=80"
          alt="Blog Post"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-end pb-10">
          <span className="bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full mb-4 inline-block w-fit">Road Trips</span>
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-white mb-4 max-w-3xl leading-snug">
            10 Scenic Road Trips Across India You Must Experience
          </h1>
          <div className="flex flex-wrap items-center gap-5 text-white/60 text-sm">
            <span className="flex items-center gap-2"><User className="w-4 h-4" /> By Priya Sharma</span>
            <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> May 11, 2024</span>
            <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> 5 min read</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Article */}
          <article className="flex-1 min-w-0">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
              <Link href="/" className="hover:text-primary">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/blog" className="hover:text-primary">Blog</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground">Road Trips</span>
            </div>

            {/* Content */}
            <div className="prose prose-lg max-w-none text-foreground">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                India is a land of diverse landscapes and breathtaking scenery. Whether you love mountains, beaches, or forests, there's a road trip for you. Self-driving lets you set your own pace, stop wherever you wish, and truly experience each destination.
              </p>

              <h2 className="font-serif text-2xl font-bold text-foreground mt-10 mb-4">1. Manali to Leh, Himachal Pradesh</h2>
              <div className="rounded-2xl overflow-hidden h-56 mb-6">
                <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&h=400&fit=crop&q=80" alt="Manali to Leh" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6">
                One of the most iconic road trips in the world, the Manali to Leh highway passes through some of the highest mountain passes on earth. The route is best driven between June and September, when the roads are clear of snow. Expect dramatic passes like Rohtang La and Baralacha La, turquoise lakes, and monasteries perched on cliffsides.
              </p>

              <h2 className="font-serif text-2xl font-bold text-foreground mt-10 mb-4">2. Goa to Maharashtra, Coastal Route</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                A drive along the Konkan coastline reveals some of India's most pristine beaches, coconut groves, and ancient forts. Start in Goa and make your way up to Ratnagiri or Malvan, stopping at little-known beaches and indulging in fresh seafood at roadside shacks.
              </p>

              <h2 className="font-serif text-2xl font-bold text-foreground mt-10 mb-4">3. Bangalore to Coorg, Karnataka</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Coorg, known as the Scotland of India, is a paradise for coffee lovers and nature enthusiasts. The drive from Bangalore takes you through lush greenery, coffee plantations, and misty hills. It's perfect for a weekend getaway.
              </p>

              <blockquote className="border-l-4 border-primary pl-6 py-2 my-8 bg-primary/5 rounded-r-xl">
                <p className="text-foreground font-serif text-xl italic font-medium leading-relaxed">
                  "The journey itself is the destination. Every road trip with Luxora has been an unforgettable adventure."
                </p>
                <cite className="text-muted-foreground text-sm mt-2 block">— Rohit Sharma, Luxora Customer</cite>
              </blockquote>

              <h2 className="font-serif text-2xl font-bold text-foreground mt-10 mb-4">Conclusion</h2>
              <p className="text-muted-foreground leading-relaxed">
                India's road trip routes are as varied as the country itself. From snow-capped Himalayan passes to sun-drenched coastal roads, there's something for every kind of traveler. Book a premium self-drive car with Luxora and hit the road on your own terms.
              </p>
            </div>

            {/* Share */}
            <div className="flex items-center gap-4 mt-12 pt-8 border-t border-border">
              <span className="font-medium text-sm text-foreground">Share this article:</span>
              <div className="flex gap-3">
                {[{ icon: Facebook, label: "Facebook" }, { icon: Twitter, label: "Twitter" }, { icon: Linkedin, label: "LinkedIn" }].map(({ icon: Icon, label }) => (
                  <button key={label} className="w-9 h-9 rounded-full bg-muted hover:bg-primary hover:text-white text-muted-foreground flex items-center justify-center transition-colors">
                    <Icon className="w-4 h-4" />
                  </button>
                ))}
              </div>
              <button className="ml-auto flex items-center gap-2 text-sm text-muted-foreground hover:text-destructive transition-colors">
                <Heart className="w-4 h-4" /> Save
              </button>
            </div>

            {/* Related Posts */}
            <div className="mt-16">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6">You May Also Like</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {RELATED.map((post) => (
                  <Link key={post.id} href={`/blog/${post.id}`} className="group bg-white rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-md transition-shadow block">
                    <div className="h-40 overflow-hidden">
                      <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                    </div>
                    <div className="p-4">
                      <span className="text-primary text-[10px] font-bold uppercase tracking-wider">{post.category}</span>
                      <h3 className="font-serif font-bold text-sm text-foreground mt-1 group-hover:text-primary transition-colors leading-snug line-clamp-2">{post.title}</h3>
                      <div className="flex items-center gap-2 text-[11px] text-muted-foreground mt-2">
                        <span>{post.date}</span>
                        <span>·</span>
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="w-full lg:w-72 shrink-0 space-y-6">
            <Link href="/blog" className="flex items-center gap-2 text-primary hover:text-accent font-medium text-sm mb-2">
              <ArrowLeft className="w-4 h-4" /> Back to Blog
            </Link>

            {/* Author */}
            <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">
              <h3 className="font-serif font-bold text-base text-foreground mb-4">About the Author</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="font-bold text-primary">PS</span>
                </div>
                <div>
                  <p className="font-semibold text-sm text-foreground">Priya Sharma</p>
                  <p className="text-xs text-muted-foreground">Travel Writer</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Priya is a travel enthusiast and road trip veteran who has driven across 25+ Indian states with Luxora.
              </p>
            </div>

            {/* Popular Posts */}
            <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">
              <h3 className="font-serif font-bold text-base text-foreground mb-4">Popular Posts</h3>
              <div className="space-y-4">
                {RELATED.map((post, i) => (
                  <Link key={i} href={`/blog/${post.id}`} className="flex items-start gap-3 group">
                    <div className="w-16 h-12 rounded-lg overflow-hidden shrink-0">
                      <img src={post.img} alt={post.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-foreground group-hover:text-primary transition-colors leading-snug line-clamp-2">{post.title}</p>
                      <p className="text-[11px] text-muted-foreground mt-1">{post.date}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="bg-secondary rounded-2xl p-6 text-white">
              <h3 className="font-serif font-bold text-lg mb-2">Ready to Drive?</h3>
              <p className="text-white/60 text-xs mb-5 leading-relaxed">Book a premium self-drive car and make your road trip unforgettable.</p>
              <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-accent">
                <Link href="/cars">Browse Cars</Link>
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
