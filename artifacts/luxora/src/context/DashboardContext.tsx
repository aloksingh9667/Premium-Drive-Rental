import React, { createContext, useContext, useState, useCallback } from "react";

export interface ProfileData {
  name: string;
  email: string;
  phone: string;
  dob: string;
  license: string;
  licenseExpiry: string;
  address: string;
  city: string;
  avatar: string;
}

export interface EmergencyContact {
  id: number;
  name: string;
  relation: string;
  phone: string;
  isPrimary: boolean;
}

export interface DocStatus {
  key: string;
  label: string;
  status: "verified" | "pending" | "not_uploaded";
  fileName?: string;
}

interface DashboardContextValue {
  profile: ProfileData;
  updateProfile: (data: Partial<ProfileData>) => void;
  emergencyContacts: EmergencyContact[];
  addEmergencyContact: (c: Omit<EmergencyContact, "id">) => void;
  removeEmergencyContact: (id: number) => void;
  updateEmergencyContact: (id: number, data: Partial<EmergencyContact>) => void;
  docs: DocStatus[];
  uploadDoc: (key: string, fileName: string) => void;
  walletBalance: number;
  addToWallet: (amount: number) => void;
  loyaltyPoints: number;
  unreadNotifications: number;
  decrementNotif: () => void;
}

const DashboardContext = createContext<DashboardContextValue | null>(null);

const DEFAULT_PROFILE: ProfileData = {
  name: "John Doe",
  email: "johndoe@example.com",
  phone: "+91 98765 43210",
  dob: "15 Jan 1990",
  license: "DL-1420110012345",
  licenseExpiry: "14 May 2030",
  address: "123, Luxury Enclave, Bandra West, Mumbai, Maharashtra 400050",
  city: "Mumbai",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John&backgroundColor=c0aede",
};

const DEFAULT_DOCS: DocStatus[] = [
  { key: "driving_license", label: "Driving License", status: "verified" },
  { key: "aadhaar", label: "Aadhaar Card", status: "verified" },
  { key: "pan", label: "PAN Card", status: "verified" },
  { key: "address_proof", label: "Address Proof", status: "pending" },
];

const DEFAULT_CONTACTS: EmergencyContact[] = [
  { id: 1, name: "Robert Doe", relation: "Father", phone: "+91 98765 12345", isPrimary: true },
  { id: 2, name: "Emily Doe", relation: "Spouse", phone: "+91 98765 67890", isPrimary: false },
];

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<ProfileData>(DEFAULT_PROFILE);
  const [emergencyContacts, setEmergencyContacts] = useState<EmergencyContact[]>(DEFAULT_CONTACTS);
  const [docs, setDocs] = useState<DocStatus[]>(DEFAULT_DOCS);
  const [walletBalance, setWalletBalance] = useState(12450);
  const [loyaltyPoints] = useState(2340);
  const [unreadNotifications, setUnreadNotifications] = useState(3);

  const updateProfile = useCallback((data: Partial<ProfileData>) => {
    setProfile(p => ({ ...p, ...data }));
  }, []);

  const addEmergencyContact = useCallback((c: Omit<EmergencyContact, "id">) => {
    setEmergencyContacts(p => [...p, { ...c, id: Date.now() }]);
  }, []);

  const removeEmergencyContact = useCallback((id: number) => {
    setEmergencyContacts(p => p.filter(c => c.id !== id));
  }, []);

  const updateEmergencyContact = useCallback((id: number, data: Partial<EmergencyContact>) => {
    setEmergencyContacts(p => p.map(c => c.id === id ? { ...c, ...data } : c));
  }, []);

  const uploadDoc = useCallback((key: string, fileName: string) => {
    setDocs(p => p.map(d => d.key === key ? { ...d, status: "pending", fileName } : d));
  }, []);

  const addToWallet = useCallback((amount: number) => {
    setWalletBalance(p => p + amount);
  }, []);

  const decrementNotif = useCallback(() => {
    setUnreadNotifications(p => Math.max(0, p - 1));
  }, []);

  return (
    <DashboardContext.Provider value={{
      profile, updateProfile,
      emergencyContacts, addEmergencyContact, removeEmergencyContact, updateEmergencyContact,
      docs, uploadDoc,
      walletBalance, addToWallet,
      loyaltyPoints,
      unreadNotifications, decrementNotif,
    }}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error("useDashboard must be used within DashboardProvider");
  return ctx;
}
