import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Search, Calendar, Clock, User, ChevronRight, TrendingUp, BookOpen, Compass, Star } from "lucide-react";

const FILTER_TABS = ["All", "Travel Tips", "Car Reviews", "Road Trips", "Customer Stories"];

const POSTS = [
  {
    id: 1,
    title: "10 Scenic Road Trips Across India You Must Experience",
    excerpt: "India is a land of diverse landscapes and breathtaking scenery. Whether you love mountains, beaches, or forests, there's a road trip for you.",
    img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1200&h=750&fit=crop&q=90",
    date: "May 11, 2024",
    readTime: "5 min read",
    author: "Priya Sharma",
    authorImg: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&q=80",
    category: "Road Trips",
    featured: true,
    views: "12.4k",
  },
  {
    id: 2,
    title: "How to Choose the Right Car for Your Journey",
    excerpt: "Picking the perfect rental car depends on more than just price. Here's your complete guide to making the smartest choice.",
    img: "https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=700&h=460&fit=crop&q=90",
    date: "Apr 20, 2024",
    readTime: "3 min read",
    author: "Rahul Jain",
    authorImg: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&q=80",
    category: "Car Reviews",
    views: "8.1k",
  },
  {
    id: 3,
    title: "Weekend Getaways from Bangalore",
    excerpt: "Escape the city chaos with these beautiful weekend drives. We tested every route so you don't have to.",
    img: "https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?w=700&h=460&fit=crop&q=90",
    date: "Apr 12, 2024",
    readTime: "4 min read",
    author: "Meera Nair",
    authorImg: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&q=80",
    category: "Travel Tips",
    views: "6.3k",
  },
  {
    id: 4,
    title: "Self Drive Car Rental vs Taxi: Which is Better?",
    excerpt: "We compare both options across cost, convenience, and comfort to help you make the smartest travel decision.",
    img: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=700&h=460&fit=crop&q=90",
    date: "Mar 30, 2024",
    readTime: "3 min read",
    author: "Amit Patel",
    authorImg: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&q=80",
    category: "Travel Tips",
    views: "9.7k",
  },
  {
    id: 5,
    title: "Top 7 Tips for a Safe and Comfortable Road Trip",
    excerpt: "Safety is always the priority. Here are the expert tips our team follows for every long-distance drive.",
    img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=700&h=460&fit=crop&q=90",
    date: "Mar 22, 2024",
    readTime: "4 min read",
    author: "Rohit Das",
    authorImg: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&q=80",
    category: "Travel Tips",
    views: "5.2k",
  },
  {
    id: 6,
    title: "Luxora Expands to 10 New Cities Across India",
    excerpt: "We're thrilled to announce our expansion — new cities, new fleet, same premium Luxora experience.",
    img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=700&h=460&fit=crop&q=90",
    date: "Mar 10, 2024",
    readTime: "2 min read",
    author: "Luxora Team",
    authorImg: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=80&h=80&fit=crop&q=80",
    category: "Customer Stories",
    views: "4.8k",
  },
];

const POPULAR = [
  { id: 1, title: "Pre-Trip Car Inspection Checklist You Should Never Skip", date: "Apr 29, 2024", readTime: "3 min", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=80&h=80&fit=crop&q=80" },
  { id: 2, title: "Customer Stories: Memorable Journeys with Luxora", date: "Apr 19, 2024", readTime: "5 min", img: "https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=80&h=80&fit=crop&q=80" },
  { id: 3, title: "Unexplored Places in Himachal for Your Next Road Trip", date: "Apr 10, 2024", readTime: "4 min", img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=80&h=80&fit=crop&q=80" },
];

const CATEGORY_ICONS: Record<string, any> = {
  "Travel Tips": Compass,
  "Car Reviews": Star,
  "Road Trips": TrendingUp,
  "Customer Stories": BookOpen,
};

const CAT_COLORS: Record<string, string> = {
  "Travel Tips": "bg-blue-100 text-blue-700",
  "Car Reviews": "bg-amber-100 text-amber-700",
  "Road Trips": "bg-emerald-100 text-emerald-700",
  "Customer Stories": "bg-violet-100 text-violet-700",
};

const CAT_DOT: Record<string, string> = {
  "Travel Tips": "bg-blue-500",
  "Car Reviews": "bg-amber-500",
  "Road Trips": "bg-emerald-500",
  "Customer Stories": "bg-violet-500",
};

export default function BlogPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const featured = POSTS[0];

  const filtered = POSTS.slice(1).filter(p => {
    if (activeFilter !== "All" && p.category !== activeFilter) return false;
    if (searchQuery && !p.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="bg-[#fafafa] min-h-screen pb-24">

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-[#0f0f10] min-h-[340px] flex flex-col justify-end">
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1600&h=700&fit=crop&q=80"
          alt="Blog"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black via-black/80 to-primary/15" />
        <div className="relative z-10 container mx-auto px-6 pb-12 pt-24">
          <div className="flex items-center gap-2 text-xs text-white/30 font-medium mb-5">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-primary">Blog</span>
          </div>
          <span className="inline-block bg-primary/20 border border-primary/30 text-primary text-[11px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded-full mb-5">Luxora Journal</span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white leading-[1.05] mb-4">
            Stories, Tips &amp;<br /><span className="text-primary italic">Inspiration</span>
          </h1>
          <p className="text-white/60 text-base max-w-xl">From road trip guides to car reviews — everything you need for the perfect drive.</p>
        </div>
      </div>

      {/* ── FILTER STRIP ─────────────────────────────────────────────── */}
      <div className="sticky top-[64px] z-30 bg-white border-b border-border shadow-sm">
        <div className="container mx-auto px-4 flex items-center gap-3 py-3 overflow-x-auto scrollbar-none">
          {FILTER_TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeFilter === tab
                  ? "bg-primary text-white shadow-md"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {tab}
            </button>
          ))}
          <div className="ml-auto relative shrink-0 hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              type="text"
              placeholder="Search articles..."
              className="pl-8 pr-4 py-2 text-xs border border-border rounded-xl outline-none focus:border-primary transition-colors w-44"
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-10">
        <div className="flex flex-col lg:flex-row gap-10">

          {/* ── MAIN ─────────────────────────────────────────────────── */}
          <main className="flex-1 min-w-0">

            {/* Featured Post */}
            {(activeFilter === "All" && !searchQuery) && (
              <Link href={`/blog/${featured.id}`} className="group block mb-12">
                <div className="relative rounded-3xl overflow-hidden h-72 md:h-[480px] shadow-2xl">
                  <img
                    src={featured.img}
                    alt={featured.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent" />

                  {/* Featured badge */}
                  <div className="absolute top-6 left-6 flex gap-2">
                    <span className="bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full">Featured</span>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full ${CAT_COLORS[featured.category]}`}>{featured.category}</span>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 group-hover:text-primary transition-colors leading-snug">{featured.title}</h2>
                    <p className="text-white/70 text-sm mb-5 max-w-xl line-clamp-2">{featured.excerpt}</p>
                    <div className="flex items-center gap-5">
                      <div className="flex items-center gap-2.5">
                        <img src={featured.authorImg} alt={featured.author} className="w-8 h-8 rounded-full object-cover border-2 border-white/30" referrerPolicy="no-referrer" />
                        <div>
                          <p className="text-white text-xs font-semibold">{featured.author}</p>
                          <p className="text-white/50 text-[10px]">{featured.date}</p>
                        </div>
                      </div>
                      <span className="text-white/30">·</span>
                      <span className="flex items-center gap-1 text-white/50 text-xs"><Clock className="w-3 h-3" />{featured.readTime}</span>
                      <span className="flex items-center gap-1 text-white/50 text-xs"><TrendingUp className="w-3 h-3" />{featured.views} views</span>
                      <span className="ml-auto hidden sm:flex items-center gap-1.5 text-primary font-semibold text-sm">
                        Read Article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            )}

            {/* Section header */}
            <div className="flex items-center justify-between mb-7">
              <h2 className="font-serif text-xl font-bold text-foreground">
                {activeFilter === "All" ? "Latest Articles" : activeFilter}
                <span className="ml-2 text-sm font-sans font-normal text-muted-foreground">({filtered.length})</span>
              </h2>
            </div>

            {/* Post Grid */}
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {filtered.map((post) => {
                  const CatIcon = CATEGORY_ICONS[post.category] || BookOpen;
                  return (
                    <Link
                      key={post.id}
                      href={`/blog/${post.id}`}
                      className="group block bg-white rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                    >
                      <div className="relative h-52 overflow-hidden">
                        <img
                          src={post.img}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <span className={`absolute top-4 left-4 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full ${CAT_COLORS[post.category]}`}>
                          <CatIcon className="w-3 h-3" /> {post.category}
                        </span>
                        <span className="absolute top-4 right-4 bg-black/40 backdrop-blur-sm text-white text-[10px] px-2 py-1 rounded-full flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" /> {post.views}
                        </span>
                      </div>
                      <div className="p-5">
                        <h3 className="font-serif font-bold text-base text-foreground group-hover:text-primary transition-colors leading-snug line-clamp-2 mb-2">{post.title}</h3>
                        <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2 mb-4">{post.excerpt}</p>
                        <div className="flex items-center gap-3 pt-3 border-t border-border">
                          <img src={post.authorImg} alt={post.author} className="w-7 h-7 rounded-full object-cover" referrerPolicy="no-referrer" />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-semibold text-foreground truncate">{post.author}</p>
                            <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                              <span className="flex items-center gap-0.5"><Calendar className="w-2.5 h-2.5" />{post.date}</span>
                              <span>·</span>
                              <span className="flex items-center gap-0.5"><Clock className="w-2.5 h-2.5" />{post.readTime}</span>
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0" />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-2xl border border-border">
                <p className="text-muted-foreground">No articles found.</p>
              </div>
            )}

            {/* Pagination */}
            {filtered.length > 0 && (
              <div className="flex justify-center gap-2 mt-12">
                {[1, 2, 3, "…", 12].map((p, i) => (
                  <button key={i} className={`w-10 h-10 rounded-xl text-sm font-medium transition-all ${p === 1 ? "bg-primary text-white shadow-lg shadow-primary/30" : "bg-white border border-border text-muted-foreground hover:border-primary hover:text-primary"}`}>
                    {p}
                  </button>
                ))}
                <button className="w-10 h-10 rounded-xl text-sm font-medium bg-white border border-border text-muted-foreground hover:border-primary hover:text-primary flex items-center justify-center">
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </main>

          {/* ── SIDEBAR ──────────────────────────────────────────────── */}
          <aside className="w-full lg:w-72 shrink-0 space-y-6">

            {/* Search (mobile) */}
            <div className="sm:hidden bg-white rounded-2xl border border-border p-5 shadow-sm">
              <h3 className="font-serif font-bold text-base text-foreground mb-3">Search</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  type="text"
                  placeholder="Search articles..."
                  className="w-full pl-10 pr-4 py-2.5 text-sm border border-border rounded-xl outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white rounded-2xl border border-border p-5 shadow-sm">
              <h3 className="font-serif font-bold text-base text-foreground mb-4">Categories</h3>
              <div className="space-y-1">
                {FILTER_TABS.filter(t => t !== "All").map((cat) => {
                  const Icon = CATEGORY_ICONS[cat] || BookOpen;
                  const count = POSTS.filter(p => p.category === cat).length;
                  return (
                    <button
                      key={cat}
                      onClick={() => setActiveFilter(cat)}
                      className={`w-full flex items-center gap-3 py-2.5 px-3 rounded-xl text-sm transition-all group text-left ${activeFilter === cat ? "bg-primary/5 text-primary" : "hover:bg-muted text-foreground hover:text-primary"}`}
                    >
                      <div className={`w-2 h-2 rounded-full shrink-0 ${CAT_DOT[cat]}`} />
                      <span className="flex-1 font-medium text-sm">{cat}</span>
                      <span className="text-muted-foreground text-xs bg-muted px-2 py-0.5 rounded-full">{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Popular Posts */}
            <div className="bg-white rounded-2xl border border-border p-5 shadow-sm">
              <h3 className="font-serif font-bold text-base text-foreground mb-4">Popular Posts</h3>
              <div className="space-y-4">
                {POPULAR.map((post, i) => (
                  <Link key={i} href={`/blog/${post.id}`} className="flex items-start gap-3 group">
                    <div className="relative w-14 h-12 rounded-xl overflow-hidden shrink-0 bg-muted">
                      <img src={post.img} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors leading-snug line-clamp-2 mb-1">{post.title}</p>
                      <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                        <span className="flex items-center gap-0.5"><Calendar className="w-2.5 h-2.5" /> {post.date}</span>
                        <span>·</span>
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div className="bg-white rounded-2xl border border-border p-5 shadow-sm">
              <h3 className="font-serif font-bold text-base text-foreground mb-4">Popular Tags</h3>
              <div className="flex flex-wrap gap-2">
                {["Road Trip", "SUV", "Luxury Cars", "Weekend", "Monsoon Drive", "Family", "Budget", "Bangalore", "Mumbai", "Safety"].map(tag => (
                  <button key={tag} className="text-xs font-medium bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary px-3 py-1.5 rounded-full transition-colors">
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="relative overflow-hidden bg-[#0f0f10] rounded-2xl p-6 text-white">
              <div className="absolute inset-0 opacity-10">
                <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=300&fit=crop&q=80" className="w-full h-full object-cover" referrerPolicy="no-referrer" alt="" />
              </div>
              <div className="relative z-10">
                <span className="text-primary text-[10px] font-bold uppercase tracking-widest block mb-3">Newsletter</span>
                <h3 className="font-serif font-bold text-lg text-white mb-2">Stay in the Loop</h3>
                <p className="text-white/50 text-xs mb-4 leading-relaxed">Get curated articles, travel tips, and exclusive offers delivered weekly.</p>
                <input type="email" placeholder="Your email address" className="w-full bg-white/10 border border-white/20 text-white placeholder:text-white/30 px-4 py-3 rounded-xl outline-none text-sm mb-3 focus:border-primary transition-colors" />
                <button className="w-full bg-primary hover:bg-accent text-white font-bold py-3 rounded-xl text-sm transition-colors">
                  Subscribe Free
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
