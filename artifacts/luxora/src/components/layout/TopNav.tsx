import { Link, useLocation } from "wouter";
import { Search, Heart, RefreshCw, ShoppingCart, Bell, ChevronDown, Shield, Menu } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/cars", label: "Cars" },
  { href: "/categories", label: "Categories" },
  { href: "/brands", label: "Brands" },
  { href: "/locations", label: "Locations" },
  { href: "/offers", label: "Offers" },
  { href: "/about", label: "About Us" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function TopNav() {
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-border shadow-sm">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="bg-primary/10 p-2 rounded-xl text-primary flex items-center justify-center">
            <Shield className="w-8 h-8 fill-primary stroke-primary" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-xl tracking-wide text-foreground leading-none">LUXORA</span>
            <span className="text-[10px] font-sans font-semibold tracking-[0.2em] text-muted-foreground mt-1">PREMIUM SELF DRIVE</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                location === link.href ? "text-primary" : "text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-5">
          <div className="flex items-center gap-4 text-foreground/70">
            <button className="hover:text-primary transition-colors"><Search className="w-5 h-5" /></button>
            <button className="hover:text-primary transition-colors relative">
              <Heart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-destructive text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-mono">2</span>
            </button>
            <button className="hover:text-primary transition-colors"><RefreshCw className="w-5 h-5" /></button>
            <button className="hover:text-primary transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-mono">1</span>
            </button>
            <button className="hover:text-primary transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-destructive text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-mono">5</span>
            </button>
          </div>

          <div className="w-px h-8 bg-border"></div>

          <Link href="/profile" className="flex items-center gap-3 hover:bg-muted/50 p-1.5 pr-3 rounded-full transition-colors">
            <Avatar className="w-9 h-9 border border-border">
              <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=John&backgroundColor=c0aede" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <div className="flex items-center gap-1">
              <span className="text-sm font-medium">John Doe</span>
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            </div>
          </Link>

          <Button className="bg-primary text-primary-foreground hover:bg-accent rounded-full px-6 font-medium font-sans h-11">
            Book Now
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="lg:hidden flex items-center gap-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-white">
              <nav className="flex flex-col gap-4 mt-8">
                {NAV_LINKS.map((link) => (
                  <Link 
                    key={link.href} 
                    href={link.href}
                    className="text-lg font-medium text-foreground py-2 border-b border-border"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link href="/profile" className="text-lg font-medium text-primary py-2">My Profile</Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}