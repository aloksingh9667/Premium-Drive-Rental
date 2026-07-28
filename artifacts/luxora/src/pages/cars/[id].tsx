import { useParams } from "wouter";

export default function CarDetails() {
  const { id } = useParams();
  
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          <h1 className="font-serif text-4xl font-bold">Porsche 911 Carrera S</h1>
          <div className="h-[400px] bg-muted rounded-2xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=1200" alt="Car" className="w-full h-full object-cover" />
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {[1,2,3,4].map(i => (
              <div key={i} className="w-32 h-24 rounded-lg overflow-hidden shrink-0 cursor-pointer border-2 border-transparent hover:border-primary">
                <img src="https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=300" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          
          <div className="mt-8 border-b border-border">
            <div className="flex space-x-8">
              {['Overview', 'Specifications', 'Features', 'Reviews', 'Policies'].map((tab, i) => (
                <button key={tab} className={`pb-4 font-medium text-sm ${i === 0 ? 'text-primary border-b-2 border-primary' : 'text-muted-foreground hover:text-foreground'}`}>
                  {tab}
                </button>
              ))}
            </div>
          </div>
          
          <div className="py-6 prose prose-slate">
            <p>The Porsche 911 Carrera S is an icon of sports car performance. With its timeless design and exhilarating power, every drive becomes an unforgettable experience.</p>
          </div>
        </div>
        
        <div>
          <div className="bg-white rounded-2xl p-6 border border-border shadow-lg sticky top-24">
            <p className="text-muted-foreground text-sm mb-2">Starting from</p>
            <div className="font-mono text-3xl font-bold text-primary mb-6">₹19,999 <span className="text-sm font-sans text-muted-foreground font-normal">/day</span></div>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="text-sm font-medium mb-2 block">Pickup Date & Time</label>
                <input type="datetime-local" className="w-full border border-border rounded-lg p-3 text-sm" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Return Date & Time</label>
                <input type="datetime-local" className="w-full border border-border rounded-lg p-3 text-sm" />
              </div>
            </div>
            
            <button className="w-full bg-primary hover:bg-accent text-primary-foreground font-bold py-4 rounded-lg mb-3">
              Book Now
            </button>
            <button className="w-full bg-secondary hover:bg-secondary/90 text-white font-medium py-4 rounded-lg">
              Add to Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}