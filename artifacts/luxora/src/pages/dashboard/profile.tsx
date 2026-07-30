import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import {
  CheckCircle2,
  Download,
  ShieldCheck,
  ShieldAlert,
  Lock,
  Smartphone,
  Phone,
  MessageSquare,
  HelpCircle,
  Edit2,
  Save,
  X,
  Upload,
  Trash2,
  Plus,
  Camera,
  BadgeCheck,
  Clock,
  Eye,
} from "lucide-react";
import { useGetUserStats } from "@workspace/api-client-react";
import { useDashboard } from "@/context/DashboardContext";

function VerifiedBadge({ status }: { status: "verified" | "pending" | "not_uploaded" }) {
  if (status === "verified") return (
    <p className="text-xs text-green-600 flex items-center gap-1 mt-0.5 font-medium">
      <CheckCircle2 className="w-3 h-3" /> Verified
    </p>
  );
  if (status === "pending") return (
    <p className="text-xs text-amber-600 flex items-center gap-1 mt-0.5 font-medium">
      <Clock className="w-3 h-3" /> Under Review
    </p>
  );
  return (
    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
      <ShieldAlert className="w-3 h-3" /> Not Uploaded
    </p>
  );
}

export default function ProfilePage() {
  const { data: stats } = useGetUserStats();
  const {
    profile, updateProfile,
    emergencyContacts, addEmergencyContact, removeEmergencyContact,
    docs, uploadDoc,
  } = useDashboard();

  const displayStats = {
    totalBookings: stats?.totalBookings ?? 12,
    totalDrives: 18,
    walletBalance: stats?.walletBalance ?? 12450,
    loyaltyPoints: stats?.loyaltyPoints ?? 2340,
  };

  // Edit mode state
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState({ ...profile });
  const [saved, setSaved] = useState(false);

  const handleEdit = () => { setDraft({ ...profile }); setIsEditing(true); };
  const handleCancel = () => { setIsEditing(false); };
  const handleSave = () => {
    updateProfile(draft);
    setIsEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  // Emergency contact modal
  const [showAddContact, setShowAddContact] = useState(false);
  const [newContact, setNewContact] = useState({ name: "", relation: "", phone: "", isPrimary: false });
  const [editContactId, setEditContactId] = useState<number | null>(null);
  const [editContact, setEditContact] = useState({ name: "", relation: "", phone: "" });

  const handleAddContact = () => {
    if (!newContact.name || !newContact.phone) return;
    addEmergencyContact({ ...newContact });
    setNewContact({ name: "", relation: "", phone: "", isPrimary: false });
    setShowAddContact(false);
  };

  const handleEditContact = (id: number) => {
    const c = emergencyContacts.find(c => c.id === id);
    if (c) { setEditContactId(id); setEditContact({ name: c.name, relation: c.relation, phone: c.phone }); }
  };

  const handleSaveContact = () => {
    if (editContactId) { removeEmergencyContact(editContactId); addEmergencyContact({ ...editContact, isPrimary: emergencyContacts.find(c => c.id === editContactId)?.isPrimary ?? false }); }
    setEditContactId(null);
  };

  // Avatar upload
  const avatarRef = useRef<HTMLInputElement>(null);
  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      updateProfile({ avatar: url });
    }
  };

  // Doc upload
  const docInputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const handleDocUpload = (key: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) uploadDoc(key, file.name);
  };

  const profileCompletion = (() => {
    let score = 0;
    if (profile.name) score += 20;
    if (profile.email) score += 15;
    if (profile.phone) score += 15;
    if (profile.dob) score += 10;
    if (profile.address) score += 10;
    if (docs.some(d => d.key === "driving_license" && d.status === "verified")) score += 15;
    if (emergencyContacts.length > 0) score += 15;
    return score;
  })();

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-20">

      {/* Hero Banner */}
      <div className="relative rounded-2xl overflow-hidden bg-secondary text-white p-7 md:p-10 shadow-md">
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10" />
        <div className="absolute inset-0 z-0 opacity-40">
          <img src="https://images.unsplash.com/photo-1614200187524-dc4b892acf16?q=80&w=1200&auto=format&fit=crop"
            alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="relative z-20 flex flex-col sm:flex-row items-start sm:items-center gap-5">
          {/* Avatar with upload */}
          <div className="relative shrink-0">
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl overflow-hidden border-4 border-white/20 shadow-xl">
              <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover" />
            </div>
            <button
              onClick={() => avatarRef.current?.click()}
              className="absolute -bottom-1 -right-1 w-7 h-7 bg-primary rounded-lg flex items-center justify-center shadow-md hover:bg-accent transition-colors"
            >
              <Camera className="w-3.5 h-3.5 text-primary-foreground" />
            </button>
            <input ref={avatarRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
          </div>
          <div className="flex-1">
            <p className="text-primary font-medium tracking-widest text-xs uppercase mb-1">Profile Overview</p>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-serif text-2xl md:text-4xl font-bold">Welcome back, {profile.name.split(" ")[0]}! 👋</h1>
              <BadgeCheck className="w-6 h-6 text-blue-400 fill-blue-400/20 mt-1" />
            </div>
            <p className="text-white/60 text-sm mt-1">Manage your personal information, documents and security settings.</p>
          </div>
          {saved && (
            <div className="shrink-0 flex items-center gap-2 bg-green-500/20 border border-green-500/40 rounded-xl px-4 py-2 text-green-400 text-sm font-semibold">
              <CheckCircle2 className="w-4 h-4" /> Profile saved!
            </div>
          )}
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Bookings", value: displayStats.totalBookings, href: "/bookings" },
          { label: "Total Drives", value: displayStats.totalDrives, href: "/my-drive" },
          { label: "Wallet Balance", value: `₹${displayStats.walletBalance.toLocaleString()}`, href: "/wallet" },
          { label: "Loyalty Points", value: displayStats.loyaltyPoints.toLocaleString(), href: "/wallet" },
        ].map((stat, i) => (
          <Link key={i} href={stat.href}
            className="bg-white rounded-xl p-5 border border-border shadow-sm flex flex-col items-center justify-center text-center hover:border-primary transition-colors group">
            <span className="text-muted-foreground text-xs font-medium mb-1">{stat.label}</span>
            <span className="font-mono text-2xl font-bold text-foreground group-hover:text-primary transition-colors">{stat.value}</span>
          </Link>
        ))}
      </div>

      {/* Main 3 Column Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* LEFT — Personal Info */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 border border-border shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-serif font-bold text-lg">Personal Information</h3>
              {!isEditing ? (
                <Button variant="outline" size="sm" onClick={handleEdit}
                  className="text-primary border-primary hover:bg-primary hover:text-white h-8 px-3 text-xs">
                  <Edit2 className="w-3.5 h-3.5 mr-1.5" /> Edit
                </Button>
              ) : (
                <div className="flex gap-2">
                  <Button size="sm" onClick={handleSave}
                    className="bg-primary text-primary-foreground hover:bg-accent h-8 px-3 text-xs">
                    <Save className="w-3.5 h-3.5 mr-1.5" /> Save
                  </Button>
                  <Button size="sm" variant="outline" onClick={handleCancel} className="h-8 px-3 text-xs">
                    <X className="w-3.5 h-3.5" />
                  </Button>
                </div>
              )}
            </div>

            <div className="space-y-4">
              {[
                { label: "Full Name", key: "name" as const, value: profile.name },
                { label: "Email Address", key: "email" as const, value: profile.email },
                { label: "Phone Number", key: "phone" as const, value: profile.phone },
                { label: "Date of Birth", key: "dob" as const, value: profile.dob },
              ].map(f => (
                <div key={f.key}>
                  <p className="text-xs text-muted-foreground mb-1 font-medium">{f.label}</p>
                  {isEditing ? (
                    <Input
                      value={draft[f.key]}
                      onChange={e => setDraft(p => ({ ...p, [f.key]: e.target.value }))}
                      className="h-9 rounded-lg text-sm"
                    />
                  ) : (
                    <p className="font-medium text-sm text-foreground">{f.value}</p>
                  )}
                </div>
              ))}

              <div className="pt-3 border-t border-border space-y-4">
                {[
                  { label: "Driving License", key: "license" as const, value: profile.license },
                  { label: "License Expiry", key: "licenseExpiry" as const, value: profile.licenseExpiry },
                ].map(f => (
                  <div key={f.key}>
                    <p className="text-xs text-muted-foreground mb-1 font-medium">{f.label}</p>
                    {isEditing ? (
                      <Input
                        value={draft[f.key]}
                        onChange={e => setDraft(p => ({ ...p, [f.key]: e.target.value }))}
                        className="h-9 rounded-lg text-sm"
                      />
                    ) : (
                      <p className="font-medium text-sm text-foreground">{f.value}</p>
                    )}
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-border">
                <p className="text-xs text-muted-foreground mb-1 font-medium">Address</p>
                {isEditing ? (
                  <Input
                    value={draft.address}
                    onChange={e => setDraft(p => ({ ...p, address: e.target.value }))}
                    className="h-9 rounded-lg text-sm"
                  />
                ) : (
                  <p className="font-medium text-sm text-foreground leading-relaxed">{profile.address}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* MIDDLE — Verification + Documents */}
        <div className="space-y-6">
          {/* Verification */}
          <div className="bg-white rounded-xl p-6 border border-border shadow-sm">
            <h3 className="font-serif font-bold text-lg mb-4">Verification Status</h3>
            <div className="space-y-3">
              {[
                { label: "Email Verified", verified: true },
                { label: "Phone Verified", verified: true },
                { label: "Driving License Verified", verified: docs.find(d => d.key === "driving_license")?.status === "verified" },
                { label: "KYC Verified", verified: true },
              ].map((v, i) => (
                <div key={i} className={`flex items-center justify-between p-3 rounded-lg border ${v.verified ? "bg-green-50 border-green-100" : "bg-amber-50 border-amber-100"}`}>
                  <span className={`font-medium text-sm ${v.verified ? "text-green-900" : "text-amber-900"}`}>{v.label}</span>
                  {v.verified
                    ? <CheckCircle2 className="w-5 h-5 text-green-600" />
                    : <ShieldAlert className="w-5 h-5 text-amber-500" />
                  }
                </div>
              ))}
            </div>
          </div>

          {/* Documents */}
          <div className="bg-white rounded-xl p-6 border border-border shadow-sm">
            <h3 className="font-serif font-bold text-lg mb-4">Documents</h3>
            <div className="space-y-3">
              {docs.map((doc) => (
                <div key={doc.key} className="flex items-center justify-between p-3 border border-border rounded-xl hover:border-primary transition-colors group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors shrink-0">
                      <ShieldCheck className={`w-5 h-5 ${doc.status === "verified" ? "text-green-600" : doc.status === "pending" ? "text-amber-500" : "text-muted-foreground"}`} />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{doc.label}</p>
                      {doc.fileName && <p className="text-[10px] text-muted-foreground truncate max-w-[120px]">{doc.fileName}</p>}
                      <VerifiedBadge status={doc.status} />
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {doc.status === "verified" && (
                      <button className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-muted transition-colors">
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      onClick={() => docInputRefs.current[doc.key]?.click()}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-muted transition-colors"
                      title="Upload / Replace"
                    >
                      <Upload className="w-3.5 h-3.5" />
                    </button>
                    {doc.status !== "not_uploaded" && (
                      <button className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-muted transition-colors">
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <input
                      ref={el => { docInputRefs.current[doc.key] = el; }}
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      className="hidden"
                      onChange={e => handleDocUpload(doc.key, e)}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-3 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> Accepted: JPG, PNG, PDF · Max 5MB each
            </p>
          </div>
        </div>

        {/* RIGHT — Profile Completion + Security */}
        <div className="space-y-6">
          {/* Profile Completion */}
          <div className="bg-white rounded-xl p-6 border border-border shadow-sm flex flex-col items-center text-center">
            <h3 className="font-serif font-bold text-lg mb-5 self-start w-full text-left">Profile Completion</h3>
            <div className="relative w-28 h-28 mb-4">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none" stroke="#F3F4F6" strokeWidth="3" />
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none" stroke="hsl(var(--primary))" strokeWidth="3"
                  strokeDasharray={`${profileCompletion}, 100`} strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-mono text-2xl font-black text-foreground">{profileCompletion}%</span>
              </div>
            </div>
            <div className="w-full space-y-2.5 mb-5">
              {[
                { label: "Basic Details", done: !!profile.name && !!profile.email },
                { label: "Contact Info", done: !!profile.phone },
                { label: "Document Upload", done: docs.some(d => d.status === "verified") },
                { label: "Emergency Contact", done: emergencyContacts.length > 0 },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  {item.done
                    ? <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                    : <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
                  }
                  <span className={item.done ? "text-muted-foreground line-through text-xs" : "text-foreground text-xs font-medium"}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
            <Button onClick={handleEdit} className="w-full bg-primary text-primary-foreground hover:bg-accent text-sm h-10">
              Complete Profile
            </Button>
          </div>

          {/* Security */}
          <div className="bg-white rounded-xl p-6 border border-border shadow-sm">
            <h3 className="font-serif font-bold text-lg mb-4">Account Security</h3>
            <div className="space-y-3">
              {[
                { icon: Lock, label: "Password", sub: "Last changed 3 months ago", action: "Update", href: "/settings" },
                { icon: Smartphone, label: "Two-Factor Auth", sub: "Enabled", subColor: "text-green-600", action: "Manage", href: "/settings" },
                { icon: ShieldAlert, label: "Login Activity", sub: "3 active sessions", action: "View All", href: "/settings" },
              ].map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={i} className={`flex items-center justify-between ${i < 2 ? "border-b border-border pb-3" : ""}`}>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{s.label}</p>
                        <p className={`text-xs ${s.subColor || "text-muted-foreground"}`}>{s.sub}</p>
                      </div>
                    </div>
                    <Link href={s.href} className="text-primary text-xs font-semibold hover:text-accent transition-colors">
                      {s.action}
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Contacts */}
      <div className="bg-white rounded-xl p-6 border border-border shadow-sm">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-serif font-bold text-lg">Emergency Contacts</h3>
          <Button variant="outline" onClick={() => setShowAddContact(true)}
            className="text-primary border-primary hover:bg-primary hover:text-white text-sm h-9">
            <Plus className="w-4 h-4 mr-1.5" /> Add Contact
          </Button>
        </div>

        {/* Add contact form */}
        {showAddContact && (
          <div className="mb-5 p-4 bg-primary/5 border border-primary/20 rounded-xl">
            <p className="font-semibold text-sm text-foreground mb-3">Add New Emergency Contact</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
              <Input placeholder="Full Name *" value={newContact.name} onChange={e => setNewContact(p => ({ ...p, name: e.target.value }))} className="h-10 rounded-xl text-sm" />
              <Input placeholder="Relation (e.g. Father)" value={newContact.relation} onChange={e => setNewContact(p => ({ ...p, relation: e.target.value }))} className="h-10 rounded-xl text-sm" />
              <Input placeholder="Phone Number *" value={newContact.phone} onChange={e => setNewContact(p => ({ ...p, phone: e.target.value }))} className="h-10 rounded-xl text-sm" />
            </div>
            <div className="flex gap-2">
              <Button size="sm" onClick={handleAddContact} className="bg-primary text-primary-foreground rounded-xl h-9 px-5">Add</Button>
              <Button size="sm" variant="outline" onClick={() => setShowAddContact(false)} className="rounded-xl h-9">Cancel</Button>
            </div>
          </div>
        )}

        {emergencyContacts.length === 0 ? (
          <div className="text-center py-8 border border-dashed border-border rounded-xl">
            <Phone className="w-8 h-8 text-muted-foreground/30 mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">No emergency contacts yet.</p>
            <button onClick={() => setShowAddContact(true)} className="text-primary text-sm font-semibold mt-2 hover:underline">Add one now</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {emergencyContacts.map(c => (
              <div key={c.id} className="p-4 border border-border rounded-xl bg-muted/20 hover:border-primary transition-colors">
                {editContactId === c.id ? (
                  <div className="space-y-2">
                    <div className="grid grid-cols-3 gap-2">
                      <Input value={editContact.name} onChange={e => setEditContact(p => ({ ...p, name: e.target.value }))} placeholder="Name" className="h-9 rounded-lg text-sm" />
                      <Input value={editContact.relation} onChange={e => setEditContact(p => ({ ...p, relation: e.target.value }))} placeholder="Relation" className="h-9 rounded-lg text-sm" />
                      <Input value={editContact.phone} onChange={e => setEditContact(p => ({ ...p, phone: e.target.value }))} placeholder="Phone" className="h-9 rounded-lg text-sm" />
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" onClick={handleSaveContact} className="bg-primary text-primary-foreground rounded-lg h-8 px-4 text-xs">Save</Button>
                      <Button size="sm" variant="outline" onClick={() => setEditContactId(null)} className="rounded-lg h-8 text-xs">Cancel</Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <h4 className="font-semibold text-sm">{c.name}</h4>
                        {c.isPrimary && <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-primary/10 text-primary uppercase">Primary</span>}
                      </div>
                      <p className="text-xs text-muted-foreground">{c.relation} · {c.phone}</p>
                    </div>
                    <div className="flex gap-1">
                      <a href={`tel:${c.phone}`} className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-muted transition-colors">
                        <Phone className="w-3.5 h-3.5" />
                      </a>
                      <button onClick={() => handleEditContact(c.id)} className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-muted transition-colors">
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => removeEmergencyContact(c.id)} className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Support Banner */}
      <div className="bg-secondary rounded-xl p-5 text-white flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
            <HelpCircle className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h4 className="font-serif font-bold text-base">Need help with your profile?</h4>
            <p className="text-white/60 text-sm">Our support team is available 24/7 to assist you.</p>
          </div>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <Link href="/support" className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors">
            <MessageSquare className="w-4 h-4" /> Live Chat
          </Link>
          <a href="tel:18001234567" className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary hover:bg-accent text-primary-foreground text-sm font-medium transition-colors">
            <Phone className="w-4 h-4" /> Call Support
          </a>
        </div>
      </div>
    </div>
  );
}
