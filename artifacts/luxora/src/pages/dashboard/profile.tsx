import { useQuery } from '@tanstack/react-query';
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  CheckCircle2, 
  MapPin, 
  Calendar as CalendarIcon, 
  Download, 
  ShieldCheck, 
  ShieldAlert, 
  Lock,
  Smartphone,
  Phone,
  MessageSquare,
  HelpCircle
} from "lucide-react";
import { useGetUserProfile, useGetUserStats, useListUserDocuments } from "@workspace/api-client-react";

export default function ProfilePage() {
  // Use API hooks to fetch data
  const { data: profile, isLoading: isProfileLoading } = useGetUserProfile();
  const { data: stats, isLoading: isStatsLoading } = useGetUserStats();
  const { data: documents, isLoading: isDocsLoading } = useListUserDocuments();

  // Create fallback data if API is not fully hooked up
  const displayProfile = profile || {
    name: "John Doe",
    email: "johndoe@example.com",
    phone: "+91 98765 43210",
    dateOfBirth: "15 May 1990",
    drivingLicense: "DL-1420110012345",
    licenseExpiry: "14 May 2030",
    address: "123, Luxury Enclave, Bandra West, Mumbai, Maharashtra 400050",
    isVerified: true,
    emailVerified: true,
    phoneVerified: true,
    kycVerified: true,
    profileCompletion: 85
  };

  const displayStats = stats || {
    totalBookings: 12,
    totalDrives: 18,
    walletBalance: 12450,
    loyaltyPoints: 2340
  };

  const displayDocs = documents || [
    { type: "Driving License", label: "Driving License", status: "Verified" },
    { type: "Aadhaar Card", label: "Aadhaar Card", status: "Verified" },
    { type: "PAN Card", label: "PAN Card", status: "Verified" },
    { type: "Address Proof", label: "Address Proof", status: "Verified" }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-20">
      
      {/* Hero Banner */}
      <div className="relative rounded-2xl overflow-hidden bg-secondary text-white p-8 md:p-12 shadow-md">
        {/* Background dark gradient / image overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent z-10"></div>
        <div className="absolute inset-0 right-0 w-2/3 ml-auto z-0 opacity-50">
          {/* Use a luxury car background */}
          <img 
            src="https://images.unsplash.com/photo-1614200187524-dc4b892acf16?q=80&w=1200&auto=format&fit=crop" 
            alt="Porsche" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative z-20 max-w-xl">
          <p className="text-primary font-medium tracking-widest text-xs uppercase mb-2">Profile Overview</p>
          <h1 className="font-serif text-3xl md:text-5xl font-bold mb-4">Welcome back, {displayProfile.name.split(' ')[0]}! 👋</h1>
          <p className="text-muted-foreground text-lg">Manage your personal information, documents and security settings to ensure a seamless booking experience.</p>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Bookings", value: displayStats.totalBookings },
          { label: "Total Drives", value: displayStats.totalDrives },
          { label: "Wallet Balance", value: `₹${displayStats.walletBalance.toLocaleString()}` },
          { label: "Loyalty Points", value: displayStats.loyaltyPoints.toLocaleString() }
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-xl p-6 border border-border shadow-sm flex flex-col items-center justify-center text-center">
            <span className="text-muted-foreground text-sm font-medium mb-2">{stat.label}</span>
            <span className="font-mono text-3xl font-bold text-foreground">{stat.value}</span>
          </div>
        ))}
      </div>

      {/* Main 3 Column Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 border border-border shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-serif font-bold text-xl">Personal Information</h3>
              <Button variant="outline" size="sm" className="text-primary border-primary hover:bg-primary hover:text-white">Edit</Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Full Name</p>
                <p className="font-medium">{displayProfile.name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Email Address</p>
                <p className="font-medium">{displayProfile.email}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Phone Number</p>
                <p className="font-medium">{displayProfile.phone}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Date of Birth</p>
                <p className="font-medium">{displayProfile.dateOfBirth}</p>
              </div>
              <div className="pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground mb-1">Driving License</p>
                <p className="font-medium">{displayProfile.drivingLicense}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">License Expiry</p>
                <p className="font-medium text-destructive">{displayProfile.licenseExpiry}</p>
              </div>
              <div className="pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground mb-1">Address</p>
                <p className="font-medium leading-relaxed">{displayProfile.address}</p>
              </div>
            </div>
          </div>
        </div>

        {/* MIDDLE COLUMN */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 border border-border shadow-sm">
            <h3 className="font-serif font-bold text-xl mb-6">Verification Status</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-100">
                <span className="font-medium text-green-900">Email Verified</span>
                <CheckCircle2 className="w-5 h-5 text-success" />
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-100">
                <span className="font-medium text-green-900">Phone Verified</span>
                <CheckCircle2 className="w-5 h-5 text-success" />
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-100">
                <span className="font-medium text-green-900">Driving License Verified</span>
                <CheckCircle2 className="w-5 h-5 text-success" />
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-100">
                <span className="font-medium text-green-900">KYC Verified</span>
                <CheckCircle2 className="w-5 h-5 text-success" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-border shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-serif font-bold text-xl">Documents</h3>
            </div>
            <div className="space-y-3">
              {displayDocs.map((doc, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 border border-border rounded-lg hover:border-primary transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded bg-muted flex items-center justify-center text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{doc.label}</p>
                      <p className="text-xs text-success flex items-center gap-1 mt-0.5">
                        <CheckCircle2 className="w-3 h-3" /> {doc.status}
                      </p>
                    </div>
                  </div>
                  <button className="text-muted-foreground hover:text-primary p-2">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 border border-border shadow-sm flex flex-col items-center text-center">
            <h3 className="font-serif font-bold text-xl mb-6 self-start w-full text-left">Profile Completion</h3>
            
            {/* Donut Chart visual approximation */}
            <div className="relative w-32 h-32 mb-6">
              <svg className="w-full h-full" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#F3F4F6"
                  strokeWidth="3"
                />
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="hsl(var(--primary))"
                  strokeWidth="3"
                  strokeDasharray={`${displayProfile.profileCompletion}, 100`}
                  className="animate-in fade-in duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-mono text-2xl font-bold text-foreground">{displayProfile.profileCompletion}%</span>
              </div>
            </div>

            <div className="w-full space-y-3 mb-6">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-success" />
                <span className="text-foreground line-through text-muted-foreground">Basic Details</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-success" />
                <span className="text-foreground line-through text-muted-foreground">Contact Info</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-success" />
                <span className="text-foreground line-through text-muted-foreground">Document Upload</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-medium">
                <ShieldAlert className="w-4 h-4 text-primary" />
                <span className="text-foreground">Add Emergency Contact</span>
              </div>
            </div>

            <Button className="w-full bg-primary text-primary-foreground hover:bg-accent">Complete Now</Button>
          </div>

          <div className="bg-white rounded-xl p-6 border border-border shadow-sm">
            <h3 className="font-serif font-bold text-xl mb-6">Account Security</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Password</p>
                    <p className="text-xs text-muted-foreground">Last changed 3 months ago</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="text-primary h-8 px-2">Update</Button>
              </div>
              
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Two-Factor Authentication</p>
                    <p className="text-xs text-success font-medium">Enabled</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="text-primary h-8 px-2">Manage</Button>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                    <ShieldAlert className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Login Activity</p>
                    <p className="text-xs text-muted-foreground">3 active sessions</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="text-primary h-8 px-2">View All</Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Contacts Row */}
      <div className="bg-white rounded-xl p-6 border border-border shadow-sm mt-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-serif font-bold text-xl">Emergency Contacts</h3>
          <Button variant="outline" className="text-primary border-primary">Add New Contact</Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 border border-border rounded-xl flex justify-between items-center bg-muted/30">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-medium">Robert Doe</h4>
                <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-primary/10 text-primary uppercase">Primary</span>
              </div>
              <p className="text-sm text-muted-foreground">Father • +91 98765 12345</p>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary"><Phone className="w-4 h-4"/></Button>
            </div>
          </div>

          <div className="p-4 border border-border rounded-xl flex justify-between items-center bg-muted/30">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-medium">Emily Doe</h4>
              </div>
              <p className="text-sm text-muted-foreground">Spouse • +91 98765 67890</p>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary"><Phone className="w-4 h-4"/></Button>
            </div>
          </div>
        </div>
      </div>

      {/* Support Banner */}
      <div className="bg-secondary rounded-xl p-6 text-white flex flex-col md:flex-row items-center justify-between mt-6">
        <div className="flex items-center gap-4 mb-4 md:mb-0">
          <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
            <HelpCircle className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h4 className="font-serif font-bold text-lg">Need help with your profile?</h4>
            <p className="text-muted-foreground text-sm">Our support team is available 24/7 to assist you.</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button className="bg-white/10 hover:bg-white/20 text-white border-none">
            <MessageSquare className="w-4 h-4 mr-2" /> Live Chat
          </Button>
          <Button className="bg-primary hover:bg-accent text-primary-foreground border-none">
            <Phone className="w-4 h-4 mr-2" /> Call Support
          </Button>
        </div>
      </div>

    </div>
  );
}