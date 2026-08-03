import { useState, useEffect, useCallback } from "react";

const API = "/api";

async function adminFetch(path: string, init?: RequestInit) {
  const res = await fetch(`${API}${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json", ...init?.headers },
    ...init,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `Request failed: ${res.status}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

export { adminFetch };

// ─── Dashboard stats ──────────────────────────────────────────────────────────
export function useAdminData() {
  const [stats, setStats] = useState({ totalBookings: 0, totalRevenue: 0, totalCars: 0, totalCustomers: 0, confirmedBookings: 0, pendingBookings: 0, cancelledBookings: 0, completedBookings: 0, availableCars: 0, bookedCars: 0, totalReviews: 0, avgRating: 0 });
  const [recentBookings, setRecentBookings] = useState<any[]>([]);
  const [recentCustomers, setRecentCustomers] = useState<any[]>([]);
  const [topVehicles, setTopVehicles] = useState<any[]>([]);
  const [bookingStatus, setBookingStatus] = useState<any[]>([]);
  const [revenueByCategory, setRevenueByCategory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [s, rb, rc, tv, bs, rbc] = await Promise.all([
          adminFetch("/admin/stats"),
          adminFetch("/admin/recent-bookings"),
          adminFetch("/admin/recent-customers"),
          adminFetch("/admin/top-vehicles"),
          adminFetch("/admin/booking-status"),
          adminFetch("/admin/revenue-by-category"),
        ]);
        setStats(s);
        setRecentBookings(rb);
        setRecentCustomers(rc);
        setTopVehicles(tv);
        setBookingStatus(bs);
        setRevenueByCategory(rbc);
      } catch (e) {
        console.error("Admin data error:", e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return { stats, loading, recentBookings, recentCustomers, topVehicles, bookingStatus, revenueByCategory };
}

// ─── Generic paged list hook ──────────────────────────────────────────────────
export function useAdminList<T = any>(endpoint: string, params?: Record<string, string>) {
  const [data, setData] = useState<T[]>([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [extra, setExtra] = useState<Record<string, any>>({});

  const load = useCallback(async (p = 1, extraParams?: Record<string, string>) => {
    setLoading(true);
    try {
      const q = new URLSearchParams({ page: String(p), ...params, ...extraParams });
      const res = await adminFetch(`${endpoint}?${q}`);
      setData(res.data ?? res);
      setTotal(res.total ?? (res.data ?? res).length);
      setPages(res.pages ?? 1);
      setPage(p);
      const { data: _, ...rest } = res;
      setExtra(rest);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [endpoint, JSON.stringify(params)]);

  useEffect(() => { load(1); }, [load]);

  return { data, total, pages, page, loading, extra, load, setPage: (p: number) => load(p) };
}
