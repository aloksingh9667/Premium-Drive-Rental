import { useState } from "react";
import { Link, useLocation } from "wouter";
import { MapPin, Calendar, Clock, Shield, CheckCircle, Users, Edit2, CreditCard, Smartphone, Building2, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useRazorpay } from "@/hooks/useRazorpay";
import { useAuth } from "@/context/AuthContext";

const ADD_ONS = [
  { id: "driver",    label: "Additional Driver",  price: 299 },
  { id: "gps",       label: "GPS Navigation",     price: 149 },
  { id: "child",     label: "Child Safety Seat",  price: 199 },
  { id: "insurance", label: "Premium Insurance",  price: 399 },
];

const API_BASE = "/api";
async function apiFetch(path: string, init?: RequestInit) {
  const res = await fetch(`${API_BASE}${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json", ...init?.headers },
    ...init,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `Error ${res.status}`);
  }
  return res.json();
}

export default function CheckoutPage() {
  const { items, clearCart } = useCart();
  const { user } = useAuth();
  const { openCheckout, verifyPayment } = useRazorpay();
  const [, navigate] = useLocation();

  const [addons, setAddons] = useState<string[]>([]);
  const [payStatus, setPayStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [payMsg, setPayMsg] = useState("");

  const toggleAddon = (id: string) => setAddons(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);

  const subtotal   = items.reduce((s, i) => s + i.price * i.days, 0);
  const discount   = subtotal > 0 ? Math.min(1500, Math.round(subtotal * 0.05)) : 0;
  const taxes      = Math.round(subtotal * 0.08);
  const addonTotal = ADD_ONS.filter(a => addons.includes(a.id)).reduce((s, a) => s + a.price, 0);
  const grand      = subtotal - discount + taxes + addonTotal;

  const handlePayNow = async () => {
    if (!grand || grand < 1) return;
    setPayStatus("loading");

    await openCheckout({
      amount: grand,
      purpose: "booking",
      description: `Luxora Booking — ${items.map(i => i.name).join(", ")}`,
      prefillName: user?.name,
      prefillEmail: user?.email,
      prefillContact: user?.phone ?? undefined,
      onSuccess: async (payData) => {
        try {
          // Verify with backend
          await verifyPayment({ ...payData, amount: grand, purpose: "booking" });

          // Create booking record for each cart item
          for (const item of items) {
            await apiFetch("/bookings", {
              method: "POST",
              body: JSON.stringify({
                carId: item.id,
                startDate: new Date().toISOString().split("T")[0],
                endDate: new Date(Date.now() + item.days * 86400000).toISOString().split("T")[0],
                pickupLocation: "Mumbai Bandra",
                dropLocation: "Mumbai Bandra",
                totalAmount: item.price * item.days,
                discountAmount: discount,
                notes: addons.join(", ") || undefined,
              }),
            }).catch(() => {}); // non-blocking if booking endpoint has issues
          }

          clearCart();
          setPayStatus("success");
          setPayMsg("Payment successful! Redirecting…");
          setTimeout(() => navigate("/dashboard"), 1800);
        } catch (err: any) {
          setPayStatus("error");
          setPayMsg(err.message ?? "Verification failed");
          setTimeout(() => setPayStatus("idle"), 4000);
        }
      },
      onFailure: (err) => {
        if (err?.message !== "Payment cancelled") {
          setPayStatus("error");
          setPayMsg(err?.message ?? "Payment failed");
          setTimeout(() => setPayStatus("idle"), 4000);
        } else {
          setPayStatus("idle");
        }
      },
    });
  };

  return (
    <div className="bg-[#f7f7f5] min-h-screen py-6 sm:py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground mb-4 sm:mb-6 flex-wrap">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span>&rsaquo;</span>
          <Link href="/cart" className="hover:text-primary">Cart</Link>
          <span>&rsaquo;</span>
          <span className="text-foreground font-medium">Checkout</span>
        </div>

        <div className="flex flex-col lg:grid lg:grid-cols-3 gap-5">
          {/* ── Steps ── */}
          <div className="lg:col-span-2 space-y-4">

            {/* Step 1 */}
            <div className="bg-white rounded-2xl border border-border overflow-hidden">
              <div className="flex items-center gap-3 px-4 sm:px-5 py-4 border-b border-border">
                <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shrink-0">1</div>
                <h2 className="font-semibold text-sm sm:text-base">Pick-up & Drop-off Details</h2>
              </div>
              <div className="p-4 sm:p-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {[
                    { label: "PICK-UP LOCATION",  city: "Mumbai, Maharashtra",  addr: "Bandra West, Mumbai 400050" },
                    { label: "DROP-OFF LOCATION", city: "Mumbai, Maharashtra",  addr: "Bandra West, Mumbai 400050" },
                  ].map(loc => (
                    <div key={loc.label} className="border border-border rounded-xl p-3 sm:p-4">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">{loc.label}</p>
                        <button className="text-primary text-xs font-semibold hover:underline">Change</button>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-sm">{loc.city}</p>
                          <p className="text-xs text-muted-foreground">{loc.addr}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {[
                    { label: "Pick-up Date & Time", date: "", time: "10:00" },
                    { label: "Drop-off Date & Time", date: "", time: "10:00" },
                  ].map(d => (
                    <div key={d.label}>
                      <label className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-1.5 block">{d.label}</label>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="border border-border rounded-xl px-2.5 py-2.5 flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-primary shrink-0" />
                          <input type="date" defaultValue={d.date} className="text-xs bg-transparent outline-none w-full min-w-0" />
                        </div>
                        <div className="border border-border rounded-xl px-2.5 py-2.5 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-primary shrink-0" />
                          <input type="time" defaultValue={d.time} className="text-xs bg-transparent outline-none w-full min-w-0" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-2xl border border-border overflow-hidden">
              <div className="flex items-center gap-3 px-4 sm:px-5 py-4 border-b border-border">
                <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shrink-0">2</div>
                <h2 className="font-semibold text-sm sm:text-base">Renter Details</h2>
              </div>
              <div className="p-4 sm:p-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {[
                    { label: "Full Name",              val: user?.name ?? "",  ph: "Full Name" },
                    { label: "Email Address",           val: user?.email ?? "", ph: "Email Address" },
                    { label: "Driving License Number", val: "",                ph: "License Number" },
                  ].map(f => (
                    <div key={f.label}>
                      <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">{f.label}</label>
                      <input defaultValue={f.val}
                        className="w-full border border-border rounded-xl px-3 sm:px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary bg-muted/20" />
                    </div>
                  ))}
                  <div>
                    <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">Phone Number</label>
                    <div className="flex">
                      <span className="border border-border border-r-0 rounded-l-xl px-2.5 py-2.5 text-xs bg-muted/20 text-muted-foreground flex items-center whitespace-nowrap">🇮🇳 +91</span>
                      <input defaultValue={user?.phone?.replace(/^\+91\s?/, "") ?? ""}
                        className="flex-1 border border-border rounded-r-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary bg-muted/20 min-w-0" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Payment info — actual payment done via Razorpay */}
            <div className="bg-white rounded-2xl border border-border overflow-hidden">
              <div className="flex items-center gap-3 px-4 sm:px-5 py-4 border-b border-border">
                <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shrink-0">3</div>
                <h2 className="font-semibold text-sm sm:text-base">Payment</h2>
              </div>
              <div className="p-4 sm:p-5 space-y-3">
                <div className="flex items-center gap-3 p-4 border-2 border-primary bg-primary/5 rounded-xl">
                  <img src="https://razorpay.com/favicon.ico" alt="Razorpay" className="w-6 h-6 shrink-0" />
                  <div>
                    <p className="font-semibold text-sm">Pay via Razorpay</p>
                    <p className="text-xs text-muted-foreground">Cards · UPI · Net Banking · Wallets — all in one</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {["VISA", "Mastercard", "GPay", "PhonePe", "PayTM", "BHIM", "SBI", "HDFC"].map(b => (
                    <div key={b} className="h-6 px-2 rounded bg-muted border border-border text-[10px] font-bold flex items-center text-muted-foreground">{b}</div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-green-500" /> All transactions are 256-bit SSL encrypted.
                </p>
              </div>
            </div>

            {/* Step 4: Add-ons */}
            <div className="bg-white rounded-2xl border border-border overflow-hidden">
              <div className="flex items-center gap-3 px-4 sm:px-5 py-4 border-b border-border">
                <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shrink-0">4</div>
                <h2 className="font-semibold text-sm sm:text-base">Additional Add-ons <span className="text-muted-foreground font-normal text-xs">(Optional)</span></h2>
              </div>
              <div className="p-4 sm:p-5 space-y-3">
                {ADD_ONS.map(addon => (
                  <label key={addon.id} className="flex items-center justify-between cursor-pointer hover:bg-muted/20 rounded-xl px-2 py-2 transition-colors">
                    <div className="flex items-center gap-3">
                      <input type="checkbox" checked={addons.includes(addon.id)} onChange={() => toggleAddon(addon.id)}
                        className="w-4 h-4 accent-primary rounded" />
                      <span className="text-sm text-foreground">{addon.label}</span>
                    </div>
                    <span className="text-sm font-semibold text-foreground">₹{addon.price}<span className="text-xs font-normal text-muted-foreground">/day</span></span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-2xl border border-border p-4 sm:p-5 lg:sticky lg:top-20">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-serif font-bold text-base sm:text-lg">Order Summary</h2>
                <Link href="/cart" className="text-primary text-xs font-semibold flex items-center gap-1 hover:underline">
                  <Edit2 className="w-3 h-3" /> Edit
                </Link>
              </div>

              {items.length > 0 ? (
                <div className="space-y-3 mb-4">
                  {items.map(car => (
                    <div key={car.id} className="flex items-center gap-2.5">
                      <img src={car.img} alt={car.name}
                        className="w-12 h-9 rounded-lg object-cover shrink-0 bg-muted" referrerPolicy="no-referrer" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold truncate">{car.name}</p>
                        <p className="text-[11px] text-muted-foreground">{car.days} Days</p>
                      </div>
                      <span className="font-mono text-xs font-semibold shrink-0">₹{(car.price * car.days).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-4 text-sm text-muted-foreground mb-4">
                  No items. <Link href="/cart" className="text-primary hover:underline">Go to cart</Link>
                </div>
              )}

              <div className="border-t border-border pt-3 space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-mono font-semibold">₹{subtotal.toLocaleString()}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Discount</span>
                    <span className="text-green-600 font-mono font-semibold">− ₹{discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Taxes & Fees (8%)</span>
                  <span className="font-mono font-semibold">₹{taxes.toLocaleString()}</span>
                </div>
                {addonTotal > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Add-ons</span>
                    <span className="font-mono font-semibold">₹{addonTotal.toLocaleString()}</span>
                  </div>
                )}
                <div className="border-t border-border pt-3 flex justify-between items-center">
                  <span className="font-bold">Grand Total</span>
                  <span className="font-mono font-bold text-base sm:text-lg text-primary">₹{grand.toLocaleString()}</span>
                </div>
              </div>

              {grand > 0 && discount > 0 && (
                <div className="bg-green-50 border border-green-200 rounded-xl px-3 py-2.5 mb-4">
                  <p className="text-xs text-green-700 font-medium flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 shrink-0" /> You save ₹{discount.toLocaleString()} on this booking
                  </p>
                </div>
              )}

              {/* Payment status */}
              {payStatus === "success" && (
                <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 rounded-xl px-3 py-2.5 mb-4 text-sm">
                  <CheckCircle2 className="w-4 h-4 shrink-0" /> {payMsg}
                </div>
              )}
              {payStatus === "error" && (
                <div className="flex items-center gap-2 bg-destructive/10 border border-destructive/20 text-destructive rounded-xl px-3 py-2.5 mb-4 text-sm">
                  <AlertCircle className="w-4 h-4 shrink-0" /> {payMsg}
                </div>
              )}

              <div className="space-y-2 mb-5">
                {[
                  { I: CheckCircle, t: "Free Cancellation",     s: "Up to 24h before pick-up" },
                  { I: Shield,      t: "Best Price Guarantee",  s: "We ensure the best price" },
                  { I: Shield,      t: "Secure & Safe Payment", s: "256-bit SSL encrypted" },
                  { I: Users,       t: "24/7 Customer Support", s: "We're here to help" },
                ].map(a => (
                  <div key={a.t} className="flex items-center gap-2.5">
                    <a.I className="w-3.5 h-3.5 text-primary shrink-0" />
                    <div>
                      <p className="text-xs font-semibold">{a.t}</p>
                      <p className="text-[10px] text-muted-foreground">{a.s}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={handlePayNow}
                disabled={payStatus === "loading" || payStatus === "success" || grand < 1}
                className="w-full bg-primary text-primary-foreground py-3.5 sm:py-4 rounded-xl font-bold text-sm hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-primary/20 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {payStatus === "loading" ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Opening Razorpay…</>
                ) : payStatus === "success" ? (
                  <><CheckCircle2 className="w-4 h-4" /> Payment Done!</>
                ) : (
                  <>🔒 Pay ₹{grand.toLocaleString()} via Razorpay</>
                )}
              </button>

              <div className="flex items-center justify-center gap-1.5 mt-3">
                <img src="https://razorpay.com/favicon.ico" alt="Razorpay" className="w-3.5 h-3.5" />
                <p className="text-[10px] text-center text-muted-foreground">Secured by Razorpay · PCI DSS Compliant</p>
              </div>
              <p className="text-[10px] text-center text-muted-foreground mt-1">
                By proceeding, you agree to our <a href="#" className="text-primary underline">Terms</a> and <a href="#" className="text-primary underline">Privacy Policy</a>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
