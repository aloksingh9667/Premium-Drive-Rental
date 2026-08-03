import { useState } from "react";
import { Settings, Globe, Calendar, CreditCard, Mail, Bell, Shield, Save, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { adminFetch } from "@/hooks/useAdminData";

const SECTIONS = [
  { key: "general", label: "General Settings", icon: Settings },
  { key: "site", label: "Site Settings", icon: Globe },
  { key: "booking", label: "Booking Settings", icon: Calendar },
  { key: "payment", label: "Payment Settings", icon: CreditCard },
  { key: "email", label: "Email Settings", icon: Mail },
  { key: "notifications", label: "Notification Settings", icon: Bell },
  { key: "security", label: "Security Settings", icon: Shield },
];

export default function AdminSettings() {
  const { toast } = useToast();
  const [activeSection, setActiveSection] = useState("general");
  const [saving, setSaving] = useState(false);

  const [general, setGeneral] = useState({
    siteName: "Luxora Car Rentals",
    tagline: "Luxury on Every Journey",
    adminEmail: "admin@luxoracars.com",
    adminPhone: "+91 98765 43210",
    currency: "INR",
    language: "English",
    timezone: "Asia/Kolkata",
    dateFormat: "DD MMM YYYY",
    timeFormat: "12 Hour",
    itemsPerPage: "10",
    maintenanceMode: false,
  });

  const [booking, setBooking] = useState({
    minBookingDays: "1",
    maxBookingDays: "30",
    advanceBookingDays: "60",
    cancellationHours: "24",
    autoConfirm: true,
    requireKYC: false,
  });

  const [email, setEmail] = useState({
    smtpHost: "smtp.gmail.com",
    smtpPort: "587",
    smtpUser: "noreply@luxoracars.com",
    fromName: "Luxora Car Rentals",
    enableWelcomeEmail: true,
    enableBookingConfirmation: true,
    enablePaymentReceipt: true,
  });

  const [security, setSecurity] = useState({
    twoFactorAuth: false,
    sessionTimeout: "30",
    maxLoginAttempts: "5",
    passwordMinLength: "8",
    ipWhitelist: "",
  });

  const handleSave = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 800));
    setSaving(false);
    toast({ title: "Settings saved successfully!" });
  };

  const renderGeneral = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide">General Settings</h3>
        <div className="grid grid-cols-2 gap-4">
          {[{ label: "Site Name", key: "siteName", placeholder: "Luxora Car Rentals" }, { label: "Tagline", key: "tagline", placeholder: "Luxury on Every Journey" }, { label: "Admin Email", key: "adminEmail", placeholder: "admin@..." }, { label: "Admin Phone", key: "adminPhone", placeholder: "+91..." }].map(({ label, key, placeholder }) => (
            <div key={key} className="space-y-1.5"><label className="text-sm font-medium text-gray-700">{label}</label>
              <Input placeholder={placeholder} value={(general as any)[key]} onChange={e => setGeneral(p => ({ ...p, [key]: e.target.value }))} className="h-10" /></div>
          ))}
          {[{ label: "Default Currency", key: "currency", options: ["INR", "USD", "EUR", "GBP"] }, { label: "Language", key: "language", options: ["English", "Hindi", "Tamil", "Telugu"] }, { label: "Timezone", key: "timezone", options: ["Asia/Kolkata", "Asia/Dubai", "UTC", "America/New_York"] }, { label: "Date Format", key: "dateFormat", options: ["DD MMM YYYY", "MM/DD/YYYY", "YYYY-MM-DD"] }, { label: "Time Format", key: "timeFormat", options: ["12 Hour", "24 Hour"] }, { label: "Items Per Page", key: "itemsPerPage", options: ["10", "20", "50", "100"] }].map(({ label, key, options }) => (
            <div key={key} className="space-y-1.5"><label className="text-sm font-medium text-gray-700">{label}</label>
              <select className="w-full h-10 border border-input rounded-md px-3 text-sm bg-background" value={(general as any)[key]} onChange={e => setGeneral(p => ({ ...p, [key]: e.target.value }))}>
                {options.map(o => <option key={o}>{o}</option>)}
              </select></div>
          ))}
        </div>
      </div>
      <div className="border-t border-gray-100 pt-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide">Maintenance Mode</h3>
        <div className="flex items-center justify-between p-4 bg-orange-50 border border-orange-200 rounded-xl">
          <div><p className="font-medium text-gray-800">Enable Maintenance Mode</p>
            <p className="text-sm text-gray-500">Put your site in maintenance mode — visitors will see a maintenance page</p></div>
          <button onClick={() => setGeneral(p => ({ ...p, maintenanceMode: !p.maintenanceMode }))}
            className={`relative w-12 h-6 rounded-full transition-colors ${general.maintenanceMode ? "bg-orange-500" : "bg-gray-200"}`}>
            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${general.maintenanceMode ? "translate-x-7" : "translate-x-1"}`} />
          </button>
        </div>
      </div>
    </div>
  );

  const renderBooking = () => (
    <div className="space-y-5">
      <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Booking Settings</h3>
      <div className="grid grid-cols-2 gap-4">
        {[
          { label: "Min Booking Days", key: "minBookingDays" }, { label: "Max Booking Days", key: "maxBookingDays" },
          { label: "Advance Booking (days)", key: "advanceBookingDays" }, { label: "Free Cancellation (hours)", key: "cancellationHours" },
        ].map(({ label, key }) => (
          <div key={key} className="space-y-1.5"><label className="text-sm font-medium text-gray-700">{label}</label>
            <Input type="number" value={(booking as any)[key]} onChange={e => setBooking(p => ({ ...p, [key]: e.target.value }))} className="h-10" /></div>
        ))}
      </div>
      {[{ label: "Auto-confirm bookings", key: "autoConfirm", desc: "Automatically confirm bookings without manual approval" }, { label: "Require KYC verification", key: "requireKYC", desc: "Customers must complete KYC before booking" }].map(({ label, key, desc }) => (
        <div key={key} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
          <div><p className="font-medium text-gray-800">{label}</p><p className="text-sm text-gray-500">{desc}</p></div>
          <button onClick={() => setBooking(p => ({ ...p, [key]: !(p as any)[key] }))}
            className={`relative w-12 h-6 rounded-full transition-colors ${(booking as any)[key] ? "bg-primary" : "bg-gray-200"}`}>
            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${(booking as any)[key] ? "translate-x-7" : "translate-x-1"}`} />
          </button>
        </div>
      ))}
    </div>
  );

  const renderEmail = () => (
    <div className="space-y-5">
      <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Email Settings</h3>
      <div className="grid grid-cols-2 gap-4">
        {[{ label: "SMTP Host", key: "smtpHost" }, { label: "SMTP Port", key: "smtpPort" }, { label: "SMTP Username", key: "smtpUser" }, { label: "From Name", key: "fromName" }].map(({ label, key }) => (
          <div key={key} className="space-y-1.5"><label className="text-sm font-medium text-gray-700">{label}</label>
            <Input value={(email as any)[key]} onChange={e => setEmail(p => ({ ...p, [key]: e.target.value }))} className="h-10" /></div>
        ))}
      </div>
      <div className="space-y-3">
        <p className="text-sm font-semibold text-gray-700">Email Notifications</p>
        {[{ label: "Welcome Email", key: "enableWelcomeEmail" }, { label: "Booking Confirmation", key: "enableBookingConfirmation" }, { label: "Payment Receipt", key: "enablePaymentReceipt" }].map(({ label, key }) => (
          <div key={key} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
            <p className="font-medium text-gray-800 text-sm">{label}</p>
            <button onClick={() => setEmail(p => ({ ...p, [key]: !(p as any)[key] }))}
              className={`relative w-10 h-5 rounded-full transition-colors ${(email as any)[key] ? "bg-primary" : "bg-gray-200"}`}>
              <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${(email as any)[key] ? "translate-x-5" : "translate-x-0.5"}`} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSecurity = () => (
    <div className="space-y-5">
      <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Security Settings</h3>
      <div className="grid grid-cols-2 gap-4">
        {[{ label: "Session Timeout (minutes)", key: "sessionTimeout" }, { label: "Max Login Attempts", key: "maxLoginAttempts" }, { label: "Min Password Length", key: "passwordMinLength" }].map(({ label, key }) => (
          <div key={key} className="space-y-1.5"><label className="text-sm font-medium text-gray-700">{label}</label>
            <Input type="number" value={(security as any)[key]} onChange={e => setSecurity(p => ({ ...p, [key]: e.target.value }))} className="h-10" /></div>
        ))}
        <div className="space-y-1.5"><label className="text-sm font-medium text-gray-700">IP Whitelist (comma-separated)</label>
          <Input placeholder="192.168.1.1, 10.0.0.1" value={security.ipWhitelist} onChange={e => setSecurity(p => ({ ...p, ipWhitelist: e.target.value }))} className="h-10" /></div>
      </div>
      <div className="flex items-center justify-between p-4 bg-blue-50 border border-blue-200 rounded-xl">
        <div><p className="font-medium text-gray-800">Two-Factor Authentication</p>
          <p className="text-sm text-gray-500">Require 2FA for all admin logins</p></div>
        <button onClick={() => setSecurity(p => ({ ...p, twoFactorAuth: !p.twoFactorAuth }))}
          className={`relative w-12 h-6 rounded-full transition-colors ${security.twoFactorAuth ? "bg-primary" : "bg-gray-200"}`}>
          <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${security.twoFactorAuth ? "translate-x-7" : "translate-x-1"}`} />
        </button>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case "general": return renderGeneral();
      case "booking": return renderBooking();
      case "email": return renderEmail();
      case "security": return renderSecurity();
      default: return <div className="flex flex-col items-center justify-center h-48 text-gray-400"><Settings className="w-10 h-10 mb-3 opacity-40" /><p>Settings for {SECTIONS.find(s => s.key === activeSection)?.label} coming soon</p></div>;
    }
  };

  return (
    <div className="space-y-5">
      <div><h1 className="font-serif text-2xl lg:text-3xl font-bold text-gray-900">Settings</h1>
        <nav className="text-xs text-gray-400 mt-1"><a href="/admin" className="hover:text-primary">Home</a> › Settings</nav></div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100"><p className="text-sm font-semibold text-gray-700">Settings Menu</p></div>
          <div className="p-2 space-y-0.5">
            {SECTIONS.map(({ key, label, icon: Icon }) => (
              <button key={key} onClick={() => setActiveSection(key)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left ${activeSection === key ? "bg-primary/10 text-primary" : "text-gray-600 hover:bg-gray-50"}`}>
                <Icon className={`w-4 h-4 shrink-0 ${activeSection === key ? "text-primary" : "text-gray-400"}`} />
                {label}
                {activeSection === key && <ChevronRight className="w-3.5 h-3.5 ml-auto text-primary/60" />}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-gray-800">{SECTIONS.find(s => s.key === activeSection)?.label}</h2>
              <p className="text-xs text-gray-400 mt-0.5">Update your {activeSection} settings and preferences</p>
            </div>
            <Button onClick={handleSave} disabled={saving} className="bg-primary hover:bg-accent text-primary-foreground rounded-xl gap-2">
              <Save className="w-4 h-4" /> {saving ? "Saving…" : "Save Changes"}
            </Button>
          </div>
          <div className="p-5">{renderContent()}</div>
        </div>
      </div>
    </div>
  );
}
