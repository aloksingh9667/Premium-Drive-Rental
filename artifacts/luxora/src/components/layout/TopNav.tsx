import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Heart, ShoppingCart, ChevronDown, Menu, X, User, MapPin, Phone, Mail, Download, Navigation, HelpCircle, Shield, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

const PRIMARY_NAV = [
  { href: "/", label: "Home" },
  { href: "/cars", label: "Cars" },
  { href: "/offers", label: "Offers" },
  { href: "/locations", label: "Locations" },
  { href: "/about", label: "About Us" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const MORE_NAV = [
  { href: "/categories", label: "Categories" },
  { href: "/brands", label: "Brands" },
  { href: "/gallery", label: "Gallery" },
];

const ALL_NAV = [...PRIMARY_NAV, ...MORE_NAV];

export function TopNav() {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const lgMoreRef = useRef<HTMLDivElement>(null);
  const mdMoreRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const { count: cartCount } = useCart();
  const { count: wishlistCount } = useWishlist();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
  }, [location]);

  useEffect(() => {
    function handle(e: MouseEvent) {
      const target = e.target as Node;
      const insideLg = lgMoreRef.current?.contains(target);
      const insideMd = mdMoreRef.current?.contains(target);
      if (!insideLg && !insideMd) setMoreOpen(false);
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 100);
    }
  }, [searchOpen]);

  const handleSearch = (q: string) => {
    if (q.trim()) {
      setSearchOpen(false);
      setSearchQuery("");
      window.location.href = `/cars?q=${encodeURIComponent(q.trim())}`;
    }
  };

  return (
    <>
      {/* Top Info Bar */}
      <div className="bg-secondary text-white hidden md:block">
        <div className="container mx-auto px-4 h-9 flex items-center justify-between text-xs">
          <div className="flex items-center gap-5 text-white/70">
            <span className="flex items-center gap-1.5"><MapPin className="w-3 h-3 text-primary" /> 123 Luxury Street, Mumbai, India</span>
            <span className="flex items-center gap-1.5"><Phone className="w-3 h-3 text-primary" /> +91 98765-43210</span>
            <span className="flex items-center gap-1.5"><Mail className="w-3 h-3 text-primary" /> support@luxoracars.com</span>
          </div>
          <div className="flex items-center gap-4 text-white/70">
            <a href="#" className="flex items-center gap-1 hover:text-primary transition-colors"><Download className="w-3 h-3" /> Download App</a>
            <span className="text-white/20">|</span>
            <a href="#" className="flex items-center gap-1 hover:text-primary transition-colors"><Navigation className="w-3 h-3" /> Track Booking</a>
            <span className="text-white/20">|</span>
            <a href="#" className="flex items-center gap-1 hover:text-primary transition-colors"><HelpCircle className="w-3 h-3" /> Help Center</a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="sticky top-0 z-50 w-full bg-white border-b border-border shadow-sm">
        <div className="container mx-auto px-4 h-14 md:h-16 flex items-center justify-between gap-4">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="bg-primary/10 p-1.5 rounded-lg text-primary flex items-center justify-center">
              <Shield className="w-5 h-5 md:w-6 md:h-6 fill-primary stroke-primary" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-serif font-bold text-base md:text-lg tracking-wide text-foreground">LUXORA</span>
              <span className="text-[8px] md:text-[9px] font-sans font-bold tracking-[0.18em] text-muted-foreground">DRIVE LUXURY</span>
            </div>
          </Link>

          {/* Desktop Nav (lg+) */}
          <nav className="hidden lg:flex items-center gap-1">
            {PRIMARY_NAV.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap",
                  location === link.href ? "text-primary" : "text-foreground hover:text-primary"
                )}
              >
                {link.label}
              </Link>
            ))}
            {/* More Dropdown */}
            <div className="relative" ref={lgMoreRef}>
              <button
                onClick={() => setMoreOpen(v => !v)}
                className="flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md text-foreground hover:text-primary transition-colors"
              >
                More <ChevronDown className={`w-3.5 h-3.5 transition-transform ${moreOpen ? "rotate-180" : ""}`} />
              </button>
              {moreOpen && (
                <div className="absolute top-full left-0 mt-1 w-44 bg-white rounded-xl border border-border shadow-lg py-1 z-50">
                  {MORE_NAV.map(link => (
                    <Link key={link.href} href={link.href} onClick={() => setMoreOpen(false)}
                      className={cn("block px-4 py-2.5 text-sm font-medium transition-colors hover:bg-muted hover:text-primary",
                        location === link.href ? "text-primary bg-primary/5" : "text-foreground")}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Tablet Nav (md–lg): Home, Cars, Offers, Locations + More */}
          <nav className="hidden md:flex lg:hidden items-center gap-0.5">
            {["Home", "Cars", "Offers", "Locations"].map(label => {
              const link = PRIMARY_NAV.find(n => n.label === label)!;
              return (
                <Link key={link.href} href={link.href}
                  className={cn("px-2.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap",
                    location === link.href ? "text-primary" : "text-foreground hover:text-primary")}
                >
                  {link.label}
                </Link>
              );
            })}
            {/* More for md */}
            <div className="relative" ref={mdMoreRef}>
              <button onClick={() => setMoreOpen(v => !v)}
                className="flex items-center gap-1 px-2.5 py-2 text-sm font-medium rounded-md text-foreground hover:text-primary transition-colors">
                More <ChevronDown className={`w-3.5 h-3.5 transition-transform ${moreOpen ? "rotate-180" : ""}`} />
              </button>
              {moreOpen && (
                <div className="absolute top-full left-0 mt-1 w-44 bg-white rounded-xl border border-border shadow-lg py-1 z-50">
                  {[...PRIMARY_NAV.slice(4), ...MORE_NAV].map(link => (
                    <Link key={link.href} href={link.href} onClick={() => setMoreOpen(false)}
                      className={cn("block px-4 py-2.5 text-sm font-medium transition-colors hover:bg-muted hover:text-primary",
                        location === link.href ? "text-primary bg-primary/5" : "text-foreground")}>
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Right Side — desktop/tablet */}
          <div className="hidden md:flex items-center gap-1">
            <button
              onClick={() => setSearchOpen(v => !v)}
              className={cn(
                "w-9 h-9 flex items-center justify-center rounded-lg transition-all",
                searchOpen
                  ? "bg-primary text-white shadow-md shadow-primary/30"
                  : "text-foreground hover:text-primary hover:bg-primary/10 border border-transparent hover:border-primary/20"
              )}
              title="Search"
            >
              {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-[18px] h-[18px]" />}
            </button>
            <div className="w-px h-5 bg-border mx-1" />
            <Link href="/wishlist" className="relative w-9 h-9 flex items-center justify-center text-foreground hover:text-primary transition-colors group" title="Wishlist">
              <Heart className={cn("w-5 h-5 transition-colors", wishlistCount > 0 ? "fill-red-500 text-red-500" : "group-hover:text-red-500")} />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-mono font-bold shadow-sm">
                  {wishlistCount > 9 ? "9+" : wishlistCount}
                </span>
              )}
            </Link>
            <Link href="/cart" className="relative w-9 h-9 flex items-center justify-center text-foreground hover:text-primary transition-colors">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-primary text-primary-foreground text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-mono font-bold">{cartCount}</span>
              )}
            </Link>
            <Link href="/dashboard" className="flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary transition-colors ml-1">
              <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                <User className="w-4 h-4" />
              </div>
              <span className="hidden lg:block">My Account</span>
            </Link>
          </div>

          {/* Mobile Right Side — search + hamburger */}
          <div className="md:hidden flex items-center gap-1">
            <button
              onClick={() => setSearchOpen(v => !v)}
              className={cn(
                "w-9 h-9 flex items-center justify-center rounded-lg transition-all",
                searchOpen ? "bg-primary text-white" : "text-foreground hover:text-primary"
              )}
            >
              {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-[18px] h-[18px]" />}
            </button>
            <Link href="/wishlist" className="relative w-9 h-9 flex items-center justify-center text-foreground hover:text-primary transition-colors">
              <Heart className={cn("w-5 h-5", wishlistCount > 0 ? "fill-red-500 text-red-500" : "")} />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-mono font-bold">
                  {wishlistCount > 9 ? "9+" : wishlistCount}
                </span>
              )}
            </Link>
            {/* Always show hamburger for public nav on mobile */}
            <button
              className="w-9 h-9 flex items-center justify-center text-foreground hover:bg-muted rounded-lg transition-colors"
              onClick={() => setMobileOpen(v => !v)}
              aria-label="Open menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Search Overlay */}
        <div className={`overflow-hidden transition-all duration-300 ease-in-out ${searchOpen ? "max-h-20 border-t border-border" : "max-h-0"}`}>
          <div className="container mx-auto px-4 py-3 flex items-center gap-3 bg-primary/5">
            <Search className="w-5 h-5 text-primary shrink-0" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search cars by name, brand, or type…"
              className="flex-1 text-sm outline-none bg-transparent placeholder:text-muted-foreground text-foreground"
              onKeyDown={e => {
                if (e.key === "Escape") { setSearchOpen(false); setSearchQuery(""); }
                if (e.key === "Enter") handleSearch(searchQuery);
              }}
            />
            <button
              onClick={() => handleSearch(searchQuery)}
              className="bg-primary text-primary-foreground text-xs font-bold px-4 py-2 rounded-lg hover:bg-accent transition-colors shrink-0"
            >
              Search
            </button>
          </div>
        </div>

        {/* Mobile Menu — full public nav */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border bg-white shadow-lg max-h-[calc(100dvh-56px)] overflow-y-auto">
            <nav className="container mx-auto px-4 py-3 flex flex-col gap-0.5">
              {ALL_NAV.map(link => (
                <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}
                  className={cn("px-3 py-3 text-sm font-medium rounded-lg transition-colors",
                    location === link.href ? "text-primary bg-primary/5 font-semibold" : "text-foreground hover:bg-muted hover:text-primary")}>
                  {link.label}
                </Link>
              ))}
              <div className="border-t border-border mt-2 pt-2 flex flex-col gap-0.5">
                <Link href="/dashboard" onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 px-3 py-3 text-sm font-medium text-foreground hover:bg-muted rounded-lg">
                  <User className="w-4 h-4 text-primary" /> My Dashboard
                </Link>
                <Link href="/wishlist" onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 px-3 py-3 text-sm font-medium text-foreground hover:bg-muted rounded-lg">
                  <Heart className={cn("w-4 h-4", wishlistCount > 0 ? "fill-red-500 text-red-500" : "text-primary")} />
                  Wishlist {wishlistCount > 0 && <span className="bg-red-500 text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-bold">{wishlistCount}</span>}
                </Link>
                <Link href="/cart" onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 px-3 py-3 text-sm font-medium text-foreground hover:bg-muted rounded-lg">
                  <ShoppingCart className="w-4 h-4 text-primary" /> Cart {cartCount > 0 && `(${cartCount})`}
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
