import { useState } from "react";
import { User, Bell, Shield, CreditCard, Globe, Moon, Sun, LogOut, ChevronRight, Check, Eye, EyeOff, Smartphone, Lock, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

type Tab = "account" | "notifications" | "privacy" | "payment" | "preferences";

const TABS: { id: Tab; icon: typeof User; label: string }[] = [
  { id: "account", icon: User, label: "Account" },
  { id: "notifications", icon: Bell, label: "Notifications" },
  { id: "privacy", icon: Shield, label: "Privacy & Security" },
  { id: "payment", icon: CreditCard, label: "Payment Methods" },
  { id: "preferences", icon: Globe, label: "Preferences" },
];

export default function SettingsPage() {
  const [tab, setTab] = useState<Tab>("account");
  const [showPass, setShowPass] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [notifs, setNotifs] = useState({
    bookingUpdates: true,
    offers: true,
    wallet: true,
    reviews: false,
    newsletter: true,
    sms: false,
    whatsapp: true,
    email: true,
    push: true,
  });
  const [privacy, setPrivacy] = useState({
    twoFactor: true,
    loginAlerts: true,
    dataSharing: false,
    publicProfile: false,
  });
  const [saved, setSaved] = useState(false);

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const toggle = (key: keyof typeof notifs) => setNotifs(p => ({ ...p, [key]: !p[key] }));
  const togglePrivacy = (key: keyof typeof privacy) => setPrivacy(p => ({ ...p, [key]: !p[key] }));

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="font-serif text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1 text-sm">Manage your account preferences and security</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Tab Sidebar */}
        <div className="lg:w-60 shrink-0">
          <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
            {TABS.map(t => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`w-full flex items-center gap-3 px-5 py-3.5 text-sm font-medium transition-all border-l-3 text-left ${tab === t.id ? "bg-primary/5 text-primary border-l-[3px] border-primary" : "text-foreground/70 hover:bg-muted/50 border-l-[3px] border-transparent"}`}
                >
                  <Icon className="w-4.5 h-4.5 shrink-0" /> {t.label}
                </button>
              );
            })}
            <div className="border-t border-border p-3">
              <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-destructive hover:bg-destructive/5 rounded-xl transition-colors">
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="bg-white rounded-2xl border border-border shadow-sm p-6">

            {/* Account Tab */}
            {tab === "account" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-serif text-xl font-bold text-foreground mb-1">Account Information</h2>
                  <p className="text-muted-foreground text-sm">Update your personal details</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {[
                    { label: "First Name", value: "John", placeholder: "First name" },
                    { label: "Last Name", value: "Doe", placeholder: "Last name" },
                    { label: "Email Address", value: "john.doe@gmail.com", placeholder: "Email" },
                    { label: "Phone Number", value: "+91 98765 43210", placeholder: "Phone" },
                    { label: "Date of Birth", value: "15 Jan 1990", placeholder: "DOB" },
                    { label: "City", value: "Mumbai", placeholder: "City" },
                  ].map((f, i) => (
                    <div key={i}>
                      <label className="text-sm font-semibold text-foreground mb-1.5 block">{f.label}</label>
                      <Input defaultValue={f.value} placeholder={f.placeholder} className="h-11 rounded-xl" />
                    </div>
                  ))}
                </div>
                <div>
                  <label className="text-sm font-semibold text-foreground mb-1.5 block">Address</label>
                  <Input defaultValue="123, Park Street, Connaught Place, New Delhi – 110001" className="h-11 rounded-xl" />
                </div>
                <div className="pt-2">
                  <h3 className="font-semibold text-sm text-foreground mb-3">Change Password</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {["Current Password", "New Password", "Confirm Password"].map((label, i) => (
                      <div key={i} className="relative">
                        <label className="text-xs font-medium text-muted-foreground mb-1.5 block">{label}</label>
                        <Input type={showPass ? "text" : "password"} placeholder="••••••••" className="h-11 rounded-xl pr-10" />
                        {i === 1 && (
                          <button onClick={() => setShowPass(v => !v)} className="absolute right-3 bottom-3 text-muted-foreground hover:text-foreground">
                            {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <Button onClick={save} className="bg-primary hover:bg-accent text-primary-foreground rounded-xl px-8 h-11 font-bold">
                    {saved ? <><Check className="w-4 h-4 mr-2" /> Saved!</> : "Save Changes"}
                  </Button>
                  <Button variant="outline" className="rounded-xl h-11 border-border">Cancel</Button>
                </div>
              </div>
            )}

            {/* Notifications Tab */}
            {tab === "notifications" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-serif text-xl font-bold text-foreground mb-1">Notification Preferences</h2>
                  <p className="text-muted-foreground text-sm">Choose what and how you want to be notified</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">What to notify</p>
                  {([
                    { key: "bookingUpdates", label: "Booking Updates", desc: "Confirmations, reminders, and changes" },
                    { key: "offers", label: "Offers & Deals", desc: "Flash deals, exclusive discounts" },
                    { key: "wallet", label: "Wallet & Payments", desc: "Transactions and cashback alerts" },
                    { key: "reviews", label: "Review Requests", desc: "Prompts to rate your experience" },
                    { key: "newsletter", label: "Newsletter", desc: "Travel tips and Luxora updates" },
                  ] as const).map(n => (
                    <div key={n.key} className="flex items-center justify-between py-3.5 border-b border-border last:border-0">
                      <div>
                        <p className="font-medium text-sm text-foreground">{n.label}</p>
                        <p className="text-xs text-muted-foreground">{n.desc}</p>
                      </div>
                      <Switch checked={notifs[n.key]} onCheckedChange={() => toggle(n.key)} />
                    </div>
                  ))}
                </div>
                <div className="space-y-1 pt-2">
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">How to notify</p>
                  {([
                    { key: "push", label: "Push Notifications", icon: Bell },
                    { key: "email", label: "Email", icon: Globe },
                    { key: "sms", label: "SMS", icon: Smartphone },
                    { key: "whatsapp", label: "WhatsApp", icon: MessageIcon },
                  ] as const).map(n => (
                    <div key={n.key} className="flex items-center justify-between py-3.5 border-b border-border last:border-0">
                      <p className="font-medium text-sm text-foreground">{n.label}</p>
                      <Switch checked={notifs[n.key]} onCheckedChange={() => toggle(n.key)} />
                    </div>
                  ))}
                </div>
                <Button onClick={save} className="bg-primary hover:bg-accent text-primary-foreground rounded-xl px-8 h-11 font-bold">
                  {saved ? <><Check className="w-4 h-4 mr-2" /> Saved!</> : "Save Preferences"}
                </Button>
              </div>
            )}

            {/* Privacy Tab */}
            {tab === "privacy" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-serif text-xl font-bold text-foreground mb-1">Privacy & Security</h2>
                  <p className="text-muted-foreground text-sm">Manage your account security settings</p>
                </div>
                <div className="space-y-1">
                  {([
                    { key: "twoFactor", label: "Two-Factor Authentication", desc: "Require OTP on every login", icon: Lock },
                    { key: "loginAlerts", label: "Login Alerts", desc: "Get notified of new sign-ins", icon: Shield },
                    { key: "dataSharing", label: "Analytics & Data Sharing", desc: "Help us improve with anonymous data", icon: Globe },
                    { key: "publicProfile", label: "Public Profile", desc: "Allow others to see your reviews", icon: User },
                  ] as const).map(p => {
                    const Icon = p.icon;
                    return (
                      <div key={p.key} className="flex items-center justify-between py-4 border-b border-border last:border-0">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 bg-muted rounded-xl flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4 text-muted-foreground" />
                          </div>
                          <div>
                            <p className="font-medium text-sm text-foreground">{p.label}</p>
                            <p className="text-xs text-muted-foreground">{p.desc}</p>
                          </div>
                        </div>
                        <Switch checked={privacy[p.key]} onCheckedChange={() => togglePrivacy(p.key)} />
                      </div>
                    );
                  })}
                </div>
                <div className="pt-4 border-t border-border">
                  <h3 className="font-semibold text-sm text-foreground mb-3">Active Sessions</h3>
                  {[
                    { device: "MacBook Pro – Chrome", location: "Mumbai, India", current: true },
                    { device: "iPhone 15 – Safari", location: "Mumbai, India", current: false },
                    { device: "Windows PC – Edge", location: "Delhi, India", current: false },
                  ].map((s, i) => (
                    <div key={i} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center">
                          <Smartphone className="w-4 h-4 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{s.device}</p>
                          <p className="text-xs text-muted-foreground">{s.location} {s.current && <span className="text-green-600 font-semibold">· Current</span>}</p>
                        </div>
                      </div>
                      {!s.current && <button className="text-xs text-destructive font-semibold hover:underline">Revoke</button>}
                    </div>
                  ))}
                </div>
                <div className="pt-2 border-t border-border">
                  <button className="flex items-center gap-2 text-sm text-destructive font-semibold hover:underline">
                    <Trash2 className="w-4 h-4" /> Delete My Account
                  </button>
                  <p className="text-xs text-muted-foreground mt-1">This will permanently delete all your data. This action cannot be undone.</p>
                </div>
              </div>
            )}

            {/* Payment Tab */}
            {tab === "payment" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-serif text-xl font-bold text-foreground mb-1">Payment Methods</h2>
                  <p className="text-muted-foreground text-sm">Manage your saved cards and UPI IDs</p>
                </div>
                <div className="space-y-4">
                  {[
                    { type: "Visa", last4: "4242", exp: "12/26", bank: "HDFC Bank", primary: true },
                    { type: "Mastercard", last4: "8888", exp: "03/27", bank: "ICICI Bank", primary: false },
                  ].map((c, i) => (
                    <div key={i} className={`flex items-center justify-between p-4 rounded-2xl border ${c.primary ? "border-primary bg-primary/5" : "border-border"}`}>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-8 bg-secondary rounded-lg flex items-center justify-center">
                          <span className="text-white text-[10px] font-black">{c.type.toUpperCase()}</span>
                        </div>
                        <div>
                          <p className="font-semibold text-sm text-foreground">•••• •••• •••• {c.last4}</p>
                          <p className="text-xs text-muted-foreground">{c.bank} · Exp {c.exp}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {c.primary && <span className="text-[10px] font-bold bg-primary text-primary-foreground px-2 py-0.5 rounded-full">Primary</span>}
                        <button className="text-xs text-muted-foreground hover:text-destructive font-medium">Remove</button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-foreground">UPI IDs</p>
                  {["johndoe@okaxis", "johndoe@ybl"].map((upi, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-2xl border border-border">
                      <p className="text-sm font-mono text-foreground">{upi}</p>
                      <button className="text-xs text-muted-foreground hover:text-destructive font-medium">Remove</button>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="rounded-xl h-11 border-dashed border-primary text-primary hover:bg-primary/5">
                  <CreditCard className="w-4 h-4 mr-2" /> Add New Card / UPI
                </Button>
              </div>
            )}

            {/* Preferences Tab */}
            {tab === "preferences" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-serif text-xl font-bold text-foreground mb-1">App Preferences</h2>
                  <p className="text-muted-foreground text-sm">Customize your Luxora experience</p>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold text-foreground mb-2 block">Language</label>
                    <select className="w-full border border-border rounded-xl p-3 text-sm focus:border-primary outline-none bg-white md:max-w-xs">
                      <option>English (US)</option>
                      <option>Hindi</option>
                      <option>Tamil</option>
                      <option>Telugu</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-foreground mb-2 block">Currency</label>
                    <select className="w-full border border-border rounded-xl p-3 text-sm focus:border-primary outline-none bg-white md:max-w-xs">
                      <option>INR (₹)</option>
                      <option>USD ($)</option>
                      <option>EUR (€)</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between py-3 border-t border-border">
                    <div className="flex items-center gap-3">
                      {darkMode ? <Moon className="w-5 h-5 text-primary" /> : <Sun className="w-5 h-5 text-amber-500" />}
                      <div>
                        <p className="font-medium text-sm text-foreground">Dark Mode</p>
                        <p className="text-xs text-muted-foreground">Toggle light / dark theme</p>
                      </div>
                    </div>
                    <Switch checked={darkMode} onCheckedChange={setDarkMode} />
                  </div>
                  <div className="flex items-center justify-between py-3 border-t border-border">
                    <div>
                      <p className="font-medium text-sm text-foreground">Compact View</p>
                      <p className="text-xs text-muted-foreground">Show more content with less spacing</p>
                    </div>
                    <Switch />
                  </div>
                </div>
                <Button onClick={save} className="bg-primary hover:bg-accent text-primary-foreground rounded-xl px-8 h-11 font-bold">
                  {saved ? <><Check className="w-4 h-4 mr-2" /> Saved!</> : "Save Preferences"}
                </Button>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

// Placeholder icon component
const MessageIcon = Globe;
