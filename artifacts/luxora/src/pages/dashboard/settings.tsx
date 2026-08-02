import { useState, useEffect } from "react";
import {
  User, Bell, Shield, CreditCard, Globe, LogOut, Check, Eye, EyeOff,
  Smartphone, Lock, Trash2, AlertCircle, CheckCircle2, Loader2, Monitor, MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/context/AuthContext";
import { useLocation } from "wouter";
import { useDashboard } from "@/context/DashboardContext";

type Tab = "account" | "notifications" | "privacy" | "payment" | "preferences";

const TABS: { id: Tab; icon: typeof User; label: string }[] = [
  { id: "account",       icon: User,       label: "Account" },
  { id: "notifications", icon: Bell,       label: "Notifications" },
  { id: "privacy",       icon: Shield,     label: "Privacy & Security" },
  { id: "payment",       icon: CreditCard, label: "Payment Methods" },
  { id: "preferences",   icon: Globe,      label: "Preferences" },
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
  if (res.status === 204) return null;
  return res.json();
}

export default function SettingsPage() {
  const [tab, setTab] = useState<Tab>("account");
  const { user, logout, refetchUser } = useAuth();
  const { profile, updateProfile } = useDashboard();
  const [, navigate] = useLocation();

  // Account form
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [accountStatus, setAccountStatus] = useState<"idle"|"saving"|"saved"|"error">("idle");
  const [accountMsg, setAccountMsg] = useState("");

  // Password form
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [pwStatus, setPwStatus] = useState<"idle"|"saving"|"saved"|"error">("idle");
  const [pwMsg, setPwMsg] = useState("");

  // Notifications
  const [notifs, setNotifs] = useState({
    bookingUpdates: true, offers: true, wallet: true, reviews: false,
    newsletter: true, sms: false, whatsapp: true, email: true, push: true,
  });

  // Privacy
  const [privacy, setPrivacy] = useState({
    twoFactor: true, loginAlerts: true, dataSharing: false, publicProfile: false,
  });

  // Login activity
  const [sessions, setSessions] = useState<any[]>([]);
  const [sessionsLoading, setSessionsLoading] = useState(false);

  useEffect(() => {
    if (user) { setName(user.name); setEmail(user.email); setPhone(user.phone ?? ""); }
  }, [user]);

  useEffect(() => {
    if (tab === "privacy") {
      setSessionsLoading(true);
      apiFetch("/dashboard/login-activity")
        .then(data => setSessions(data ?? []))
        .finally(() => setSessionsLoading(false));
    }
  }, [tab]);

  const handleSaveAccount = async () => {
    setAccountStatus("saving");
    try {
      await apiFetch("/user/profile", {
        method: "PATCH",
        body: JSON.stringify({ name, phone }),
      });
      updateProfile({ name, phone });
      await refetchUser();
      setAccountStatus("saved");
      setAccountMsg("Account updated successfully");
      setTimeout(() => setAccountStatus("idle"), 2500);
    } catch (err: any) {
      setAccountStatus("error");
      setAccountMsg(err.message);
      setTimeout(() => setAccountStatus("idle"), 3000);
    }
  };

  const handleChangePassword = async () => {
    if (!currentPw || !newPw || !confirmPw) {
      setPwStatus("error"); setPwMsg("All fields are required"); return;
    }
    if (newPw !== confirmPw) {
      setPwStatus("error"); setPwMsg("Passwords do not match"); return;
    }
    if (newPw.length < 6) {
      setPwStatus("error"); setPwMsg("Password must be at least 6 characters"); return;
    }
    setPwStatus("saving");
    try {
      await apiFetch("/auth/password", {
        method: "PATCH",
        body: JSON.stringify({ currentPassword: currentPw, newPassword: newPw }),
      });
      setPwStatus("saved"); setPwMsg("Password changed successfully");
      setCurrentPw(""); setNewPw(""); setConfirmPw("");
      setTimeout(() => setPwStatus("idle"), 2500);
    } catch (err: any) {
      setPwStatus("error"); setPwMsg(err.message);
      setTimeout(() => setPwStatus("idle"), 3000);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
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
          {/* Tabs — horizontal scroll on mobile */}
          <div className="flex lg:flex-col overflow-x-auto lg:overflow-visible bg-white rounded-2xl border border-border shadow-sm lg:overflow-hidden gap-0">
            {TABS.map(t => {
              const Icon = t.icon;
              return (
                <button key={t.id} onClick={() => setTab(t.id)}
                  className={`flex items-center gap-2.5 px-4 lg:px-5 py-3 lg:py-3.5 text-sm font-medium transition-all whitespace-nowrap shrink-0 lg:shrink lg:w-full text-left border-b-2 lg:border-b-0 lg:border-l-[3px] ${
                    tab === t.id
                      ? "bg-primary/5 text-primary border-primary"
                      : "text-foreground/70 hover:bg-muted/50 border-transparent"
                  }`}>
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="hidden sm:block">{t.label}</span>
                  <span className="sm:hidden text-xs">{t.id.charAt(0).toUpperCase() + t.id.slice(1, 6)}</span>
                </button>
              );
            })}
            <div className="border-t border-border p-2 lg:p-3 hidden lg:block">
              <button onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-destructive hover:bg-destructive/5 rounded-xl transition-colors">
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="bg-white rounded-2xl border border-border shadow-sm p-5 lg:p-6">

            {/* ── Account Tab ── */}
            {tab === "account" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-serif text-xl font-bold mb-1">Account Information</h2>
                  <p className="text-muted-foreground text-sm">Update your personal details</p>
                </div>

                {accountStatus !== "idle" && (
                  <div className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium border ${
                    accountStatus === "saved" ? "bg-green-50 border-green-200 text-green-700" : accountStatus === "error" ? "bg-destructive/10 border-destructive/20 text-destructive" : "bg-muted"
                  }`}>
                    {accountStatus === "saving" && <Loader2 className="w-4 h-4 animate-spin" />}
                    {accountStatus === "saved"  && <CheckCircle2 className="w-4 h-4" />}
                    {accountStatus === "error"  && <AlertCircle className="w-4 h-4" />}
                    {accountMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-semibold text-foreground mb-1.5 block">Full Name</label>
                    <Input value={name} onChange={e => setName(e.target.value)} placeholder="Full name" className="h-11 rounded-xl" />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-foreground mb-1.5 block">Email Address</label>
                    <Input value={email} disabled placeholder="Email" className="h-11 rounded-xl bg-muted/50 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground mt-1">Email cannot be changed</p>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-foreground mb-1.5 block">Phone Number</label>
                    <Input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 98765 43210" className="h-11 rounded-xl" />
                  </div>
                </div>

                <div className="flex gap-3 pt-1">
                  <Button onClick={handleSaveAccount} disabled={accountStatus === "saving"}
                    className="bg-primary hover:bg-accent text-primary-foreground rounded-xl px-8 h-11 font-bold">
                    {accountStatus === "saving" ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Saving…</> : accountStatus === "saved" ? <><Check className="w-4 h-4 mr-2" /> Saved!</> : "Save Changes"}
                  </Button>
                </div>

                {/* Change Password */}
                <div className="border-t border-border pt-6">
                  <h3 className="font-semibold text-base text-foreground mb-1">Change Password</h3>
                  <p className="text-xs text-muted-foreground mb-4">Use a strong password of at least 6 characters</p>

                  {pwStatus !== "idle" && (
                    <div className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium border mb-4 ${
                      pwStatus === "saved" ? "bg-green-50 border-green-200 text-green-700" : pwStatus === "error" ? "bg-destructive/10 border-destructive/20 text-destructive" : "bg-muted"
                    }`}>
                      {pwStatus === "saving" && <Loader2 className="w-4 h-4 animate-spin" />}
                      {pwStatus === "saved"  && <CheckCircle2 className="w-4 h-4" />}
                      {pwStatus === "error"  && <AlertCircle className="w-4 h-4" />}
                      {pwMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Current Password</label>
                      <div className="relative">
                        <Input type={showPw ? "text" : "password"} value={currentPw}
                          onChange={e => setCurrentPw(e.target.value)} placeholder="••••••••" className="h-11 rounded-xl pr-10" />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-muted-foreground mb-1.5 block">New Password</label>
                      <div className="relative">
                        <Input type={showPw ? "text" : "password"} value={newPw}
                          onChange={e => setNewPw(e.target.value)} placeholder="••••••••" className="h-11 rounded-xl pr-10" />
                        <button onClick={() => setShowPw(v => !v)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                          {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Confirm New Password</label>
                      <Input type={showPw ? "text" : "password"} value={confirmPw}
                        onChange={e => setConfirmPw(e.target.value)} placeholder="••••••••" className="h-11 rounded-xl" />
                    </div>
                  </div>
                  <Button onClick={handleChangePassword} disabled={pwStatus === "saving"}
                    variant="outline" className="mt-4 rounded-xl h-10 border-primary text-primary hover:bg-primary hover:text-white">
                    {pwStatus === "saving" ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Updating…</> : "Update Password"}
                  </Button>
                </div>
              </div>
            )}

            {/* ── Notifications Tab ── */}
            {tab === "notifications" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-serif text-xl font-bold mb-1">Notification Preferences</h2>
                  <p className="text-muted-foreground text-sm">Choose what and how you want to be notified</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">What to notify</p>
                  {([
                    { key: "bookingUpdates", label: "Booking Updates",    desc: "Confirmations, reminders, and changes" },
                    { key: "offers",          label: "Offers & Deals",     desc: "Exclusive discounts and cashback" },
                    { key: "wallet",          label: "Wallet Activity",    desc: "Credits, debits, and rewards" },
                    { key: "reviews",         label: "Review Requests",    desc: "After each completed drive" },
                    { key: "newsletter",      label: "Newsletter",         desc: "Monthly updates and luxury car news" },
                  ] as const).map(item => (
                    <div key={item.key} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                      <div>
                        <p className="font-medium text-sm">{item.label}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                      <Switch checked={notifs[item.key]} onCheckedChange={() => toggle(item.key)} />
                    </div>
                  ))}
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">How to notify</p>
                  {([
                    { key: "email",     label: "Email",     desc: "Receive notifications via email" },
                    { key: "sms",       label: "SMS",        desc: "Text messages to your registered number" },
                    { key: "whatsapp",  label: "WhatsApp",   desc: "Messages via WhatsApp" },
                    { key: "push",      label: "Push Notifications", desc: "Browser / app notifications" },
                  ] as const).map(item => (
                    <div key={item.key} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                      <div>
                        <p className="font-medium text-sm">{item.label}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                      <Switch checked={notifs[item.key]} onCheckedChange={() => toggle(item.key)} />
                    </div>
                  ))}
                </div>
                <Button className="bg-primary text-primary-foreground rounded-xl h-10 px-6">Save Preferences</Button>
              </div>
            )}

            {/* ── Privacy & Security Tab ── */}
            {tab === "privacy" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-serif text-xl font-bold mb-1">Privacy & Security</h2>
                  <p className="text-muted-foreground text-sm">Control your privacy and security settings</p>
                </div>

                {/* Security toggles */}
                <div className="space-y-1">
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">Security</p>
                  {([
                    { key: "twoFactor",    label: "Two-Factor Authentication", desc: "Extra layer of protection via OTP" },
                    { key: "loginAlerts",  label: "Login Alerts",              desc: "Get notified of new device logins" },
                    { key: "dataSharing",  label: "Data Analytics Sharing",    desc: "Help us improve with anonymous data" },
                    { key: "publicProfile",label: "Public Profile",             desc: "Make your profile visible to others" },
                  ] as const).map(item => (
                    <div key={item.key} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                      <div>
                        <p className="font-medium text-sm">{item.label}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                      <Switch checked={privacy[item.key]} onCheckedChange={() => togglePrivacy(item.key)} />
                    </div>
                  ))}
                </div>

                {/* Active Sessions / Login Activity */}
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">Active Sessions</p>
                  <div className="space-y-3">
                    {sessionsLoading ? (
                      Array.from({ length: 2 }).map((_, i) => (
                        <div key={i} className="h-16 rounded-xl bg-muted/40 animate-pulse" />
                      ))
                    ) : sessions.map(session => (
                      <div key={session.id} className="flex items-center justify-between p-4 border border-border rounded-xl hover:border-primary transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center shrink-0">
                            <Monitor className="w-5 h-5 text-muted-foreground" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-medium text-sm">{session.device}</p>
                              {session.current && (
                                <span className="px-1.5 py-0.5 text-[10px] font-bold bg-green-100 text-green-700 rounded">Current</span>
                              )}
                            </div>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <MapPin className="w-3 h-3" /> {session.location} · {session.ip}
                            </div>
                            <p className="text-xs text-muted-foreground">
                              {session.current ? "Active now" : `Last active ${new Date(session.lastActive).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}`}
                            </p>
                          </div>
                        </div>
                        {!session.current && (
                          <button className="text-destructive text-xs font-semibold hover:underline flex items-center gap-1">
                            <Trash2 className="w-3 h-3" /> Revoke
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" onClick={handleLogout}
                    className="mt-4 text-destructive border-destructive/30 hover:bg-destructive hover:text-white rounded-xl h-10">
                    Sign Out All Devices
                  </Button>
                </div>
              </div>
            )}

            {/* ── Payment Methods Tab ── */}
            {tab === "payment" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-serif text-xl font-bold mb-1">Payment Methods</h2>
                  <p className="text-muted-foreground text-sm">Manage your saved payment methods</p>
                </div>
                <div className="space-y-3">
                  {[
                    { type: "Visa", last4: "4242", bank: "HDFC Bank", expiry: "12/26", icon: "💳" },
                    { type: "Mastercard", last4: "5555", bank: "ICICI Bank", expiry: "08/25", icon: "💳" },
                    { type: "UPI", last4: "", bank: "rahul@paytm", expiry: "", icon: "📱" },
                  ].map((card, i) => (
                    <div key={i} className="flex items-center justify-between p-4 border border-border rounded-xl hover:border-primary transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center text-xl shrink-0">{card.icon}</div>
                        <div>
                          <p className="font-medium text-sm">{card.type}{card.last4 && ` •••• ${card.last4}`}</p>
                          <p className="text-xs text-muted-foreground">{card.bank}{card.expiry && ` · Exp ${card.expiry}`}</p>
                        </div>
                      </div>
                      <button className="text-destructive text-xs font-semibold hover:underline">Remove</button>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-xl h-10">
                  + Add Payment Method
                </Button>
              </div>
            )}

            {/* ── Preferences Tab ── */}
            {tab === "preferences" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-serif text-xl font-bold mb-1">Preferences</h2>
                  <p className="text-muted-foreground text-sm">Customize your Luxora experience</p>
                </div>
                <div className="space-y-1">
                  {([
                    { label: "Language", sub: "English (India)", type: "select", opts: ["English (India)", "Hindi", "Tamil", "Telugu"] },
                    { label: "Currency", sub: "INR (₹)", type: "select", opts: ["INR (₹)", "USD ($)", "EUR (€)"] },
                    { label: "Distance Unit", sub: "Kilometres", type: "select", opts: ["Kilometres", "Miles"] },
                  ]).map((pref, i) => (
                    <div key={i} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                      <div>
                        <p className="font-medium text-sm">{pref.label}</p>
                        <p className="text-xs text-muted-foreground">{pref.sub}</p>
                      </div>
                      <select className="border border-border rounded-lg px-2 py-1.5 text-sm bg-background focus:outline-none focus:ring-1 focus:ring-primary">
                        {pref.opts.map(o => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-5">
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4">Danger Zone</p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button variant="outline" className="border-destructive/30 text-destructive hover:bg-destructive hover:text-white rounded-xl h-10 text-sm">
                      <Trash2 className="w-4 h-4 mr-2" /> Delete Account
                    </Button>
                    <Button variant="outline" onClick={handleLogout}
                      className="border-border text-foreground hover:bg-muted rounded-xl h-10 text-sm">
                      <LogOut className="w-4 h-4 mr-2" /> Sign Out
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
