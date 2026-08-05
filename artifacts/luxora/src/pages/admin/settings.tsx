import { useState, useEffect } from "react";
import { Settings, Globe, Calendar, CreditCard, Mail, Bell, Shield, Save, ChevronRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { adminFetch } from "@/hooks/useAdminData";

const SECTIONS = [
  { key: "general",       label: "General Settings",      icon: Settings },
  { key: "site",          label: "Site Settings",          icon: Globe },
  { key: "booking",       label: "Booking Settings",       icon: Calendar },
  { key: "payment",       label: "Payment Settings",       icon: CreditCard },
  { key: "email",         label: "Email Settings",         icon: Mail },
  { key: "notifications", label: "Notification Settings",  icon: Bell },
  { key: "security",      label: "Security Settings",      icon: Shield },
];

function Toggle({ value, onChange }: { value: boolean; onChange: () => void }) {
  return (
    <button onClick={onChange}
      className={`relative w-12 h-6 rounded-full transition-colors shrink-0 ${value ? "bg-primary" : "bg-gray-200"}`}>
      <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${value ? "translate-x-7" : "translate-x-1"}`} />
    </button>
  );
}

export default function AdminSettings() {
  const { toast } = useToast();
  const [activeSection, setActiveSection] = useState("general");
  const [saving, setSaving] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const [general, setGeneral] = useState({
    siteName: "Luxora Car Rentals",
    tagline: "Luxury on Every Journey",
    adminEmail: "admin@luxora.in",
    adminPhone: "+91 98765 43210",
    currency: "INR",
    language: "English",
    timezone: "Asia/Kolkata",
    dateFormat: "DD MMM YYYY",
    timeFormat: "12 Hour",
    itemsPerPage: "10",
    maintenanceMode: false,
  });

  const [site, setSite] = useState({
    logoUrl: "",
    faviconUrl: "",
    address: "123 Luxury Street, Mumbai, India",
    supportEmail: "support@luxoracars.com",
    supportPhone: "+91 98765 43210",
    facebookUrl: "",
    instagramUrl: "",
    twitterUrl: "",
    linkedinUrl: "",
    metaTitle: "Luxora — Premium Self Drive",
    metaDescription: "Rent luxury cars at affordable prices. Porsche, BMW, Tesla and more.",
  });

  const [booking, setBooking] = useState({
    minBookingDays: "1",
    maxBookingDays: "30",
    advanceBookingDays: "60",
    cancellationHours: "24",
    autoConfirm: true,
    requireKYC: false,
    maxActiveBookings: "3",
  });

  const [payment, setPayment] = useState({
    razorpayEnabled: true,
    walletEnabled: true,
    securityDeposit: "5000",
    lateFee: "500",
    gstPercent: "18",
    refundDays: "7",
    autoRefund: false,
  });

  const [email, setEmail] = useState({
    smtpHost: "smtp.gmail.com",
    smtpPort: "587",
    smtpUser: "noreply@luxoracars.com",
    fromName: "Luxora Car Rentals",
    enableWelcomeEmail: true,
    enableBookingConfirmation: true,
    enablePaymentReceipt: true,
    enableCancellationEmail: true,
  });

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: false,
    newBookingAlert: true,
    cancellationAlert: true,
    paymentAlert: true,
    reviewAlert: false,
    lowFleetAlert: true,
    lowFleetThreshold: "5",
  });

  const [security, setSecurity] = useState({
    twoFactorAuth: false,
    sessionTimeout: "30",
    maxLoginAttempts: "5",
    passwordMinLength: "8",
    ipWhitelist: "",
  });

  // Load settings from API on mount — restores ALL sections
  useEffect(() => {
    adminFetch("/admin/settings")
      .then((s: any) => {
        if (!s) return;
        // General
        setGeneral(p => ({
          ...p,
          siteName:        s.siteName        ?? p.siteName,
          tagline:         s.tagline         ?? p.tagline,
          adminEmail:      s.siteEmail       ?? p.adminEmail,
          adminPhone:      s.sitePhone       ?? p.adminPhone,
          currency:        s.currency        ?? p.currency,
          language:        s.language        ?? p.language,
          timezone:        s.timezone        ?? p.timezone,
          dateFormat:      s.dateFormat      ?? p.dateFormat,
          timeFormat:      s.timeFormat      ?? p.timeFormat,
          itemsPerPage:    s.itemsPerPage    ?? p.itemsPerPage,
          maintenanceMode: s.maintenanceMode ?? p.maintenanceMode,
        }));
        // Site
        setSite(p => ({
          ...p,
          logoUrl:         s.logoUrl         ?? p.logoUrl,
          faviconUrl:      s.faviconUrl      ?? p.faviconUrl,
          address:         s.address         ?? p.address,
          supportEmail:    s.supportEmail    ?? p.supportEmail,
          supportPhone:    s.supportPhone    ?? p.supportPhone,
          facebookUrl:     s.facebookUrl     ?? p.facebookUrl,
          instagramUrl:    s.instagramUrl    ?? p.instagramUrl,
          twitterUrl:      s.twitterUrl      ?? p.twitterUrl,
          linkedinUrl:     s.linkedinUrl     ?? p.linkedinUrl,
          metaTitle:       s.metaTitle       ?? p.metaTitle,
          metaDescription: s.metaDescription ?? p.metaDescription,
        }));
        // Booking
        setBooking(p => ({
          ...p,
          minBookingDays:     String(s.bookingMinDays       ?? p.minBookingDays),
          maxBookingDays:     String(s.bookingMaxDays       ?? p.maxBookingDays),
          advanceBookingDays: String(s.advanceBookingDays   ?? p.advanceBookingDays),
          cancellationHours:  String(s.cancellationHours    ?? p.cancellationHours),
          autoConfirm:        s.autoConfirmBookings         ?? p.autoConfirm,
          requireKYC:         s.requireKYC                  ?? p.requireKYC,
          maxActiveBookings:  String(s.maxActiveBookings    ?? p.maxActiveBookings),
        }));
        // Payment
        setPayment(p => ({
          ...p,
          razorpayEnabled: s.razorpayEnabled ?? p.razorpayEnabled,
          walletEnabled:   s.walletEnabled   ?? p.walletEnabled,
          autoRefund:      s.autoRefund      ?? p.autoRefund,
          securityDeposit: String(s.securityDeposit ?? p.securityDeposit),
          lateFee:         String(s.lateFee         ?? p.lateFee),
          gstPercent:      String(s.gstPercent      ?? p.gstPercent),
          refundDays:      String(s.refundDays      ?? p.refundDays),
        }));
        // Email
        setEmail(p => ({
          ...p,
          smtpHost:                 s.smtpHost                 ?? p.smtpHost,
          smtpPort:                 s.smtpPort                 ?? p.smtpPort,
          smtpUser:                 s.smtpUser                 ?? p.smtpUser,
          fromName:                 s.fromName                 ?? p.fromName,
          enableWelcomeEmail:       s.enableWelcomeEmail       ?? p.enableWelcomeEmail,
          enableBookingConfirmation: s.enableBookingConfirmation ?? p.enableBookingConfirmation,
          enablePaymentReceipt:     s.enablePaymentReceipt     ?? p.enablePaymentReceipt,
          enableCancellationEmail:  s.enableCancellationEmail  ?? p.enableCancellationEmail,
        }));
        // Notifications
        setNotifications(p => ({
          ...p,
          emailNotifications: s.emailNotifications ?? p.emailNotifications,
          smsNotifications:   s.smsNotifications   ?? p.smsNotifications,
          pushNotifications:  s.pushNotifications  ?? p.pushNotifications,
          newBookingAlert:    s.newBookingAlert     ?? p.newBookingAlert,
          cancellationAlert:  s.cancellationAlert   ?? p.cancellationAlert,
          paymentAlert:       s.paymentAlert        ?? p.paymentAlert,
          reviewAlert:        s.reviewAlert         ?? p.reviewAlert,
          lowFleetAlert:      s.lowFleetAlert       ?? p.lowFleetAlert,
          lowFleetThreshold:  String(s.lowFleetThreshold ?? p.lowFleetThreshold),
        }));
        // Security
        setSecurity(p => ({
          ...p,
          twoFactorAuth:    s.twoFactorAuth    ?? p.twoFactorAuth,
          sessionTimeout:   String(s.sessionTimeout   ?? p.sessionTimeout),
          maxLoginAttempts: String(s.maxLoginAttempts ?? p.maxLoginAttempts),
          passwordMinLength: String(s.passwordMinLength ?? p.passwordMinLength),
          ipWhitelist:      s.ipWhitelist      ?? p.ipWhitelist,
        }));
      })
      .catch(console.error)
      .finally(() => setLoaded(true));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload: Record<string, any> = {};
      if (activeSection === "general") {
        Object.assign(payload, {
          siteName: general.siteName,
          siteEmail: general.adminEmail,
          sitePhone: general.adminPhone,
          currency: general.currency,
          maintenanceMode: general.maintenanceMode,
        });
      } else if (activeSection === "site") {
        Object.assign(payload, { ...site });
      } else if (activeSection === "booking") {
        Object.assign(payload, {
          bookingMinDays: Number(booking.minBookingDays),
          bookingMaxDays: Number(booking.maxBookingDays),
          cancellationHours: Number(booking.cancellationHours),
          autoConfirmBookings: booking.autoConfirm,
          maxActiveBookings: Number(booking.maxActiveBookings),
        });
      } else if (activeSection === "payment") {
        Object.assign(payload, {
          razorpayEnabled: payment.razorpayEnabled,
          walletEnabled:   payment.walletEnabled,
          autoRefund:      payment.autoRefund,
          securityDeposit: Number(payment.securityDeposit),
          lateFee:         Number(payment.lateFee),
          gstPercent:      Number(payment.gstPercent),
          refundDays:      Number(payment.refundDays),
        });
      } else if (activeSection === "email") {
        Object.assign(payload, { ...email });
      } else if (activeSection === "notifications") {
        Object.assign(payload, {
          emailNotifications: notifications.emailNotifications,
          smsNotifications:   notifications.smsNotifications,
          pushNotifications:  notifications.pushNotifications,
          newBookingAlert:    notifications.newBookingAlert,
          cancellationAlert:  notifications.cancellationAlert,
          paymentAlert:       notifications.paymentAlert,
          reviewAlert:        notifications.reviewAlert,
          lowFleetAlert:      notifications.lowFleetAlert,
          lowFleetThreshold:  Number(notifications.lowFleetThreshold),
        });
      } else if (activeSection === "security") {
        Object.assign(payload, { ...security });
      }
      await adminFetch("/admin/settings", {
        method: "PATCH",
        body: JSON.stringify(payload),
      });
      toast({ title: "✅ Settings saved successfully!" });
    } catch (e: any) {
      toast({ title: "Failed to save", description: e.message, variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const renderGeneral = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide">General Settings</h3>
        <div className="grid grid-cols-2 gap-4">
          {([
            { label: "Site Name",    key: "siteName",    placeholder: "Luxora Car Rentals" },
            { label: "Tagline",      key: "tagline",     placeholder: "Luxury on Every Journey" },
            { label: "Admin Email",  key: "adminEmail",  placeholder: "admin@..." },
            { label: "Admin Phone",  key: "adminPhone",  placeholder: "+91..." },
          ] as const).map(({ label, key, placeholder }) => (
            <div key={key} className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">{label}</label>
              <Input placeholder={placeholder} value={general[key]} onChange={e => setGeneral(p => ({ ...p, [key]: e.target.value }))} className="h-10" />
            </div>
          ))}
          {([
            { label: "Default Currency", key: "currency",    options: ["INR", "USD", "EUR", "GBP"] },
            { label: "Language",         key: "language",    options: ["English", "Hindi", "Tamil", "Telugu"] },
            { label: "Timezone",         key: "timezone",    options: ["Asia/Kolkata", "Asia/Dubai", "UTC", "America/New_York"] },
            { label: "Date Format",      key: "dateFormat",  options: ["DD MMM YYYY", "MM/DD/YYYY", "YYYY-MM-DD"] },
            { label: "Time Format",      key: "timeFormat",  options: ["12 Hour", "24 Hour"] },
            { label: "Items Per Page",   key: "itemsPerPage",options: ["10", "20", "50", "100"] },
          ] as const).map(({ label, key, options }) => (
            <div key={key} className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">{label}</label>
              <select className="w-full h-10 border border-input rounded-md px-3 text-sm bg-background" value={general[key] as string} onChange={e => setGeneral(p => ({ ...p, [key]: e.target.value }))}>
                {options.map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-gray-100 pt-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide">Maintenance Mode</h3>
        <div className="flex items-center justify-between p-4 bg-orange-50 border border-orange-200 rounded-xl">
          <div>
            <p className="font-medium text-gray-800">Enable Maintenance Mode</p>
            <p className="text-sm text-gray-500">Visitors will see a maintenance page</p>
          </div>
          <Toggle value={general.maintenanceMode} onChange={() => setGeneral(p => ({ ...p, maintenanceMode: !p.maintenanceMode }))} />
        </div>
      </div>
    </div>
  );

  const renderSite = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide">Branding</h3>
        <div className="grid grid-cols-2 gap-4">
          {([
            { label: "Logo URL",     key: "logoUrl",     placeholder: "https://..." },
            { label: "Favicon URL",  key: "faviconUrl",  placeholder: "https://..." },
          ] as const).map(({ label, key, placeholder }) => (
            <div key={key} className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">{label}</label>
              <Input placeholder={placeholder} value={site[key]} onChange={e => setSite(p => ({ ...p, [key]: e.target.value }))} className="h-10" />
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-gray-100 pt-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide">Contact Info</h3>
        <div className="grid grid-cols-2 gap-4">
          {([
            { label: "Address",         key: "address",       placeholder: "123 Main St, Mumbai" },
            { label: "Support Email",   key: "supportEmail",  placeholder: "support@luxoracars.com" },
            { label: "Support Phone",   key: "supportPhone",  placeholder: "+91 98765 43210" },
          ] as const).map(({ label, key, placeholder }) => (
            <div key={key} className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">{label}</label>
              <Input placeholder={placeholder} value={site[key]} onChange={e => setSite(p => ({ ...p, [key]: e.target.value }))} className="h-10" />
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-gray-100 pt-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide">Social Media</h3>
        <div className="grid grid-cols-2 gap-4">
          {([
            { label: "Facebook",  key: "facebookUrl",  placeholder: "https://facebook.com/luxora" },
            { label: "Instagram", key: "instagramUrl", placeholder: "https://instagram.com/luxora" },
            { label: "Twitter/X", key: "twitterUrl",   placeholder: "https://x.com/luxora" },
            { label: "LinkedIn",  key: "linkedinUrl",  placeholder: "https://linkedin.com/luxora" },
          ] as const).map(({ label, key, placeholder }) => (
            <div key={key} className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">{label}</label>
              <Input placeholder={placeholder} value={site[key]} onChange={e => setSite(p => ({ ...p, [key]: e.target.value }))} className="h-10" />
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-gray-100 pt-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide">SEO</h3>
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Meta Title</label>
            <Input placeholder="Luxora — Premium Self Drive" value={site.metaTitle} onChange={e => setSite(p => ({ ...p, metaTitle: e.target.value }))} className="h-10" />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Meta Description</label>
            <textarea rows={3} value={site.metaDescription} onChange={e => setSite(p => ({ ...p, metaDescription: e.target.value }))}
              className="w-full border border-input rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none" />
          </div>
        </div>
      </div>
    </div>
  );

  const renderBooking = () => (
    <div className="space-y-5">
      <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Booking Settings</h3>
      <div className="grid grid-cols-2 gap-4">
        {([
          { label: "Min Booking Days",         key: "minBookingDays" },
          { label: "Max Booking Days",         key: "maxBookingDays" },
          { label: "Advance Booking (days)",   key: "advanceBookingDays" },
          { label: "Free Cancellation (hours)",key: "cancellationHours" },
          { label: "Max Active Bookings",      key: "maxActiveBookings" },
        ] as const).map(({ label, key }) => (
          <div key={key} className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">{label}</label>
            <Input type="number" value={booking[key] as string} onChange={e => setBooking(p => ({ ...p, [key]: e.target.value }))} className="h-10" />
          </div>
        ))}
      </div>
      {([
        { label: "Auto-confirm bookings",      key: "autoConfirm", desc: "Automatically confirm bookings without manual approval" },
        { label: "Require KYC verification",   key: "requireKYC",  desc: "Customers must complete KYC before booking" },
      ] as const).map(({ label, key, desc }) => (
        <div key={key} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
          <div><p className="font-medium text-gray-800">{label}</p><p className="text-sm text-gray-500">{desc}</p></div>
          <Toggle value={booking[key] as boolean} onChange={() => setBooking(p => ({ ...p, [key]: !p[key] }))} />
        </div>
      ))}
    </div>
  );

  const renderPayment = () => (
    <div className="space-y-5">
      <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Payment Settings</h3>
      <div className="grid grid-cols-2 gap-4">
        {([
          { label: "Security Deposit (₹)", key: "securityDeposit", placeholder: "5000" },
          { label: "Late Return Fee (₹)",  key: "lateFee",         placeholder: "500"  },
          { label: "GST (%)",              key: "gstPercent",      placeholder: "18"   },
          { label: "Refund Processing (days)", key: "refundDays",  placeholder: "7"    },
        ] as const).map(({ label, key, placeholder }) => (
          <div key={key} className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">{label}</label>
            <Input type="number" placeholder={placeholder} value={payment[key] as string} onChange={e => setPayment(p => ({ ...p, [key]: e.target.value }))} className="h-10" />
          </div>
        ))}
      </div>
      {([
        { label: "Razorpay Payments",  key: "razorpayEnabled", desc: "Accept online payments via Razorpay", color: "bg-blue-50 border-blue-200" },
        { label: "Wallet Payments",    key: "walletEnabled",   desc: "Allow customers to pay using Luxora wallet balance", color: "bg-green-50 border-green-200" },
        { label: "Auto Refund",        key: "autoRefund",      desc: "Automatically process refunds for cancelled bookings", color: "bg-purple-50 border-purple-200" },
      ] as const).map(({ label, key, desc, color }) => (
        <div key={key} className={`flex items-center justify-between p-4 rounded-xl border ${color}`}>
          <div><p className="font-medium text-gray-800">{label}</p><p className="text-sm text-gray-500">{desc}</p></div>
          <Toggle value={payment[key] as boolean} onChange={() => setPayment(p => ({ ...p, [key]: !p[key] }))} />
        </div>
      ))}
    </div>
  );

  const renderEmail = () => (
    <div className="space-y-5">
      <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">SMTP Configuration</h3>
      <div className="grid grid-cols-2 gap-4">
        {([
          { label: "SMTP Host",      key: "smtpHost" },
          { label: "SMTP Port",      key: "smtpPort" },
          { label: "SMTP Username",  key: "smtpUser" },
          { label: "From Name",      key: "fromName" },
        ] as const).map(({ label, key }) => (
          <div key={key} className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">{label}</label>
            <Input value={email[key]} onChange={e => setEmail(p => ({ ...p, [key]: e.target.value }))} className="h-10" />
          </div>
        ))}
      </div>
      <div className="border-t border-gray-100 pt-5">
        <p className="text-sm font-semibold text-gray-700 mb-3">Automated Emails</p>
        <div className="space-y-3">
          {([
            { label: "Welcome Email",          key: "enableWelcomeEmail" },
            { label: "Booking Confirmation",   key: "enableBookingConfirmation" },
            { label: "Payment Receipt",        key: "enablePaymentReceipt" },
            { label: "Cancellation Notice",    key: "enableCancellationEmail" },
          ] as const).map(({ label, key }) => (
            <div key={key} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <p className="font-medium text-gray-800 text-sm">{label}</p>
              <Toggle value={email[key] as boolean} onChange={() => setEmail(p => ({ ...p, [key]: !p[key] }))} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderNotifications = () => (
    <div className="space-y-5">
      <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Notification Channels</h3>
      <div className="space-y-3">
        {([
          { label: "Email Notifications",  key: "emailNotifications", desc: "Send notifications via email", color: "bg-blue-50 border-blue-200" },
          { label: "SMS Notifications",    key: "smsNotifications",   desc: "Send notifications via SMS",   color: "bg-green-50 border-green-200" },
          { label: "Push Notifications",   key: "pushNotifications",  desc: "Browser / app push alerts",    color: "bg-purple-50 border-purple-200" },
        ] as const).map(({ label, key, desc, color }) => (
          <div key={key} className={`flex items-center justify-between p-4 rounded-xl border ${color}`}>
            <div><p className="font-medium text-gray-800">{label}</p><p className="text-sm text-gray-500">{desc}</p></div>
            <Toggle value={notifications[key] as boolean} onChange={() => setNotifications(p => ({ ...p, [key]: !p[key] }))} />
          </div>
        ))}
      </div>
      <div className="border-t border-gray-100 pt-5">
        <p className="text-sm font-semibold text-gray-700 mb-3">Alert Types</p>
        <div className="space-y-3">
          {([
            { label: "New Booking Alert",        key: "newBookingAlert" },
            { label: "Cancellation Alert",       key: "cancellationAlert" },
            { label: "Payment Received Alert",   key: "paymentAlert" },
            { label: "New Review Alert",         key: "reviewAlert" },
            { label: "Low Fleet Alert",          key: "lowFleetAlert" },
          ] as const).map(({ label, key }) => (
            <div key={key} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <p className="font-medium text-gray-800 text-sm">{label}</p>
              <Toggle value={notifications[key] as boolean} onChange={() => setNotifications(p => ({ ...p, [key]: !p[key] }))} />
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-gray-100 pt-5">
        <p className="text-sm font-semibold text-gray-700 mb-3">Fleet Threshold</p>
        <div className="space-y-1.5 max-w-xs">
          <label className="text-sm font-medium text-gray-700">Alert when available cars fall below</label>
          <Input type="number" value={notifications.lowFleetThreshold} onChange={e => setNotifications(p => ({ ...p, lowFleetThreshold: e.target.value }))} className="h-10" />
        </div>
      </div>
    </div>
  );

  const renderSecurity = () => (
    <div className="space-y-5">
      <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Security Settings</h3>
      <div className="grid grid-cols-2 gap-4">
        {([
          { label: "Session Timeout (minutes)", key: "sessionTimeout" },
          { label: "Max Login Attempts",        key: "maxLoginAttempts" },
          { label: "Min Password Length",       key: "passwordMinLength" },
        ] as const).map(({ label, key }) => (
          <div key={key} className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">{label}</label>
            <Input type="number" value={security[key]} onChange={e => setSecurity(p => ({ ...p, [key]: e.target.value }))} className="h-10" />
          </div>
        ))}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-gray-700">IP Whitelist (comma-separated)</label>
          <Input placeholder="192.168.1.1, 10.0.0.1" value={security.ipWhitelist} onChange={e => setSecurity(p => ({ ...p, ipWhitelist: e.target.value }))} className="h-10" />
        </div>
      </div>
      <div className="flex items-center justify-between p-4 bg-blue-50 border border-blue-200 rounded-xl">
        <div>
          <p className="font-medium text-gray-800">Two-Factor Authentication</p>
          <p className="text-sm text-gray-500">Require 2FA for all admin logins</p>
        </div>
        <Toggle value={security.twoFactorAuth} onChange={() => setSecurity(p => ({ ...p, twoFactorAuth: !p.twoFactorAuth }))} />
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case "general":       return renderGeneral();
      case "site":          return renderSite();
      case "booking":       return renderBooking();
      case "payment":       return renderPayment();
      case "email":         return renderEmail();
      case "notifications": return renderNotifications();
      case "security":      return renderSecurity();
      default:              return null;
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-serif text-2xl lg:text-3xl font-bold text-gray-900">Settings</h1>
        <nav className="text-xs text-gray-400 mt-1"><a href="/admin" className="hover:text-primary">Home</a> › Settings</nav>
      </div>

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
            <Button onClick={handleSave} disabled={saving || !loaded} className="bg-primary hover:bg-accent text-primary-foreground rounded-xl gap-2">
              {saving ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving…</> : <><Save className="w-4 h-4" /> Save Changes</>}
            </Button>
          </div>
          <div className="p-5">{loaded ? renderContent() : <div className="flex items-center justify-center h-48"><Loader2 className="w-6 h-6 animate-spin text-primary/40" /></div>}</div>
        </div>
      </div>
    </div>
  );
}
