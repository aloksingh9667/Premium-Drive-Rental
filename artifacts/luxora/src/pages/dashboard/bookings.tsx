import { useState } from "react";
import { Link } from "wouter";
import { Calendar, Car, MapPin, ChevronRight, Search, Filter, Download, Eye, RotateCcw, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Status = "all" | "upcoming" | "active" | "completed" | "cancelled";

const BOOKINGS = [
  { id: "BK-2401", car: "Porsche 911 Carrera S", img: "https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=200&h=130&fit=crop&q=80", from: "12 Aug 2024", to: "15 Aug 2024", days: 3, location: "Mumbai – Bandra", total: 64497, status: "completed", rating: 5 },
  { id: "BK-2387", car: "BMW X5", img: "https://images.unsplash.com/photo-1555353540-64fd1b6228fa?w=200&h=130&fit=crop&q=80", from: "28 Aug 2024", to: "1 Sep 2024", days: 4, location: "Delhi – CP", total: 28996, status: "upcoming", rating: null },
  { id: "BK-2365", car: "Tesla Model 3", img: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=200&h=130&fit=crop&q=80", from: "5 Jul 2024", to: "7 Jul 2024", days: 2, location: "Bangalore – Indiranagar", total: 12998, status: "completed", rating: 4 },
  { id: "BK-2341", car: "Range Rover Evoque", img: "https://images.unsplash.com/photo-1562141989-c5c79ac8f576?w=200&h=130&fit=crop&q=80", from: "20 Jun 2024", to: "22 Jun 2024", days: 2, location: "Goa – Panaji", total: 17998, status: "cancelled", rating: null },
  { id: "BK-2320", car: "Audi A6", img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=200&h=130&fit=crop&q=80", from: "2 Sep 2024", to: "3 Sep 2024", days: 1, location: "Hyderabad – HITEC", total: 4999, status: "active", rating: null },
  { id: "BK-2299", car: "Mercedes C-Class", img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=200&h=130&fit=crop&q=80", from: "10 May 2024", to: "12 May 2024", days: 2, location: "Pune – Koregaon Park", total: 10998, status: "completed", rating: 5 },
];

const STATUS_COLORS: Record<string, string> = {
  upcoming: "bg-blue-100 text-blue-700",
  active: "bg-green-100 text-green-700",
  completed: "bg-muted text-muted-foreground",
  cancelled: "bg-red-100 text-red-600",
};

export default function BookingsPage() {
  const [filter, setFilter] = useState<Status>("all");
  const [search, setSearch] = useState("");

  const filtered = BOOKINGS.filter(b => {
    if (filter !== "all" && b.status !== filter) return false;
    if (search && !b.car.toLowerCase().includes(search.toLowerCase()) && !b.id.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const counts = {
    all: BOOKINGS.length,
    upcoming: BOOKINGS.filter(b => b.status === "upcoming").length,
    active: BOOKINGS.filter(b => b.status === "active").length,
    completed: BOOKINGS.filter(b => b.status === "completed").length,
    cancelled: BOOKINGS.filter(b => b.status === "cancelled").length,
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-foreground">My Bookings</h1>
          <p className="text-muted-foreground mt-1 text-sm">Track and manage all your car rental bookings</p>
        </div>
        <Button asChild className="bg-primary hover:bg-accent text-primary-foreground rounded-xl">
          <Link href="/cars">+ Book New Car</Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Bookings", value: 12, icon: Calendar, color: "text-primary" },
          { label: "Active Now", value: 1, icon: Car, color: "text-green-600" },
          { label: "Upcoming", value: 2, icon: Calendar, color: "text-blue-600" },
          { label: "Total Spent", value: "₹1.2L", icon: Calendar, color: "text-purple-600" },
        ].map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="bg-white rounded-2xl border border-border p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-muted-foreground font-medium">{s.label}</p>
                <Icon className={`w-4 h-4 ${s.color}`} />
              </div>
              <p className={`font-mono text-2xl font-black ${s.color}`}>{s.value}</p>
            </div>
          );
        })}
      </div>

      {/* Filter + Search */}
      <div className="bg-white rounded-2xl border border-border shadow-sm p-5">
        <div className="flex flex-col md:flex-row gap-4 mb-5">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <Input
              className="pl-10 h-11 rounded-xl"
              placeholder="Search by car name or booking ID..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border text-sm font-medium hover:border-primary transition-colors h-11">
            <Filter className="w-4 h-4" /> Filters
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border text-sm font-medium hover:border-primary transition-colors h-11">
            <Download className="w-4 h-4" /> Export
          </button>
        </div>

        {/* Status tabs */}
        <div className="flex gap-2 flex-wrap">
          {(["all", "upcoming", "active", "completed", "cancelled"] as Status[]).map(s => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all ${filter === s ? "bg-primary text-primary-foreground shadow-sm" : "bg-muted text-muted-foreground hover:bg-muted/70"}`}
            >
              {s} <span className="opacity-70 ml-1">({counts[s]})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Booking Cards */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-border p-16 text-center">
            <Car className="w-12 h-12 text-muted-foreground/40 mx-auto mb-4" />
            <p className="font-serif text-lg font-bold text-foreground mb-2">No bookings found</p>
            <p className="text-muted-foreground text-sm mb-6">Try adjusting your filters or search query</p>
            <Button asChild className="bg-primary hover:bg-accent text-primary-foreground rounded-xl">
              <Link href="/cars">Browse Cars</Link>
            </Button>
          </div>
        ) : filtered.map((b) => (
          <div key={b.id} className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden hover:border-primary/30 transition-all group">
            <div className="flex flex-col md:flex-row">
              <div className="h-44 md:w-52 md:h-auto overflow-hidden shrink-0">
                <img src={b.img} alt={b.car} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-1 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs font-bold text-muted-foreground">{b.id}</span>
                    <span className={`text-[11px] font-bold uppercase px-2.5 py-1 rounded-full ${STATUS_COLORS[b.status]}`}>{b.status}</span>
                  </div>
                  <h3 className="font-serif font-bold text-lg text-foreground">{b.car}</h3>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-primary" /> {b.from} – {b.to}</span>
                    <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-primary" /> {b.location}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{b.days} {b.days > 1 ? "days" : "day"} rental</p>
                  {b.rating && (
                    <div className="flex items-center gap-1">
                      {Array.from({ length: b.rating }).map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-primary text-primary" />)}
                      <span className="text-xs text-muted-foreground ml-1">Your rating</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-col items-start md:items-end gap-3">
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Total Paid</p>
                    <p className="font-mono font-black text-xl text-primary">₹{b.total.toLocaleString()}</p>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    <Link href={`/bookings/${b.id}`} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-muted hover:bg-primary hover:text-white text-sm font-medium transition-colors">
                      <Eye className="w-3.5 h-3.5" /> Details
                    </Link>
                    {b.status === "upcoming" && (
                      <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-border hover:border-destructive hover:text-destructive text-sm font-medium transition-colors">
                        Cancel
                      </button>
                    )}
                    {b.status === "completed" && !b.rating && (
                      <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground hover:bg-accent text-sm font-medium transition-colors">
                        <Star className="w-3.5 h-3.5" /> Rate
                      </button>
                    )}
                    {b.status === "completed" && (
                      <Link href={`/cars/1`} className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-border hover:border-primary hover:text-primary text-sm font-medium transition-colors">
                        <RotateCcw className="w-3.5 h-3.5" /> Rebook
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
