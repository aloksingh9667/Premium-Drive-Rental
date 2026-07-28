import { Phone, Mail, MapPin, Clock, Send, Headphones, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const CONTACT_INFO = [
  {
    icon: Phone,
    title: "Call Us",
    lines: ["+91 1800 123 4567", "+91 98765 43210"],
    sub: "Mon – Sat, 9am – 6pm",
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: ["hello@luxora.in", "support@luxora.in"],
    sub: "We reply within 24 hours",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    lines: ["14/3, Connaught Place", "New Delhi – 110001"],
    sub: "Mon – Fri, 10am – 5pm",
  },
  {
    icon: Clock,
    title: "Support Hours",
    lines: ["24/7 Customer Support", "365 Days a Year"],
    sub: "Always here for you",
  },
];

const OFFICES = [
  { city: "Mumbai", address: "201, Nariman Point, Backbay Reclamation, Mumbai 400021", phone: "+91 22 4000 5678" },
  { city: "Delhi", address: "14/3, Connaught Place, New Delhi 110001", phone: "+91 11 4000 1234" },
  { city: "Bangalore", address: "5 Offices, Indiranagar, Bengaluru 560038", phone: "+91 80 4000 9876" },
  { city: "Hyderabad", address: "Plot 42, HITEC City, Hyderabad 500081", phone: "+91 40 4000 7654" },
];

export default function ContactPage() {
  return (
    <div className="bg-background min-h-screen pb-20">
      {/* Hero */}
      <div className="relative h-64 md:h-80 overflow-hidden bg-secondary flex items-center">
        <img
          src="https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=1400&h=600&fit=crop&q=80"
          alt="Get in Touch"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        <div className="relative z-10 container mx-auto px-6 md:px-12">
          <span className="text-primary text-xs font-bold uppercase tracking-widest mb-3 block">We'd Love to Hear from You</span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">Get in Touch</h1>
          <p className="text-white/70 max-w-md">Reach out to us for bookings, queries, or just to say hello. Our team is ready to help.</p>
        </div>
      </div>

      {/* Contact Info Cards */}
      <section className="container mx-auto px-4 mt-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {CONTACT_INFO.map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="bg-white rounded-2xl border border-border p-6 shadow-sm hover:border-primary hover:shadow-md transition-all text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-sm text-foreground mb-2">{item.title}</h3>
                {item.lines.map((line, j) => (
                  <p key={j} className="text-muted-foreground text-sm leading-relaxed">{line}</p>
                ))}
                <p className="text-xs text-muted-foreground/60 mt-2">{item.sub}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Form + Map */}
      <section className="container mx-auto px-4 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact Form */}
          <div className="bg-white rounded-3xl border border-border p-8 shadow-sm">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Send Us a Message</h2>
            <p className="text-muted-foreground text-sm mb-8">Fill out the form below and we'll get back to you as soon as possible.</p>

            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">First Name</label>
                  <Input placeholder="John" className="h-12" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Last Name</label>
                  <Input placeholder="Doe" className="h-12" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Email Address</label>
                <Input type="email" placeholder="john@example.com" className="h-12" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Phone Number</label>
                <Input type="tel" placeholder="+91 98765 43210" className="h-12" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Subject</label>
                <Input placeholder="How can we help you?" className="h-12" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Your Message</label>
                <Textarea placeholder="Tell us more about your query..." className="min-h-[130px] resize-none" />
              </div>
              <Button className="w-full bg-primary hover:bg-accent text-primary-foreground h-12 rounded-xl font-semibold">
                <Send className="w-4 h-4 mr-2" /> Send Message
              </Button>
            </div>
          </div>

          {/* Map + Hours */}
          <div className="space-y-6">
            {/* Map Placeholder */}
            <div className="bg-white rounded-3xl border border-border overflow-hidden shadow-sm h-72 relative">
              <div className="w-full h-full bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-primary mx-auto mb-3" />
                  <p className="font-semibold text-foreground">Luxora HQ</p>
                  <p className="text-sm text-muted-foreground">14/3, Connaught Place, New Delhi</p>
                </div>
              </div>
              {/* Overlay label */}
              <div className="absolute bottom-4 left-4 bg-white rounded-xl px-4 py-3 shadow-lg border border-border">
                <p className="font-bold text-sm text-foreground">Luxora – New Delhi</p>
                <p className="text-xs text-muted-foreground">Connaught Place, Delhi</p>
              </div>
            </div>

            {/* 24/7 Support */}
            <div className="bg-secondary rounded-3xl p-6 text-white flex items-center gap-5">
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                <Headphones className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg mb-1">24/7 Customer Support</h3>
                <p className="text-white/60 text-sm">Our team is available around the clock. Call us at any time.</p>
                <p className="text-primary font-mono font-bold text-lg mt-2">+91 1800 123 4567</p>
              </div>
            </div>

            {/* Quick Links */}
            <div className="bg-white rounded-3xl border border-border p-6 shadow-sm">
              <h3 className="font-serif font-bold text-lg text-foreground mb-4">Quick Help</h3>
              <div className="space-y-2">
                {["How to book a car", "Cancellation policy", "Payment options", "Documents required", "Delivery & pickup"].map((item, i) => (
                  <button key={i} className="w-full flex items-center justify-between py-2.5 px-3 rounded-xl text-sm hover:bg-primary/5 hover:text-primary transition-colors text-left group">
                    <span className="font-medium text-foreground group-hover:text-primary">{item}</span>
                    <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Offices */}
      <section className="container mx-auto px-4 mt-16">
        <div className="mb-8">
          <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">Find Us</span>
          <h2 className="font-serif text-3xl font-bold text-foreground">Our Offices</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {OFFICES.map((office, i) => (
            <div key={i} className="bg-white rounded-2xl border border-border p-6 shadow-sm hover:border-primary hover:shadow-md transition-all">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-serif font-bold text-lg text-foreground mb-2">{office.city}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-3">{office.address}</p>
              <a href={`tel:${office.phone}`} className="text-primary text-sm font-medium hover:text-accent transition-colors flex items-center gap-1">
                <Phone className="w-3.5 h-3.5" /> {office.phone}
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
