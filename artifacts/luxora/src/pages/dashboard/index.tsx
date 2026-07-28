import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  return (
    <div className="space-y-8 pb-10">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="font-serif text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Overview of your account and recent activity.</p>
        </div>
        <Button className="bg-primary hover:bg-accent text-primary-foreground">Book a Car</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Placeholder stats */}
        {[
          { label: "Total Bookings", value: "12" },
          { label: "Upcoming", value: "2" },
          { label: "Wallet Balance", value: "₹12,450" },
          { label: "Loyalty Points", value: "2,340" }
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-xl p-6 border border-border shadow-sm">
            <span className="text-muted-foreground text-sm font-medium block mb-2">{stat.label}</span>
            <span className="font-mono text-3xl font-bold text-foreground">{stat.value}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        <div className="bg-white rounded-xl border border-border shadow-sm p-6">
          <h2 className="font-serif font-bold text-xl mb-4">Upcoming Bookings</h2>
          <div className="py-8 text-center border border-dashed border-border rounded-lg bg-muted/30">
            <p className="text-muted-foreground text-sm">No upcoming bookings. Time to plan a trip!</p>
            <Button variant="outline" className="mt-4 text-primary border-primary">Browse Cars</Button>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-border shadow-sm p-6">
          <h2 className="font-serif font-bold text-xl mb-4">Recent Bookings</h2>
          <div className="space-y-4">
            {/* Stub list */}
            {[1,2,3].map(i => (
              <div key={i} className="flex justify-between items-center py-3 border-b border-border last:border-0 last:pb-0">
                <div>
                  <p className="font-medium">Porsche 911 Carrera S</p>
                  <p className="text-sm text-muted-foreground">12 Aug - 15 Aug</p>
                </div>
                <div className="text-right">
                  <p className="font-mono font-medium">₹45,000</p>
                  <span className="text-[10px] uppercase font-bold text-success bg-success/10 px-2 py-0.5 rounded">Completed</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}