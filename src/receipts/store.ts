import { useCallback, useEffect, useState } from "react";

// Everything is saved in this browser only. Nothing is sent to a server.

export type Item = { date: string; description: string; amount: number };
export type Payment = { id: string; number: string; date: string; amount: number; method: string };
export type Invoice = {
  id: string;
  number: string;
  date: string;
  customer: string;
  phone: string;
  items: Item[];
  deposit: number;
  notes: string;
  payments: Payment[];
};
export type Settings = {
  name: string;
  address: string;
  phone: string;
  rc: string;
  bankName: string;
  accountName: string;
  accountNumber: string;
  nextInvoice: number;
  nextReceipt: number;
};
export type Data = { version: 1; settings: Settings; invoices: Invoice[] };

export const PAYMENT_METHODS = ["Bank transfer", "Cash", "POS", "Mobile payment"];

const KEY = "safety-plus-receipts";

export const EMPTY: Data = {
  version: 1,
  settings: {
    name: "", address: "", phone: "", rc: "", bankName: "", accountName: "", accountNumber: "", nextInvoice: 1, nextReceipt: 1,
  },
  invoices: [],
};

export const isData = (value: unknown): value is Data => {
  const data = value as Data | null;
  return Boolean(
    data && data.version === 1 && data.settings && Array.isArray(data.invoices) &&
      data.invoices.every((i) => i.id && i.number && Array.isArray(i.items) && Array.isArray(i.payments)),
  );
};

const normalise = (data: Data): Data => ({ ...data, settings: { ...EMPTY.settings, ...data.settings } });

const load = (): Data => {
  const raw = localStorage.getItem(KEY);
  if (!raw) return EMPTY;
  try {
    const parsed = JSON.parse(raw);
    if (isData(parsed)) return normalise(parsed);
  } catch {
    // Handled below.
  }
  // Never overwrite records we cannot read.
  localStorage.setItem(`${KEY}-unreadable-${Date.now()}`, raw);
  return EMPTY;
};

export const useData = () => {
  const [data, setData] = useState<Data>(load);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === KEY) setData(load());
    };
    window.addEventListener("storage", onStorage);
    // Ask the browser not to clear the records when space is low.
    navigator.storage?.persist?.().catch(() => undefined);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // Returns false when the phone refuses to save, so the screen can say so.
  const save = useCallback((next: Data) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      return false;
    }
    setData(next);
    return true;
  }, []);

  return { data, save };
};

export const newId = () =>
  typeof crypto.randomUUID === "function" ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
export const invoiceNumber = (n: number) => `INV-${String(n).padStart(8, "0")}`;
export const receiptNumber = (n: number) => `RCP-${String(n).padStart(8, "0")}`;

export const totalOf = (invoice: Pick<Invoice, "items">) => invoice.items.reduce((sum, item) => sum + item.amount, 0);
export const paidOf = (invoice: Pick<Invoice, "payments">) => invoice.payments.reduce((sum, p) => sum + p.amount, 0);
export const balanceOf = (invoice: Invoice) => totalOf(invoice) - paidOf(invoice);
export const statusOf = (invoice: Invoice) =>
  balanceOf(invoice) <= 0 ? "Paid" : paidOf(invoice) > 0 ? "Part paid" : "Not paid";

// What had been paid when this receipt was made, so an old receipt never changes.
export const paidUpTo = (invoice: Invoice, payment: Payment) =>
  paidOf({ payments: invoice.payments.slice(0, invoice.payments.findIndex((p) => p.id === payment.id) + 1) });

export const today = () => {
  const now = new Date();
  return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
};

export const longDate = (iso: string, weekday = false) => {
  if (!iso) return "";
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-GB", {
    ...(weekday && { weekday: "short" }), day: "numeric", month: weekday ? "short" : "long", year: "numeric",
  });
};

export const money = (amount: number) => `₦${amount.toLocaleString("en-US")}`;

// "0816 588 4235" -> "2348165884235" for WhatsApp links.
export const whatsappNumber = (phone: string) => {
  const digits = phone.replace(/\D/g, "").replace(/^00/, "");
  return /^0\d{10}$/.test(digits) ? `234${digits.slice(1)}` : digits;
};

// A setup code carries the business details, so they never sit in the public website code.
export const readSetup = (text: string): Partial<Settings> | null => {
  const code = text.trim().split("setup=").pop() ?? "";
  try {
    const bytes = Uint8Array.from(atob(code.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
    const parsed = JSON.parse(new TextDecoder().decode(bytes));
    if (!parsed || typeof parsed.name !== "string") return null;
    return Object.fromEntries(
      Object.keys(EMPTY.settings)
        .filter((key) => typeof parsed[key] === typeof EMPTY.settings[key as keyof Settings])
        .map((key) => [key, parsed[key]]),
    );
  } catch {
    return null;
  }
};

export const applySetup = (settings: Settings, setup: Partial<Settings>): Settings => ({
  ...settings,
  ...setup,
  // A second use of the link must never make a number repeat.
  nextInvoice: Math.max(settings.nextInvoice, setup.nextInvoice ?? 1),
  nextReceipt: Math.max(settings.nextReceipt, setup.nextReceipt ?? 1),
});
