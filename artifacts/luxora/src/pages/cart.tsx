import { Link } from "wouter";
import { Trash2, ShoppingCart, CheckCircle, Users, Zap, ArrowLeft, Tag, Shield, Clock, Star, Headphones, Minus, Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, removeFromCart, updateDays, total } = useCart();
  const discount = items.length > 0 ? 1500 : 0;
  const taxes    = Math.round(total * 0.08);
  const grand    = total - discount + taxes;

  return (
    <div className="bg-[#f7f7f5] min-h-screen py-6 sm:py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4 sm:mb-6">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>&rsaquo;</span>
          <span className="text-foreground font-medium">Cart</span>
        </div>

        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-4 sm:mb-6">Shopping Cart</h1>

        {items.length === 0 ? (
          <div className="bg-white rounded-2xl border border-border p-12 sm:p-16 text-center">
            <ShoppingCart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h2 className="font-serif text-xl sm:text-2xl font-bold mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground text-sm mb-6">Add some cars to get started on your journey</p>
            <Link href="/cars" className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors inline-block">
              Browse Cars
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:grid lg:grid-cols-3 gap-5">
            {/* Left */}
            <div className="lg:col-span-2 space-y-4">
              {/* Banner */}
              <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3 flex items-center gap-2.5">
                <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                <p className="text-sm text-green-700 font-medium">Great Choice! You're just a few steps away from an amazing drive.</p>
              </div>

              {/* Desktop Table Header */}
              <div className="hidden md:block bg-white rounded-2xl border border-border overflow-hidden">
                <div className="grid grid-cols-12 gap-2 px-5 py-3 border-b border-border text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                  <div className="col-span-5">Car Details</div>
                  <div className="col-span-2 text-center">Price/Day</div>
                  <div className="col-span-3 text-center">Days</div>
                  <div className="col-span-2 text-right">Subtotal</div>
                </div>
                {items.map((car, idx) => (
                  <div key={car.id}
                    className={`px-5 py-4 grid grid-cols-12 gap-2 items-center ${idx < items.length-1 ? "border-b border-border" : ""}`}>
                    <div className="col-span-5 flex items-center gap-3">
                      <img src={car.img} alt={car.name}
                        className="w-20 h-14 rounded-xl object-cover shrink-0 bg-muted" referrerPolicy="no-referrer" />
                      <div>
                        <h3 className="font-semibold text-sm leading-tight">{car.name}</h3>
                        <p className="text-xs text-muted-foreground mt-0.5">{car.type} · {car.fuel} · {car.trans}</p>
                        <div className="flex items-center gap-2 mt-1.5">
                          <span className="text-[10px] text-muted-foreground flex items-center gap-0.5"><Users className="w-3 h-3"/>{car.seats} Seats</span>
                          <span className="text-[10px] text-muted-foreground flex items-center gap-0.5"><Zap className="w-3 h-3"/>AC</span>
                        </div>
                      </div>
                    </div>
                    <div className="col-span-2 text-center font-mono font-bold text-sm">₹{car.price.toLocaleString()}</div>
                    <div className="col-span-3 flex items-center justify-center gap-2">
                      <button onClick={() => updateDays(car.id, car.days-1)}
                        className="w-7 h-7 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-colors">
                        <Minus className="w-3 h-3"/>
                      </button>
                      <span className="w-7 text-center font-semibold text-sm">{car.days}</span>
                      <button onClick={() => updateDays(car.id, car.days+1)}
                        className="w-7 h-7 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-colors">
                        <Plus className="w-3 h-3"/>
                      </button>
                    </div>
                    <div className="col-span-2 flex items-center justify-end gap-2">
                      <span className="font-mono font-bold text-sm">₹{(car.price*car.days).toLocaleString()}</span>
                      <button onClick={() => removeFromCart(car.id)} className="text-red-400 hover:text-red-600 transition-colors ml-1">
                        <Trash2 className="w-4 h-4"/>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Mobile Cards */}
              <div className="md:hidden space-y-3">
                {items.map(car => (
                  <div key={car.id} className="bg-white rounded-2xl border border-border p-4">
                    <div className="flex gap-3 mb-3">
                      <img src={car.img} alt={car.name}
                        className="w-24 h-16 rounded-xl object-cover shrink-0 bg-muted" referrerPolicy="no-referrer" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-sm leading-tight">{car.name}</h3>
                            <p className="text-xs text-muted-foreground mt-0.5">{car.type} · {car.fuel}</p>
                          </div>
                          <button onClick={() => removeFromCart(car.id)} className="text-red-400 hover:text-red-600 ml-2 shrink-0">
                            <Trash2 className="w-4 h-4"/>
                          </button>
                        </div>
                        <p className="font-mono font-bold text-sm mt-1 text-primary">₹{car.price.toLocaleString()}/day</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between border-t border-border pt-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">Days:</span>
                        <button onClick={() => updateDays(car.id, car.days-1)}
                          className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors">
                          <Minus className="w-3 h-3"/>
                        </button>
                        <span className="w-7 text-center font-bold text-sm">{car.days}</span>
                        <button onClick={() => updateDays(car.id, car.days+1)}
                          className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors">
                          <Plus className="w-3 h-3"/>
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">Subtotal</p>
                        <p className="font-mono font-bold text-sm">₹{(car.price*car.days).toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo Code */}
              <div className="bg-white rounded-2xl border border-border p-4 sm:p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Tag className="w-4 h-4 text-primary"/>
                  <span className="font-semibold text-sm">Have a promo code?</span>
                </div>
                <div className="flex gap-2 sm:gap-3">
                  <input placeholder="Enter promo code"
                    className="flex-1 border border-border rounded-xl px-3 sm:px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary bg-muted/30"/>
                  <button className="bg-primary text-primary-foreground px-4 sm:px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors whitespace-nowrap">
                    Apply
                  </button>
                </div>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                {[
                  {I:Clock,     t:"Free Cancellation",     s:"Cancel up to 24h before"},
                  {I:Shield,    t:"Best Price Guarantee",   s:"We'll match any price"},
                  {I:Headphones,t:"24/7 Support",           s:"Always here for you"},
                  {I:Star,      t:"Secure Payment",         s:"100% safe & encrypted"},
                ].map(({I,t,s}) => (
                  <div key={t} className="bg-white rounded-xl border border-border p-3 text-center">
                    <I className="w-4 h-4 sm:w-5 sm:h-5 text-primary mx-auto mb-1"/>
                    <p className="text-[10px] sm:text-xs font-semibold text-foreground leading-tight">{t}</p>
                    <p className="text-[9px] sm:text-[10px] text-muted-foreground mt-0.5 leading-tight hidden sm:block">{s}</p>
                  </div>
                ))}
              </div>

              <Link href="/cars" className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                <ArrowLeft className="w-4 h-4"/> Continue Shopping
              </Link>
            </div>

            {/* Order Summary */}
            <div>
              <div className="bg-white rounded-2xl border border-border p-4 sm:p-5 lg:sticky lg:top-20">
                <h2 className="font-serif font-bold text-lg mb-4">Order Summary</h2>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Total ({items.length} items)</span>
                    <span className="font-mono font-semibold">₹{total.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Discount</span>
                    <span className="text-green-600 font-mono font-semibold">− ₹{discount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Taxes & Fees</span>
                    <span className="font-mono font-semibold">₹{taxes.toLocaleString()}</span>
                  </div>
                  <div className="border-t border-border pt-3 flex justify-between">
                    <span className="font-bold">Grand Total</span>
                    <span className="font-mono font-bold text-base">₹{grand.toLocaleString()}</span>
                  </div>
                </div>
                <Link href="/checkout"
                  className="w-full bg-primary text-primary-foreground py-3.5 rounded-xl font-semibold text-sm hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
                  <ShoppingCart className="w-4 h-4"/>
                  Proceed to Checkout →
                </Link>
                <p className="text-center text-xs text-muted-foreground mt-2 flex items-center justify-center gap-1">
                  <Shield className="w-3 h-3"/> Secure Checkout
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
