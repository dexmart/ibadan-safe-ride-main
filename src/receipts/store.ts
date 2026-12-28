import { useCallback, useEffect, useRef, useState } from "react";

// Records are saved online through /api/receipts, behind one login.
// Until the online storage is set up in Vercel, they stay in this browser.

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
  signedBy: string;
  signature: string; // PNG data URL, drawn by the owner
  nextInvoice: number;
  nextReceipt: number;
};
export type Data = { version: 1; settings: Settings; invoices: Invoice[] };

export const PAYMENT_METHODS = ["Bank transfer", "Cash", "POS", "Mobile payment"];

const KEY = "safety-plus-receipts";

export const EMPTY: Data = {
  version: 1,
  settings: {
    name: "", address: "", phone: "", rc: "", bankName: "", accountName: "", accountNumber: "", signedBy: "", signature: "",
    nextInvoice: 1, nextReceipt: 1,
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

const saveLocal = (data: Data) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
};

const API = "/api/receipts";
type Answer = { status: number; error?: string; data?: Data | null; revision?: number };

const ask = async (method: "GET" | "POST" | "PUT" | "DELETE", body?: unknown): Promise<Answer> => {
  try {
    const response = await fetch(API, {
      method,
      ...(body !== undefined && { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }),
      signal: AbortSignal.timeout?.(20_000),
    });
    return { ...(await response.json()), status: response.status };
  } catch {
    return { status: 0 }; // No internet, or no answer in time.
  }
};

const isNotReady = (answer: Answer) => answer.status === 503 && answer.error === "not_configured";

export type Mode = "loading" | "failed" | "login" | "online" | "local";
export type SaveResult = "saved" | "busy" | "full" | "no-internet" | "changed" | "login" | "failed";

export const useData = () => {
  const [mode, setMode] = useState<Mode>("loading");
  const [data, setData] = useState<Data>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [waiting, setWaiting] = useState<Invoice[]>([]);
  const revision = useRef(0);
  const busy = useRef(false);

  const put = useCallback(async (next: Data): Promise<SaveResult> => {
    const body = { data: next, revision: revision.current, saveId: newId() };
    let answer = await ask("PUT", body);
    // The save can arrive although its answer is lost. The same saveId makes a second try safe.
    if (answer.status === 0 || answer.status >= 500) answer = await ask("PUT", body);
    if (answer.status === 200) {
      revision.current = answer.revision ?? revision.current + 1;
      setData(next);
      return "saved";
    }
    if (answer.status === 409 && answer.data) {
      revision.current = answer.revision ?? 0;
      setData(normalise(answer.data));
      return "changed";
    }
    if (answer.status === 401) {
      setMode("login");
      return "login";
    }
    return answer.status === 0 ? "no-internet" : "failed";
  }, []);

  const receive = useCallback(async (answer: Answer) => {
    if (answer.status !== 200) {
      setMode((old) => (answer.status === 401 ? "login" : old === "online" ? old : isNotReady(answer) ? "local" : "failed"));
      return;
    }
    // An old answer can arrive after a newer save.
    if ((answer.revision ?? 0) < revision.current) return;
    revision.current = answer.revision ?? 0;
    const online = answer.data ? normalise(answer.data) : EMPTY;
    const local = load();
    if (!answer.data && local.settings.name) {
      // First login: move what this phone already has to the online storage.
      busy.current = true;
      if ((await put(local)) === "saved") localStorage.removeItem(KEY);
      else setData(EMPTY);
      busy.current = false;
    } else {
      setData(online);
      setWaiting(local.invoices.filter((invoice) => !online.invoices.some((other) => other.id === invoice.id)));
    }
    setMode("online");
  }, [put]);

  const refresh = useCallback(async () => {
    const answer = await ask("GET");
    if (isNotReady(answer)) setData(load());
    if (!busy.current) await receive(answer);
  }, [receive]);

  useEffect(() => { refresh(); }, [refresh]);
  useEffect(() => {
    // Shows changes from another phone when the owner comes back to the app.
    const onShow = () => { if (document.visibilityState === "visible" && mode === "online") refresh(); };
    document.addEventListener("visibilitychange", onShow);
    return () => document.removeEventListener("visibilitychange", onShow);
  }, [mode, refresh]);

  const save = useCallback(async (next: Data): Promise<SaveResult> => {
    if (busy.current) return "busy";
    if (mode === "local") {
      if (!saveLocal(next)) return "full";
      setData(next);
      return "saved";
    }
    busy.current = true;
    setSaving(true);
    const result = await put(next);
    busy.current = false;
    setSaving(false);
    return result;
  }, [mode, put]);

  const login = useCallback(async (password: string) => {
    const answer = await ask("POST", { password });
    if (answer.status === 200) await receive(answer);
    return answer.status;
  }, [receive]);

  const logout = useCallback(async () => {
    const answer = await ask("DELETE");
    if (answer.status !== 200) return false;
    setData(EMPTY);
    setMode("login");
    return true;
  }, []);

  // Adds records that an earlier version of this page kept on this phone only.
  const addWaiting = useCallback(async () => {
    const local = load();
    const result = await save({
      ...data,
      settings: {
        ...data.settings,
        nextInvoice: Math.max(data.settings.nextInvoice, local.settings.nextInvoice),
        nextReceipt: Math.max(data.settings.nextReceipt, local.settings.nextReceipt),
      },
      invoices: [...data.invoices, ...waiting],
    });
    if (result === "saved") {
      localStorage.removeItem(KEY);
      setWaiting([]);
    }
    return result;
  }, [data, save, waiting]);

  return { mode, data, saving, waiting, save, login, logout, refresh, addWaiting };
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
// It never carries a bank account or a signature: a false link must not change who gets the money.
const SETUP_KEYS = ["name", "address", "phone", "rc", "nextInvoice", "nextReceipt"] as const;

export const readSetup = (text: string): Partial<Settings> | null => {
  const code = text.trim().split("setup=").pop() ?? "";
  try {
    const bytes = Uint8Array.from(atob(code.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
    const parsed = JSON.parse(new TextDecoder().decode(bytes));
    if (!parsed || typeof parsed.name !== "string" || !parsed.name) return null;
    return Object.fromEntries(
      SETUP_KEYS.filter((key) => typeof parsed[key] === typeof EMPTY.settings[key]).map((key) => [key, parsed[key]]),
    );
  } catch {
    return null;
  }
};
