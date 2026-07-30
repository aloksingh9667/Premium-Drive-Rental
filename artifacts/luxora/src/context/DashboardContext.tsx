import React, { createContext, useContext, useCallback, useState } from "react";
import { useQueryClient, useQuery, useMutation } from "@tanstack/react-query";
import {
  useGetUserProfile,
  useUpdateUserProfile,
  useGetUserStats,
  getGetUserProfileQueryKey,
  getGetUserStatsQueryKey,
} from "@workspace/api-client-react";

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
  profileLoading: boolean;
  updateProfile: (data: Partial<ProfileData>) => Promise<void>;
  emergencyContacts: EmergencyContact[];
  addEmergencyContact: (c: Omit<EmergencyContact, "id">) => Promise<void>;
  removeEmergencyContact: (id: number) => Promise<void>;
  updateEmergencyContact: (id: number, data: Partial<EmergencyContact>) => Promise<void>;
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
  email: "johndoe@luxoracars.com",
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

// ── API helpers ──────────────────────────────────────────────────────────────

const API_BASE = "/api";

async function apiFetch(path: string, init?: RequestInit) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...init?.headers },
    ...init,
  });
  if (!res.ok) throw new Error(`API ${init?.method ?? "GET"} ${path} failed: ${res.status}`);
  if (res.status === 204) return null;
  return res.json();
}

// ── Context Provider ─────────────────────────────────────────────────────────

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();

  // ── Profile ──────────────────────────────────────────────────────────────
  const { data: profileData, isLoading: profileLoading } = useGetUserProfile();
  const updateProfileMutation = useUpdateUserProfile();

  const profile: ProfileData = {
    name: (profileData as any)?.name ?? DEFAULT_PROFILE.name,
    email: (profileData as any)?.email ?? DEFAULT_PROFILE.email,
    phone: (profileData as any)?.phone ?? DEFAULT_PROFILE.phone,
    dob: (profileData as any)?.dateOfBirth ?? DEFAULT_PROFILE.dob,
    license: (profileData as any)?.drivingLicense ?? DEFAULT_PROFILE.license,
    licenseExpiry: (profileData as any)?.licenseExpiry ?? DEFAULT_PROFILE.licenseExpiry,
    address: (profileData as any)?.address ?? DEFAULT_PROFILE.address,
    city: (profileData as any)?.city ?? DEFAULT_PROFILE.city,
    avatar: (profileData as any)?.avatar ?? DEFAULT_PROFILE.avatar,
  };

  const updateProfile = useCallback(
    async (data: Partial<ProfileData>) => {
      await updateProfileMutation.mutateAsync({
        data: {
          name: data.name,
          phone: data.phone,
          dateOfBirth: data.dob,
          drivingLicense: data.license,
          licenseExpiry: data.licenseExpiry,
          address: data.address,
          avatar: data.avatar,
        },
      });
      queryClient.invalidateQueries({ queryKey: getGetUserProfileQueryKey() });
    },
    [updateProfileMutation, queryClient]
  );

  // ── Stats (wallet + loyalty) ─────────────────────────────────────────────
  const { data: stats } = useGetUserStats();
  const walletBalance = (stats as any)?.walletBalance ?? 12450;
  const loyaltyPoints = (stats as any)?.loyaltyPoints ?? 2340;

  // We keep a local "add to wallet" that triggers the API + re-fetches stats
  const addToWallet = useCallback(
    (amount: number) => {
      apiFetch("/wallet/topup", {
        method: "POST",
        body: JSON.stringify({ amount, description: "Wallet top-up" }),
      }).then(() => {
        queryClient.invalidateQueries({ queryKey: getGetUserStatsQueryKey() });
        queryClient.invalidateQueries({ queryKey: ["wallet"] });
      });
    },
    [queryClient]
  );

  // ── Emergency contacts ───────────────────────────────────────────────────
  const { data: ecData = [], refetch: refetchContacts } = useQuery({
    queryKey: ["emergency-contacts"],
    queryFn: () => apiFetch("/user/emergency-contacts"),
    staleTime: 30_000,
  });

  const emergencyContacts: EmergencyContact[] = (ecData as any[]).map((c) => ({
    id: c.id,
    name: c.name,
    relation: c.relation ?? "",
    phone: c.phone,
    isPrimary: !!c.isPrimary,
  }));

  const addEmergencyContact = useCallback(
    async (c: Omit<EmergencyContact, "id">) => {
      await apiFetch("/user/emergency-contacts", {
        method: "POST",
        body: JSON.stringify(c),
      });
      refetchContacts();
    },
    [refetchContacts]
  );

  const removeEmergencyContact = useCallback(
    async (id: number) => {
      await apiFetch(`/user/emergency-contacts/${id}`, { method: "DELETE" });
      refetchContacts();
    },
    [refetchContacts]
  );

  const updateEmergencyContact = useCallback(
    async (id: number, data: Partial<EmergencyContact>) => {
      await apiFetch(`/user/emergency-contacts/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data),
      });
      refetchContacts();
    },
    [refetchContacts]
  );

  // ── Documents ────────────────────────────────────────────────────────────
  const [docs, setDocs] = useState<DocStatus[]>(DEFAULT_DOCS);

  const uploadDoc = useCallback((key: string, fileName: string) => {
    setDocs((p) => p.map((d) => (d.key === key ? { ...d, status: "pending", fileName } : d)));
  }, []);

  // ── Notifications ────────────────────────────────────────────────────────
  const [unreadNotifications, setUnreadNotifications] = useState(3);
  const decrementNotif = useCallback(() => {
    setUnreadNotifications((n) => Math.max(0, n - 1));
  }, []);

  return (
    <DashboardContext.Provider
      value={{
        profile,
        profileLoading,
        updateProfile,
        emergencyContacts,
        addEmergencyContact,
        removeEmergencyContact,
        updateEmergencyContact,
        docs,
        uploadDoc,
        walletBalance,
        addToWallet,
        loyaltyPoints,
        unreadNotifications,
        decrementNotif,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error("useDashboard must be used within DashboardProvider");
  return ctx;
}
