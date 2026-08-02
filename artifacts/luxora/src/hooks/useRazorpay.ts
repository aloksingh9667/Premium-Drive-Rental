import { useCallback } from "react";

declare global {
  interface Window {
    Razorpay: any;
  }
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) { resolve(true); return; }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

const API_BASE = "/api";

async function apiFetch(path: string, init?: RequestInit) {
  const res = await fetch(`${API_BASE}${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json", ...init?.headers },
    ...init,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `Request failed: ${res.status}`);
  }
  return res.json();
}

interface RazorpayOptions {
  amount: number; // in INR (not paise)
  purpose: "booking" | "wallet_topup";
  description?: string;
  prefillName?: string;
  prefillEmail?: string;
  prefillContact?: string;
  onSuccess: (data: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => void;
  onFailure?: (err: any) => void;
}

export function useRazorpay() {
  const openCheckout = useCallback(async (options: RazorpayOptions) => {
    const loaded = await loadRazorpayScript();
    if (!loaded) {
      options.onFailure?.(new Error("Failed to load Razorpay"));
      return;
    }

    // Create order on backend
    let orderData: { orderId: string; amount: number; currency: string; keyId: string };
    try {
      orderData = await apiFetch("/payment/create-order", {
        method: "POST",
        body: JSON.stringify({ amount: options.amount, purpose: options.purpose }),
      });
    } catch (err) {
      options.onFailure?.(err);
      return;
    }

    const rzp = new window.Razorpay({
      key: orderData.keyId,
      amount: orderData.amount,
      currency: orderData.currency,
      order_id: orderData.orderId,
      name: "Luxora Premium Self Drive",
      description: options.description ?? "Payment",
      image: "https://i.imgur.com/n5tjHFD.png",
      prefill: {
        name: options.prefillName ?? "",
        email: options.prefillEmail ?? "",
        contact: options.prefillContact ?? "",
      },
      theme: { color: "#b8975a" },
      handler: (response: any) => {
        options.onSuccess({
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature: response.razorpay_signature,
        });
      },
      modal: {
        ondismiss: () => options.onFailure?.(new Error("Payment cancelled")),
      },
    });
    rzp.open();
  }, []);

  const verifyPayment = useCallback(async (params: {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
    amount: number;
    purpose: string;
  }) => {
    return apiFetch("/payment/verify", { method: "POST", body: JSON.stringify(params) });
  }, []);

  return { openCheckout, verifyPayment };
}
