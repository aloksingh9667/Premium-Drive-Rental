import React from "react";
import { TopNav } from "./TopNav";
import { Link } from "wouter";
import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail, Clock } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-[#0f0f10] text-white">
      <div className="container mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-primary" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L4 6v6c0 5.25 3.5 10.15 8 11.5C16.5 22.15 20 17.25 20 12V6l-8-4z"/>
                </svg>
              </div>
              <div>
                <div className="font-serif font-bold text-lg tracking-wide leading-none text-white">LUXORA</div>
                <div className="text-[9px] font-bold tracking-[0.18em] text-primary">DRIVE LUXURY</div>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-5">
              Luxora Car Rentals is your trusted partner for premium car rentals across India. Drive luxury, experience comfort.
            </p>
            <div className="flex items-center gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-primary hover:border-primary transition-colors">
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-5">Company</h4>
            <ul className="space-y-3">
              {[
                { label: "About Us", href: "/about" },
                { label: "Careers", href: "#" },
                { label: "Press & Media", href: "#" },
                { label: "Blog", href: "/blog" },
                { label: "Contact Us", href: "/contact" },
              ].map(l => (
                <li key={l.label}>
                  <Link href={l.href} className="text-white/50 text-sm hover:text-primary transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: "All Cars", href: "/cars" },
                { label: "Offers", href: "/offers" },
                { label: "Locations", href: "/locations" },
                { label: "Track Booking", href: "#" },
                { label: "Help Center", href: "#" },
              ].map(l => (
                <li key={l.label}>
                  <Link href={l.href} className="text-white/50 text-sm hover:text-primary transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-5">Support</h4>
            <ul className="space-y-3">
              {[
                { label: "FAQs", href: "#" },
                { label: "Terms & Conditions", href: "#" },
                { label: "Privacy Policy", href: "#" },
                { label: "Cancellation Policy", href: "#" },
                { label: "Sitemap", href: "#" },
              ].map(l => (
                <li key={l.label}>
                  <Link href={l.href} className="text-white/50 text-sm hover:text-primary transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-5">Contact Us</h4>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-2.5 text-sm text-white/50">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>123 Luxury Street,<br />Mumbai, India 400001</span>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-white/50">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-white/50">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <span>support@luxoracars.com</span>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-white/50">
                <Clock className="w-4 h-4 text-primary shrink-0" />
                <span>Mon - Sun: 24/7</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">© 2024 Luxora Car Rentals. All Rights Reserved.</p>
          <div className="flex items-center gap-2 text-white/40 text-xs">
            <span>We Accept:</span>
            <div className="flex items-center gap-2 ml-1">
              {/* VISA */}
              <div className="bg-white rounded px-2 py-0.5 text-[#1a1f71] font-bold text-xs tracking-widest">VISA</div>
              {/* Mastercard */}
              <div className="flex items-center gap-0.5">
                <div className="w-5 h-5 rounded-full bg-[#EB001B]" />
                <div className="w-5 h-5 rounded-full bg-[#F79E1B] -ml-2.5 opacity-90" />
              </div>
              {/* RuPay */}
              <div className="bg-white rounded px-1.5 py-0.5 text-[#006b3c] font-bold text-[10px]">RuPay</div>
              {/* UPI */}
              <div className="bg-white rounded px-1.5 py-0.5 text-[#097939] font-bold text-[10px]">UPI</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background">
      <TopNav />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
