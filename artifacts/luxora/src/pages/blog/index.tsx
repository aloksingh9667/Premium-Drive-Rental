import { Link } from "wouter";
import { ArrowRight, Search, Calendar, Clock, User, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const CATEGORIES = [
  { name: "Travel Tips", count: 24 },
  { name: "Car Reviews", count: 18 },
  { name: "Road Trips", count: 15 },
  { name: "Popular Posts", count: 12 },
  { name: "Customer Stories", count: 9 },
];

const POSTS = [
  {
    id: 1,
    title: "10 Scenic Road Trips Across India You Must Experience",
    excerpt: "India is a land of diverse landscapes and breathtaking scenery. Whether you love mountains, beaches, or forests, there's a road trip for you.",
    img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&h=500&fit=crop&q=80",
    date: "May 11, 2024",
    readTime: "5 min read",
    author: "By Priya Sharma",
    category: "Road Trips",
    featured: true,
  },
  {
    id: 2,
    title: "How to Choose the Right Car for Your Journey",
    excerpt: "Picking the perfect rental car depends on more than just price. Here's your complete guide.",
    img: "https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=500&h=320&fit=crop&q=80",
    date: "Apr 20, 2024",
    readTime: "3 min read",
    author: "By Rahul Jain",
    category: "Car Reviews",
  },
  {
    id: 3,
    title: "Weekend Getaways from Bangalore",
    excerpt: "Escape the city chaos with these beautiful weekend drives from Bangalore.",
    img: "https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?w=500&h=320&fit=crop&q=80",
    date: "Apr 12, 2024",
    readTime: "4 min read",
    author: "By Meera Nair",
    category: "Travel Tips",
  },
  {
    id: 4,
    title: "Self Drive Car Rental vs Taxi: Which is Better?",
    excerpt: "We compare the two options to help you make the smartest travel decision.",
    img: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=500&h=320&fit=crop&q=80",
    date: "Mar 30, 2024",
    readTime: "3 min read",
    author: "By Amit Patel",
    category: "Travel Tips",
  },
  {
    id: 5,
    title: "Top 7 Tips for a Safe and Comfortable Road Trip",
    excerpt: "Safety is always the priority on a long drive. Here are our expert tips.",
    img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=500&h=320&fit=crop&q=80",
    date: "Mar 22, 2024",
    readTime: "4 min read",
    author: "By Rohit Das",
    category: "Travel Tips",
  },
  {
    id: 6,
    title: "Luxora Expands to 10 New Cities Across India",
    excerpt: "We're thrilled to announce our expansion to 10 new cities to serve you better.",
    img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=500&h=320&fit=crop&q=80",
    date: "Mar 10, 2024",
    readTime: "2 min read",
    author: "By Luxora Team",
    category: "Customer Stories",
  },
];

const POPULAR = [
  { id: 1, title: "Pre-Trip Car Inspection Checklist You Should Never Skip", date: "Apr 29, 2024", readTime: "3 min read" },
  { id: 2, title: "Customer Stories: Memorable Journeys with Luxora", date: "Apr 19, 2024", readTime: "5 min read" },
  { id: 3, title: "Unexplored Places in Himachal for Your Next Road Trip", date: "Apr 10, 2024", readTime: "4 min read" },
];

export default function BlogPage() {
  const featured = POSTS[0];
  const rest = POSTS.slice(1);

  return (
    <div className="bg-background min-h-screen pb-20">
      {/* Hero */}
      <div className="relative h-64 md:h-80 overflow-hidden bg-secondary flex items-center">
        <img
          src="https://images.unsplash.com/photo-1617531653332-bd46c16f7d9f?w=1400&h=600&fit=crop&q=80"
          alt="Our Blog"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        <div className="relative z-10 container mx-auto px-6 md:px-12">
          <span className="text-primary text-xs font-bold uppercase tracking-widest mb-3 block">Luxora Journal</span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">Our Blog</h1>
          <p className="text-white/70 max-w-md">Travel tips, car guides and inspiring stories for your journey.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {/* Featured Post */}
            <Link href={`/blog/${featured.id}`} className="group block mb-12">
              <div className="relative rounded-3xl overflow-hidden h-72 md:h-96 shadow-lg">
                <img
                  src={featured.img}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <span className="bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full mb-3 inline-block">{featured.category}</span>
                  <h2 className="font-serif text-2xl md:text-3xl font-bold text-white mb-3 group-hover:text-primary transition-colors leading-snug">{featured.title}</h2>
                  <div className="flex items-center gap-4 text-white/60 text-xs">
                    <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> {featured.author}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {featured.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {featured.readTime}</span>
                  </div>
                </div>
              </div>
            </Link>

            {/* Post Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((post) => (
                <Link key={post.id} href={`/blog/${post.id}`} className="group block bg-white rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-48 overflow-hidden">
                    <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                  </div>
                  <div className="p-5">
                    <span className="text-primary text-[10px] font-bold uppercase tracking-wider">{post.category}</span>
                    <h3 className="font-serif font-bold text-base text-foreground mt-2 mb-2 group-hover:text-primary transition-colors leading-snug line-clamp-2">{post.title}</h3>
                    <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2 mb-4">{post.excerpt}</p>
                    <div className="flex items-center gap-3 text-muted-foreground text-[11px] pt-3 border-t border-border">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center gap-2 mt-12">
              {[1,2,3,"...",12].map((p, i) => (
                <button key={i} className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${p === 1 ? "bg-primary text-primary-foreground" : "bg-white border border-border text-muted-foreground hover:border-primary hover:text-primary"}`}>
                  {p}
                </button>
              ))}
              <button className="w-10 h-10 rounded-lg text-sm font-medium bg-white border border-border text-muted-foreground hover:border-primary hover:text-primary">
                <ArrowRight className="w-4 h-4 mx-auto" />
              </button>
            </div>
          </main>

          {/* Sidebar */}
          <aside className="w-full lg:w-80 shrink-0 space-y-8">
            {/* Search */}
            <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">
              <h3 className="font-serif font-bold text-lg text-foreground mb-4">Search</h3>
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input className="pl-10" placeholder="Search by title..." />
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">
              <h3 className="font-serif font-bold text-lg text-foreground mb-4">All Categories</h3>
              <div className="space-y-2">
                {CATEGORIES.map((cat, i) => (
                  <button key={i} className="w-full flex items-center justify-between py-2.5 px-3 rounded-xl text-sm hover:bg-primary/5 hover:text-primary transition-colors group text-left">
                    <span className="font-medium text-foreground group-hover:text-primary">{cat.name}</span>
                    <span className="text-muted-foreground text-xs bg-muted px-2 py-0.5 rounded-full">{cat.count}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Popular Posts */}
            <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">
              <h3 className="font-serif font-bold text-lg text-foreground mb-4">Popular Posts</h3>
              <div className="space-y-4">
                {POPULAR.map((post, i) => (
                  <Link key={i} href={`/blog/${post.id}`} className="flex items-start gap-3 group">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-primary text-xs font-bold">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors leading-snug line-clamp-2">{post.title}</p>
                      <div className="flex items-center gap-2 mt-1 text-[11px] text-muted-foreground">
                        <span>{post.date}</span>
                        <span>·</span>
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Subscribe */}
            <div className="bg-secondary rounded-2xl p-6 text-white">
              <h3 className="font-serif font-bold text-lg mb-2">Subscribe to our newsletter</h3>
              <p className="text-white/60 text-xs mb-4 leading-relaxed">Get our latest articles and travel tips delivered to your inbox.</p>
              <input type="email" placeholder="Enter your email address" className="w-full bg-white/10 text-white placeholder:text-white/40 px-4 py-3 rounded-xl outline-none text-sm border border-white/10 mb-3" />
              <Button className="w-full bg-primary text-primary-foreground hover:bg-accent">Subscribe</Button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
