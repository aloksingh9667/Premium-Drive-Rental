import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Search, Calendar, Clock, User, ChevronRight, TrendingUp, BookOpen, Compass, Star, Rss, Eye } from "lucide-react";

const FILTER_TABS = ["All", "Travel Tips", "Car Reviews", "Road Trips", "Customer Stories"];

const POSTS = [
  {
    id: 1,
    title: "10 Scenic Road Trips Across India You Must Experience",
    excerpt: "India is a land of diverse landscapes and breathtaking scenery. Whether you love mountains, beaches, or forests, there's a road trip for you.",
    img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1400&h=800&fit=crop&q=90",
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
    img: "https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=800&h=520&fit=crop&q=90",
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
    img: "https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?w=800&h=520&fit=crop&q=90",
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
    img: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&h=520&fit=crop&q=90",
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
    img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&h=520&fit=crop&q=90",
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
    img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=520&fit=crop&q=90",
    date: "Mar 10, 2024",
    readTime: "2 min read",
    author: "Luxora Team",
    authorImg: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=80&h=80&fit=crop&q=80",
    category: "Customer Stories",
    views: "4.8k",
  },
];

const POPULAR = [
  { id: 1, title: "Pre-Trip Car Inspection Checklist You Should Never Skip", date: "Apr 29, 2024", readTime: "3 min", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=120&h=90&fit=crop&q=80" },
  { id: 2, title: "Customer Stories: Memorable Journeys with Luxora", date: "Apr 19, 2024", readTime: "5 min", img: "https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=120&h=90&fit=crop&q=80" },
  { id: 3, title: "Unexplored Places in Himachal for Your Next Road Trip", date: "Apr 10, 2024", readTime: "4 min", img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=120&h=90&fit=crop&q=80" },
];

const CATEGORY_META: Record<string, { icon: any; color: string; bg: string; dot: string }> = {
  "Travel Tips":       { icon: Compass,    color: "text-blue-700",   bg: "bg-blue-100",   dot: "bg-blue-500" },
  "Car Reviews":       { icon: Star,       color: "text-amber-700",  bg: "bg-amber-100",  dot: "bg-amber-500" },
  "Road Trips":        { icon: TrendingUp, color: "text-emerald-700",bg: "bg-emerald-100",dot: "bg-emerald-500" },
  "Customer Stories":  { icon: BookOpen,   color: "text-violet-700", bg: "bg-violet-100", dot: "bg-violet-500" },
};

export default function BlogPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const featured = POSTS[0];

  const filtered = POSTS.slice(1).filter(p => {
    if (activeFilter !== "All" && p.category !== activeFilter) return false;
    if (searchQuery && !p.title.toLowerCase().includes(searchQuery.toLowerCase()) && !p.excerpt.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="bg-[#f8f8f8] min-h-screen pb-24">

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-[#080810] min-h-[400px] flex flex-col justify-end">
        <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1800&h=800&fit=crop&q=90"
          alt="Blog" className="absolute inset-0 w-full h-full object-cover opacity-25 scale-105" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-br from-black/95 via-black/75 to-primary/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080810] via-transparent to-transparent" />
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

        <div className="relative z-10 container mx-auto px-6 pb-14 pt-28">
          <div className="flex items-center gap-2 text-xs text-white/30 font-medium mb-6">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-primary">Blog</span>
          </div>

          <div className="flex items-center gap-3 mb-5">
            <span className="inline-flex items-center gap-1.5 bg-primary/20 border border-primary/40 text-primary text-[11px] font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full">
              <Rss className="w-3 h-3" /> Luxora Journal
            </span>
          </div>

          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white leading-[1.02] mb-5">
            Stories, Tips &amp;<br /><span className="text-primary italic">Inspiration</span>
          </h1>
          <p className="text-white/55 text-base md:text-lg max-w-xl leading-relaxed">
            From road trip guides to car reviews — everything you need for the perfect drive.
          </p>

          {/* Category pills */}
          <div className="flex flex-wrap gap-2 mt-8">
            {FILTER_TABS.slice(1).map(tab => {
              const meta = CATEGORY_META[tab];
              const Icon = meta.icon;
              return (
                <button key={tab} onClick={() => setActiveFilter(tab)}
                  className="flex items-center gap-1.5 bg-white/10 hover:bg-primary/80 border border-white/15 hover:border-primary text-white/70 hover:text-white text-xs font-medium px-3.5 py-1.5 rounded-full transition-all">
                  <Icon className="w-3 h-3" /> {tab}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── FILTER STRIP ─────────────────────────────────────────────── */}
      <div className="sticky top-[64px] z-30 bg-white border-b border-border shadow-sm">
        <div className="container mx-auto px-4 flex items-center gap-3 py-3.5 overflow-x-auto scrollbar-none">
          {FILTER_TABS.map(tab => (
            <button key={tab} onClick={() => setActiveFilter(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeFilter === tab
                  ? "bg-primary text-white shadow-md shadow-primary/25"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {tab}
              {tab !== "All" && (
                <span className="ml-1.5 opacity-60">
                  ({POSTS.filter(p => p.category === tab).length})
                </span>
              )}
            </button>
          ))}
          <div className="ml-auto relative shrink-0 hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
              type="text" placeholder="Search articles..."
              className="pl-8 pr-4 py-2 text-xs border border-border rounded-xl outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all w-44 bg-muted/30" />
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
                <div className="relative rounded-3xl overflow-hidden h-80 md:h-[520px] shadow-2xl">
                  <img src={featured.img} alt={featured.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/97 via-black/25 to-transparent" />

                  {/* Featured badge */}
                  <div className="absolute top-6 left-6 flex gap-2">
                    <span className="bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg shadow-primary/40">
                      ⭐ Featured
                    </span>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full ${CATEGORY_META[featured.category]?.bg} ${CATEGORY_META[featured.category]?.color}`}>
                      {featured.category}
                    </span>
                  </div>

                  {/* Views */}
                  <div className="absolute top-6 right-6">
                    <span className="flex items-center gap-1 bg-black/40 backdrop-blur-sm border border-white/15 text-white/70 text-xs px-3 py-1.5 rounded-full">
                      <Eye className="w-3 h-3" /> {featured.views} views
                    </span>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
                    <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 group-hover:text-primary transition-colors leading-snug max-w-3xl">
                      {featured.title}
                    </h2>
                    <p className="text-white/65 text-sm mb-6 max-w-2xl line-clamp-2 leading-relaxed">{featured.excerpt}</p>
                    <div className="flex items-center gap-5 flex-wrap">
                      <div className="flex items-center gap-2.5">
                        <img src={featured.authorImg} alt={featured.author} className="w-9 h-9 rounded-full object-cover border-2 border-white/30" referrerPolicy="no-referrer" />
                        <div>
                          <p className="text-white text-xs font-bold">{featured.author}</p>
                          <p className="text-white/45 text-[10px]">{featured.date}</p>
                        </div>
                      </div>
                      <span className="text-white/25">·</span>
                      <span className="flex items-center gap-1 text-white/50 text-xs">
                        <Clock className="w-3 h-3" /> {featured.readTime}
                      </span>
                      <span className="ml-auto hidden sm:flex items-center gap-1.5 bg-primary text-white font-bold text-xs px-4 py-2 rounded-xl group-hover:bg-accent transition-colors shadow-md">
                        Read Article <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            )}

            {/* Section header */}
            <div className="flex items-center justify-between mb-7">
              <div>
                <h2 className="font-serif text-xl font-bold text-foreground">
                  {activeFilter === "All" ? "Latest Articles" : activeFilter}
                </h2>
                <p className="text-muted-foreground text-xs mt-0.5">{filtered.length} article{filtered.length !== 1 ? "s" : ""} found</p>
              </div>
              {searchQuery && (
                <button onClick={() => setSearchQuery("")}
                  className="text-xs text-primary font-medium hover:underline">
                  Clear search
                </button>
              )}
            </div>

            {/* Post Grid */}
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {filtered.map((post) => {
                  const meta = CATEGORY_META[post.category] || { icon: BookOpen, color: "text-primary", bg: "bg-primary/10", dot: "bg-primary" };
                  const Icon = meta.icon;
                  return (
                    <Link key={post.id} href={`/blog/${post.id}`}
                      className="group block bg-white rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 hover:border-transparent hover:ring-2 hover:ring-primary/15"
                    >
                      <div className="relative h-52 overflow-hidden">
                        <img src={post.img} alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          referrerPolicy="no-referrer" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <span className={`absolute top-4 left-4 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full ${meta.bg} ${meta.color}`}>
                          <Icon className="w-3 h-3" /> {post.category}
                        </span>
                        <div className="absolute top-4 right-4 flex items-center gap-1 bg-black/40 backdrop-blur-sm text-white text-[10px] px-2.5 py-1 rounded-full">
                          <Eye className="w-3 h-3" /> {post.views}
                        </div>
                      </div>
                      <div className="p-5">
                        <h3 className="font-serif font-bold text-base text-foreground group-hover:text-primary transition-colors leading-snug line-clamp-2 mb-2">{post.title}</h3>
                        <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2 mb-4">{post.excerpt}</p>
                        <div className="flex items-center gap-3 pt-3 border-t border-border">
                          <img src={post.authorImg} alt={post.author} className="w-7 h-7 rounded-full object-cover border border-border" referrerPolicy="no-referrer" />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold text-foreground truncate">{post.author}</p>
                            <div className="flex items-center gap-2 text-[10px] text-muted-foreground mt-0.5">
                              <span className="flex items-center gap-0.5"><Calendar className="w-2.5 h-2.5" />{post.date}</span>
                              <span>·</span>
                              <span className="flex items-center gap-0.5"><Clock className="w-2.5 h-2.5" />{post.readTime}</span>
                            </div>
                          </div>
                          <div className="w-8 h-8 bg-primary/10 group-hover:bg-primary rounded-xl flex items-center justify-center shrink-0 transition-colors">
                            <ArrowRight className="w-3.5 h-3.5 text-primary group-hover:text-white transition-colors" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-2xl border border-border">
                <Search className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
                <p className="font-serif text-lg font-bold text-foreground mb-1">No articles found</p>
                <p className="text-muted-foreground text-sm">Try a different category or search term</p>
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
          <aside className="w-full lg:w-72 shrink-0 space-y-5">

            {/* Search (mobile) */}
            <div className="sm:hidden bg-white rounded-2xl border border-border p-5 shadow-sm">
              <h3 className="font-serif font-bold text-base text-foreground mb-3">Search</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                  type="text" placeholder="Search articles..."
                  className="w-full pl-10 pr-4 py-2.5 text-sm border border-border rounded-xl outline-none focus:border-primary transition-colors bg-muted/20" />
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white rounded-2xl border border-border p-5 shadow-sm">
              <h3 className="font-serif font-bold text-base text-foreground mb-4">Categories</h3>
              <div className="space-y-1">
                {FILTER_TABS.filter(t => t !== "All").map((cat) => {
                  const meta = CATEGORY_META[cat];
                  const Icon = meta.icon;
                  const count = POSTS.filter(p => p.category === cat).length;
                  return (
                    <button key={cat} onClick={() => setActiveFilter(cat)}
                      className={`w-full flex items-center gap-3 py-2.5 px-3 rounded-xl text-sm transition-all group text-left ${activeFilter === cat ? "bg-primary/5 text-primary" : "hover:bg-muted text-foreground hover:text-primary"}`}
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${activeFilter === cat ? "bg-primary/15" : "bg-muted"}`}>
                        <Icon className={`w-4 h-4 ${activeFilter === cat ? "text-primary" : "text-muted-foreground"}`} />
                      </div>
                      <span className="flex-1 font-medium text-sm">{cat}</span>
                      <span className="text-muted-foreground text-xs bg-muted px-2 py-0.5 rounded-full font-bold">{count}</span>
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
                    <div className="relative w-16 h-12 rounded-xl overflow-hidden shrink-0 bg-muted ring-1 ring-border">
                      <img src={post.img} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors leading-snug line-clamp-2 mb-1">{post.title}</p>
                      <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                        <span className="flex items-center gap-0.5"><Calendar className="w-2.5 h-2.5" /> {post.date}</span>
                        <span>·</span>
                        <span className="flex items-center gap-0.5"><Clock className="w-2.5 h-2.5" /> {post.readTime}</span>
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
                  <button key={tag} className="text-xs font-medium bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary px-3 py-1.5 rounded-full transition-colors border border-transparent hover:border-primary/20">
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="relative overflow-hidden bg-[#080810] rounded-2xl p-6">
              <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=300&fit=crop&q=80" className="absolute inset-0 w-full h-full object-cover opacity-10" referrerPolicy="no-referrer" alt="" />
              <div className="absolute inset-0 bg-gradient-to-br from-black to-primary/20" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <Rss className="w-3.5 h-3.5 text-primary" />
                  <span className="text-primary text-[10px] font-bold uppercase tracking-widest">Newsletter</span>
                </div>
                <h3 className="font-serif font-bold text-lg text-white mb-2">Stay in the Loop</h3>
                <p className="text-white/50 text-xs mb-5 leading-relaxed">Get curated articles, travel tips, and exclusive offers delivered weekly.</p>
                <input type="email" placeholder="Your email address"
                  className="w-full bg-white/10 border border-white/20 text-white placeholder:text-white/30 px-4 py-2.5 rounded-xl outline-none text-sm mb-3 focus:border-primary transition-colors" />
                <button className="w-full bg-primary hover:bg-accent text-white font-bold py-2.5 rounded-xl text-sm transition-all hover:shadow-lg hover:shadow-primary/30">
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
