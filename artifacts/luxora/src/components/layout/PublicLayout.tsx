import React from "react";
import { TopNav } from "./TopNav";

export function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background">
      <TopNav />
      <main className="flex-1">
        {children}
      </main>
      
      {/* Simple Footer */}
      <footer className="bg-secondary text-secondary-foreground py-16 mt-auto">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <div className="flex flex-col mb-6">
              <span className="font-serif font-bold text-2xl tracking-wide text-white leading-none mb-1">LUXORA</span>
              <span className="text-[10px] font-sans font-semibold tracking-[0.2em] text-primary">PREMIUM SELF DRIVE</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Experience the thrill of driving the world's most luxurious cars. Premium self-drive car rental service across major cities.
            </p>
          </div>
          <div>
            <h4 className="font-serif font-semibold text-lg text-white mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><a href="/about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="/cars" className="hover:text-primary transition-colors">Our Fleet</a></li>
              <li><a href="/locations" className="hover:text-primary transition-colors">Locations</a></li>
              <li><a href="/contact" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif font-semibold text-lg text-white mb-6">Policies</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Cancellation Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Damage Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif font-semibold text-lg text-white mb-6">Newsletter</h4>
            <p className="text-muted-foreground text-sm mb-4">Subscribe for exclusive offers and updates.</p>
            <div className="flex">
              <input type="email" placeholder="Your email address" className="bg-white/10 text-white px-4 py-3 rounded-l-lg outline-none text-sm w-full" />
              <button className="bg-primary text-primary-foreground px-4 py-3 rounded-r-lg text-sm font-semibold hover:bg-accent transition-colors">Subscribe</button>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-white/10 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} LUXORA Premium Self Drive. All rights reserved.
        </div>
      </footer>
    </div>
  );
}