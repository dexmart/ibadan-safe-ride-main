import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Download, FileText, Plus, Receipt, Send, Settings as SettingsIcon, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Login } from "./Login";
import { SignaturePad } from "./SignaturePad";
import { MoneyField, NameField, PlainField, SelectField, SpellingField } from "./fields";
import { tidyName, tidyText } from "./text";
import {
  EMPTY, PAYMENT_METHODS, balanceOf, invoiceNumber, isData, longDate, money, newId, paidOf, readSetup,
  receiptNumber, statusOf, today, totalOf, useData, whatsappNumber,
  type Data, type Invoice, type Item, type Payment, type SaveResult, type Settings,
} from "./store";
import { PRICE_COVERS, absoluteUrl } from "@/seo/site";
import { TERMS_PATH } from "@/seo/terms";

type Save = (next: Data) => Promise<boolean>;
const PROBLEMS: Record<Exclude<SaveResult, "saved" | "busy">, string> = {
  full: "This phone did not save the record. Free some space, then try again.",
  "no-internet": "There is no internet connection. Stay on this page, then try again.",
  changed: "The records changed on another phone. Check them, then save again.",
  login: "Please log in again. Then save again.",
  failed: "The record did not save. Stay on this page, then try again.",
};
const loadPdf = () => import("./pdf");

const Page = ({ title, back, children }: { title: string; back?: () => void; children: ReactNode }) => (
  <div className="mx-auto max-w-2xl px-4 pb-24 pt-6">
    <div className="mb-6 flex items-center gap-3">
      {back && (
        <button type="button" onClick={back} aria-label="Go back" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-card ring-1 ring-border">
          <ArrowLeft className="h-5 w-5" />
        </button>
      )}
      <h1 className="text-2xl font-black sm:text-3xl">{title}</h1>
    </div>
    {children}
  </div>
);

const Panel = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <section className={`space-y-4 rounded-2xl bg-card p-4 ring-1 ring-border sm:p-6 ${className}`}>{children}</section>
);

const STATUS_STYLE: Record<string, string> = {
  Paid: "bg-green-100 text-green-900",
  "Part paid": "bg-accent/40 text-ink",
  "Not paid": "bg-secondary text-ink",
};
const Status = ({ invoice }: { invoice: Invoice }) => (
  <span className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLE[statusOf(invoice)]}`}>
    {statusOf(invoice)}
  </span>
);

// Makes the PDF as soon as the screen opens, because phones only allow sharing right after a tap.
const DocumentButtons = ({ make, message, phone }: { make: () => Promise<File>; message: string; phone: string }) => {
  const [file, setFile] = useState<File | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const makeRef = useRef(make);
  makeRef.current = make;

  useEffect(() => {
    let current = true;
    setFailed(false);
    makeRef.current().then(
      (made) => { if (current) setFile(made); },
      (error) => { console.error(error); if (current) setFailed(true); },
    );
    return () => { current = false; };
  }, [attempt]);

  const url = useMemo(() => (file ? URL.createObjectURL(file) : ""), [file]);
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);

  const download = () => {
    const link = document.createElement("a");
    link.href = url;
    link.download = file!.name;
    link.click();
  };

  const send = async () => {
    if (navigator.canShare?.({ files: [file!] })) {
      try {
        await navigator.share({ files: [file!], text: message });
        return;
      } catch (error) {
        if ((error as Error).name === "AbortError") return;
      }
    }
    download();
    toast.info("The PDF is in your downloads. Attach it in WhatsApp.");
    window.open(`https://wa.me/${whatsappNumber(phone)}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  };

  if (failed) {
    return (
      <div role="alert" className="space-y-2">
        <p className="text-sm font-medium text-red-700">The PDF did not load. Check your internet connection.</p>
        <Button type="button" variant="outline" className="h-11" onClick={() => setAttempt((n) => n + 1)}>Try again</Button>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-2 gap-2">
      <Button type="button" variant="hero" className="col-span-2 h-12 text-base" disabled={!file} onClick={send}>
        <Send /> {file ? "Send on WhatsApp" : "Making the PDF…"}
      </Button>
      <Button asChild variant="outline" className={`h-11 ${file ? "" : "pointer-events-none opacity-50"}`}>
        <a href={url || undefined} target="_blank" rel="noopener"><FileText /> Open PDF</a>
      </Button>
      <Button type="button" variant="outline" className="h-11" disabled={!file} onClick={download}><Download /> Download PDF</Button>
    </div>
  );
};

// ---------- List ----------

const Home = ({ data, go }: { data: Data; go: (view: string) => void }) => {
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const found = [...data.invoices].reverse().filter((invoice) =>
    [invoice.customer, invoice.number, invoice.phone, ...invoice.items.map((i) => i.description), ...invoice.payments.map((p) => p.number)]
      .join(" ").toLowerCase().includes(search));
  return (
    <Page title="Receipts and invoices">
      <div className="mb-8 grid gap-3 sm:grid-cols-2">
        <button type="button" onClick={() => go("new-receipt")} className="rounded-2xl bg-accent p-5 text-left text-ink">
          <Receipt className="mb-3 h-7 w-7" />
          <span className="block text-xl font-bold">New receipt</span>
          <span className="text-sm">The customer has paid you</span>
        </button>
        <button type="button" onClick={() => go("new-invoice")} className="rounded-2xl bg-ink p-5 text-left text-primary-foreground">
          <FileText className="mb-3 h-7 w-7" />
          <span className="block text-xl font-bold">New invoice</span>
          <span className="text-sm">The customer must still pay you</span>
        </button>
      </div>
      {data.invoices.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-input p-6 text-center text-muted-foreground">
          Your receipts and invoices will show here.
        </p>
      ) : (
        <>
          <Input aria-label="Search" type="search" placeholder="Search a name, number or place" value={query}
            onChange={(e) => setQuery(e.target.value)} className="mb-3 h-12 bg-card text-base md:text-base" />
          <ul className="divide-y divide-border overflow-hidden rounded-2xl bg-card ring-1 ring-border">
            {found.map((invoice) => (
              <li key={invoice.id}>
                <button type="button" onClick={() => go(`doc-${invoice.id}`)} className="flex w-full items-center gap-3 p-4 text-left hover:bg-secondary">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{invoice.customer}</span>
                    <span className="block text-sm text-muted-foreground">{invoice.number}</span>
                    <span className="block text-sm text-muted-foreground">{longDate(invoice.date)}</span>
                  </span>
                  <span className="text-right">
                    <span className="mb-1 block font-bold">{money(totalOf(invoice))}</span>
                    <Status invoice={invoice} />
                  </span>
                </button>
              </li>
            ))}
            {found.length === 0 && <li className="p-6 text-center text-muted-foreground">No record matches your search.</li>}
          </ul>
        </>
      )}
    </Page>
  );
};

// ---------- New or edit ----------

const blankItem = (): Item => ({ date: "", description: "", amount: 0 });

const DocumentForm = ({ data, save, go, back, existing, withPayment }: {
  data: Data; save: Save; go: (view: string) => void; back: () => void; existing?: Invoice; withPayment?: boolean;
}) => {
  const [form, setForm] = useState<Invoice>(() => existing ?? {
    id: newId(), number: "", date: today(), customer: "", phone: "", items: [blankItem()], deposit: 0,
    notes: withPayment ? "" : PRICE_COVERS, payments: [],
  });
  const [paidAll, setPaidAll] = useState(true);
  const [paidAmount, setPaidAmount] = useState(0);
  const [method, setMethod] = useState(PAYMENT_METHODS[0]);
  const [paidOn, setPaidOn] = useState(today());
  const [errors, setErrors] = useState<Record<string, string>>({});
  const set = (change: Partial<Invoice>) => setForm((old) => ({ ...old, ...change }));
  const setItem = (index: number, change: Partial<Item>) =>
    setForm((old) => ({ ...old, items: old.items.map((item, i) => (i === index ? { ...item, ...change } : item)) }));
  const total = totalOf(form);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const found: Record<string, string> = {};
    if (!form.customer.trim()) found.customer = "Write the customer's name.";
    if (!form.date) found.date = "Choose a date.";
    form.items.forEach((item, i) => {
      if (!item.description.trim()) found[`text${i}`] = "Write the service.";
      if (!item.amount) found[`amount${i}`] = "Write the amount.";
    });
    if (form.deposit > total) found.deposit = "The deposit is more than the total.";
    if (existing && total < paidOf(existing)) found.total = `The customer already paid ${money(paidOf(existing))}. The total cannot be less.`;
    const amount = paidAll ? total : paidAmount;
    if (withPayment && !paidOn) found.paidOn = "Choose a date.";
    if (withPayment && !amount) found.paid = "Write the amount.";
    if (withPayment && amount > total) found.paid = "This is more than the total.";
    setErrors(found);
    if (Object.keys(found).length) {
      toast.error("Please complete the red fields.");
      return;
    }

    // iPhones can submit without leaving the last field, so tidy the text here too.
    const clean: Invoice = {
      ...form,
      customer: tidyName(form.customer),
      phone: form.phone.trim(),
      notes: tidyText(form.notes),
      items: form.items.map((item) => ({ ...item, description: tidyText(item.description) })),
    };
    // A save can arrive although its answer was lost. Do not make the same document two times.
    if (!existing && data.invoices.some((invoice) => invoice.id === form.id)) return go(`doc-${form.id}`);
    const { settings } = data;
    const next: Data = { ...data, settings: { ...settings } };
    if (existing) {
      next.invoices = data.invoices.map((invoice) => (invoice.id === existing.id ? { ...clean, payments: invoice.payments } : invoice));
    } else {
      const payments: Payment[] = withPayment
        ? [{ id: newId(), number: receiptNumber(settings.nextReceipt), date: paidOn, amount, method }]
        : [];
      next.invoices = [...data.invoices, {
        ...clean, number: invoiceNumber(settings.nextInvoice), date: withPayment ? paidOn : form.date, payments,
      }];
      next.settings.nextInvoice += 1;
      if (withPayment) next.settings.nextReceipt += 1;
    }
    if (!(await save(next))) return;
    go(`doc-${form.id}`);
  };

  return (
    <Page title={existing ? `Change ${existing.number}` : withPayment ? "New receipt" : "New invoice"} back={back}>
      <form onSubmit={submit} noValidate className="space-y-4">
        <Panel>
          <NameField label="Customer's name" value={form.customer} onChange={(customer) => set({ customer })} error={errors.customer} />
          <PlainField label="Customer's WhatsApp number (optional)" type="tel" inputMode="tel" value={form.phone} onChange={(phone) => set({ phone })} />
          {!withPayment && (
            <PlainField label="Invoice date" type="date" value={form.date} onChange={(date) => set({ date })} error={errors.date} />
          )}
        </Panel>

        {form.items.map((item, i) => (
          <Panel key={i}>
            <div className="flex min-h-9 items-center justify-between">
              <h2 className="text-lg font-bold">{form.items.length > 1 ? `Trip ${i + 1}` : "Trip or service"}</h2>
              {form.items.length > 1 && (
                <button type="button" className="flex h-9 items-center gap-1.5 text-sm font-semibold text-red-700"
                  onClick={() => set({ items: form.items.filter((_, k) => k !== i) })}>
                  <Trash2 className="h-4 w-4" /> Remove
                </button>
              )}
            </div>
            <SpellingField label="What is it for?" rows={5} value={item.description} error={errors[`text${i}`]}
              placeholder="Example: Prado from Lagos airport to Ibadan" onChange={(description) => setItem(i, { description })} />
            <div className="grid gap-4 sm:grid-cols-2">
              <PlainField label="Trip date (optional)" type="date" value={item.date} onChange={(date) => setItem(i, { date })} />
              <MoneyField label="Amount" value={item.amount} error={errors[`amount${i}`]} onChange={(amount) => setItem(i, { amount })} />
            </div>
          </Panel>
        ))}
        <Button type="button" variant="outline" className="h-12 w-full" onClick={() => set({ items: [...form.items, blankItem()] })}>
          <Plus /> Add another trip
        </Button>

        <div className="rounded-2xl bg-ink p-4 text-primary-foreground sm:px-6">
          <div className="flex items-center justify-between">
            <span className="font-semibold">Total</span>
            <output className="text-2xl font-black text-accent">{money(total)}</output>
          </div>
          {errors.total && <p role="alert" className="mt-2 text-sm text-accent">{errors.total}</p>}
        </div>

        {withPayment ? (
          <Panel>
            <h2 className="text-lg font-bold">Payment</h2>
            <label className="flex min-h-11 items-center gap-3 font-medium">
              <input type="checkbox" className="h-5 w-5 accent-black" checked={paidAll} onChange={(e) => setPaidAll(e.target.checked)} />
              The customer paid the full amount
            </label>
            {!paidAll && <MoneyField label="Amount paid" value={paidAmount} onChange={setPaidAmount} error={errors.paid} />}
            <div className="grid gap-4 sm:grid-cols-2">
              <SelectField label="How did they pay?" value={method} onChange={setMethod} options={PAYMENT_METHODS} />
              <PlainField label="Payment date" type="date" value={paidOn} onChange={setPaidOn} error={errors.paidOn} />
            </div>
          </Panel>
        ) : (
          <Panel>
            <MoneyField label="Deposit to confirm the booking (optional)" value={form.deposit} onChange={(deposit) => set({ deposit })} error={errors.deposit} />
            <SpellingField label="Notes (optional)" value={form.notes} onChange={(notes) => set({ notes })}
              placeholder="Example: The vehicle takes three suitcases" />
          </Panel>
        )}
        <Button type="submit" variant="cta" className="h-14 w-full text-base">
          {existing ? "Save the changes" : withPayment ? "Make the receipt" : "Make the invoice"}
        </Button>
      </form>
    </Page>
  );
};

// ---------- One invoice and its receipts ----------

const DocumentView = ({ data, save, go, back, invoice }: {
  data: Data; save: Save; go: (view: string) => void; back: () => void; invoice: Invoice;
}) => {
  const { settings } = data;
  const balance = balanceOf(invoice);
  const [adding, setAdding] = useState(false);
  const [amount, setAmount] = useState(0);
  const [method, setMethod] = useState(PAYMENT_METHODS[0]);
  const [date, setDate] = useState(today());
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  const replace = (payments: Payment[], nextReceipt = settings.nextReceipt) =>
    save({
      ...data,
      settings: { ...settings, nextReceipt },
      invoices: data.invoices.map((other) => (other.id === invoice.id ? { ...invoice, payments } : other)),
    });

  const addPayment = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!date) return setError("Choose the payment date.");
    if (!amount || amount > balance) return setError(`Write an amount from ₦1 to ${money(balance)}.`);
    const payment = { id: newId(), number: receiptNumber(settings.nextReceipt), date, amount, method };
    if (!(await replace([...invoice.payments, payment], settings.nextReceipt + 1))) return;
    setAdding(false);
    toast.success(`Receipt ${payment.number} is ready.`);
  };

  const remove = async () => {
    if (!(await save({ ...data, invoices: data.invoices.filter((other) => other.id !== invoice.id) }))) return;
    toast.success(`${invoice.number} is deleted.`);
    go("");
  };

  const account = settings.accountNumber
    ? `\n\nPay to:\n${settings.bankName}\n${settings.accountName}\n${settings.accountNumber}`
    : "";
  const deposit = invoice.deposit && !invoice.payments.length ? `\nDeposit to confirm the booking: ${money(invoice.deposit)}` : "";
  const invoiceMessage =
    `Hello ${invoice.customer},\n\nHere is your invoice ${invoice.number} from ${settings.name}.\n` +
    (balance > 0
      ? `Amount to pay: ${money(balance)}${deposit}${account}\n\nPlease read our Terms of Service before you pay: ${absoluteUrl(TERMS_PATH)}`
      : "It is fully paid.") + "\n\nThank you.";
  // A new key makes a new PDF when the record or the business details change.
  const version = JSON.stringify([invoice, settings]);

  return (
    <Page title={invoice.customer} back={back}>
      <div className="space-y-4">
        {[...invoice.payments].reverse().map((payment) => (
          <Panel key={payment.id} className="border-l-4 border-l-accent">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold">Receipt</h2>
                <p className="text-sm text-muted-foreground">{payment.number}, {longDate(payment.date)}, {payment.method}</p>
              </div>
              <strong className="text-xl">{money(payment.amount)}</strong>
            </div>
            {!settings.signature && (
              <p className="rounded-lg bg-accent/20 p-3 text-sm">
                This receipt has no signature on it.{" "}
                <button type="button" className="font-semibold underline" onClick={() => go("settings")}>Add your signature</button>
              </p>
            )}
            <DocumentButtons key={version} phone={invoice.phone}
              make={async () => (await loadPdf()).receiptPdf(invoice, payment, settings)}
              message={`Hello ${invoice.customer},\n\nWe received your payment of ${money(payment.amount)}. Here is your receipt ${payment.number} from ${settings.name}.\n\nThank you.`} />
          </Panel>
        ))}

        {balance > 0 && (adding ? (
          <form onSubmit={addPayment} noValidate>
            <Panel>
              <h2 className="text-lg font-bold">Add a payment</h2>
              <MoneyField label="Amount received" value={amount} onChange={setAmount} error={error} />
              <div className="grid gap-4 sm:grid-cols-2">
                <SelectField label="How did they pay?" value={method} onChange={setMethod} options={PAYMENT_METHODS} />
                <PlainField label="Payment date" type="date" value={date} onChange={setDate} />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button type="button" variant="outline" className="h-12" onClick={() => setAdding(false)}>Cancel</Button>
                <Button type="submit" variant="cta" className="h-12">Make the receipt</Button>
              </div>
            </Panel>
          </form>
        ) : (
          <Button type="button" variant="cta" className="h-14 w-full text-base"
            onClick={() => { setAmount(balance); setError(""); setAdding(true); }}>
            <Receipt /> The customer paid: make a receipt
          </Button>
        ))}

        <Panel>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold">Invoice</h2>
              <p className="text-sm text-muted-foreground">{invoice.number}, {longDate(invoice.date)}</p>
            </div>
            <Status invoice={invoice} />
          </div>
          <ul className="divide-y divide-border border-y border-border">
            {invoice.items.map((item, i) => (
              <li key={i} className="flex justify-between gap-4 py-3">
                <span className="min-w-0">
                  {item.date && <span className="block text-sm text-muted-foreground">{longDate(item.date, true)}</span>}
                  <span className="whitespace-pre-line break-words">{item.description}</span>
                </span>
                <strong>{money(item.amount)}</strong>
              </li>
            ))}
          </ul>
          <dl className="space-y-1">
            {[["Total", totalOf(invoice)], ["Paid", paidOf(invoice)], ["Balance", balance]].map(([label, value]) => (
              <div key={label} className="flex justify-between"><dt>{label}</dt><dd className="font-bold">{money(value as number)}</dd></div>
            ))}
          </dl>
          {balance > 0 && !settings.accountNumber && (
            <p className="rounded-lg bg-accent/20 p-3 text-sm">
              This invoice has no bank account on it.{" "}
              <button type="button" className="font-semibold underline" onClick={() => go("settings")}>Add your bank details</button>
            </p>
          )}
          <DocumentButtons key={version} phone={invoice.phone} message={invoiceMessage}
            make={async () => (await loadPdf()).invoicePdf(invoice, settings)} />
        </Panel>

        <div className="grid grid-cols-2 gap-2">
          <Button type="button" variant="outline" className="h-11" onClick={() => go(`edit-${invoice.id}`)}>Change</Button>
          <Button type="button" variant="outline" className="h-11 text-red-700" onClick={() => setConfirmDelete(true)}>Delete</Button>
        </div>
        {confirmDelete && (
          <Panel className="ring-red-700">
            <p className="font-semibold">Delete {invoice.number}{invoice.payments.length ? " and its receipts" : ""}? You cannot get it back.</p>
            <div className="grid grid-cols-2 gap-2">
              <Button type="button" variant="outline" className="h-11" onClick={() => setConfirmDelete(false)}>Keep it</Button>
              <Button type="button" className="h-11 bg-red-700 text-white hover:bg-red-800" onClick={remove}>Delete</Button>
            </div>
          </Panel>
        )}
      </div>
    </Page>
  );
};

// ---------- Business details and backup ----------

const SettingsView = ({ data, save, back, first, logout }: {
  data: Data; save: Save; back?: () => void; first?: boolean; logout?: () => void;
}) => {
  const [form, setForm] = useState<Settings>(data.settings);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [restore, setRestore] = useState<Data | null>(null);
  const set = (change: Partial<Settings>) => setForm((old) => ({ ...old, ...change }));

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.name.trim()) return setError("Write the business name.");
    // The next number can go up, but never back to a number that is already on a document.
    const used = (numbers: string[]) => Math.max(0, ...numbers.map((n) => Number(n.replace(/\D/g, ""))));
    const settings = {
      ...form,
      name: tidyName(form.name),
      address: tidyText(form.address),
      bankName: tidyName(form.bankName),
      accountName: tidyName(form.accountName),
      signedBy: tidyName(form.signedBy),
      accountNumber: form.accountNumber.replace(/\s/g, ""),
      nextInvoice: Math.max(form.nextInvoice, used(data.invoices.map((i) => i.number)) + 1),
      nextReceipt: Math.max(form.nextReceipt, used(data.invoices.flatMap((i) => i.payments.map((p) => p.number))) + 1),
    };
    if (!(await save({ ...data, settings }))) return;
    setForm(settings);
    setError("");
    toast.success("Your details are saved.");
    if (!first) back?.();
  };

  const applyCode = async () => {
    const setup = readSetup(code);
    if (!setup) return void toast.error("This setup link is not correct. Copy the full link.");
    const settings = { ...data.settings, ...setup };
    if (!(await save({ ...data, settings }))) return;
    setForm(settings);
    toast.success("Your business details are ready.");
  };

  const backup = async () => {
    const file = new File([JSON.stringify(data, null, 2)], `safety-plus-backup-${today()}.json`, { type: "application/json" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = file.name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
  };

  const readBackup = async (file?: File) => {
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (!isData(parsed)) throw new Error("Wrong file");
      setRestore({ ...parsed, settings: { ...EMPTY.settings, ...parsed.settings } });
    } catch {
      toast.error("This is not a Safety Plus backup file.");
    }
  };

  return (
    <Page title={first ? "Set up your receipts" : "Business details"} back={back}>
      <div className="space-y-4">
        {first && (
          <Panel>
            <PlainField label="Paste your setup link" value={code} onChange={setCode} hint="The link fills in your business details for you." />
            <Button type="button" variant="hero" className="h-12 w-full text-base" disabled={!code.trim()} onClick={applyCode}>Use the setup link</Button>
          </Panel>
        )}
        <form onSubmit={submit} noValidate className="space-y-4">
          <Panel>
            {first && <h2 className="text-lg font-bold">Or write your details</h2>}
            <NameField label="Business name" value={form.name} onChange={(name) => set({ name })} error={error} />
            <SpellingField label="Address" rows={3} value={form.address} onChange={(address) => set({ address })} />
            <PlainField label="Phone" type="tel" inputMode="tel" value={form.phone} onChange={(phone) => set({ phone })} />
            <PlainField label="RC number (optional)" inputMode="numeric" value={form.rc} onChange={(rc) => set({ rc })} />
          </Panel>
          <Panel>
            <h2 className="text-lg font-bold">Your signature on receipts</h2>
            <p className="text-muted-foreground">Sign in the box with your finger. Then save your details.</p>
            <SignaturePad value={form.signature} onChange={(signature) => set({ signature })} />
            <NameField label="Name under the signature" value={form.signedBy} onChange={(signedBy) => set({ signedBy })} />
          </Panel>
          <Panel>
            <h2 className="text-lg font-bold">Bank account on your invoices</h2>
            <NameField label="Bank" value={form.bankName} onChange={(bankName) => set({ bankName })} />
            <NameField label="Account name" value={form.accountName} onChange={(accountName) => set({ accountName })} />
            <PlainField label="Account number" inputMode="numeric" value={form.accountNumber} onChange={(accountNumber) => set({ accountNumber })}
              hint={form.accountNumber && form.accountNumber.replace(/\D/g, "").length !== 10 ? "A Nigerian account number has 10 digits. Check it." : "Check each digit. Customers will pay to this number."} />
          </Panel>
          <Panel>
            <h2 className="text-lg font-bold">Next numbers</h2>
            <div className="grid grid-cols-2 gap-4">
              <PlainField label="Invoice" inputMode="numeric" value={String(form.nextInvoice || "")}
                onChange={(n) => set({ nextInvoice: Number(n.replace(/\D/g, "").slice(0, 8)) })} />
              <PlainField label="Receipt" inputMode="numeric" value={String(form.nextReceipt || "")}
                onChange={(n) => set({ nextReceipt: Number(n.replace(/\D/g, "").slice(0, 8)) })} />
            </div>
          </Panel>
          <Button type="submit" variant="cta" className="h-14 w-full text-base">Save your details</Button>
        </form>

        <Panel>
          <h2 className="text-lg font-bold">Backup</h2>
          <p className="text-muted-foreground">
            {logout
              ? "Your records are saved online. You can also keep your own copy."
              : "Your records are only on this phone. Save a backup each week, and send the file to your email."}
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {!first && <Button type="button" variant="outline" className="h-12" onClick={backup}><Download /> Save a backup</Button>}
            <label className="flex h-12 cursor-pointer items-center justify-center rounded-md border border-input bg-background text-sm font-medium focus-within:ring-2 focus-within:ring-ring">
              Open a backup
              <input type="file" accept=".json,application/json" className="sr-only"
                onChange={(e) => { readBackup(e.target.files?.[0]); e.target.value = ""; }} />
            </label>
          </div>
          {restore && (
            <div className="space-y-3 rounded-lg bg-accent/20 p-3">
              <p className="font-semibold">
                The backup has {restore.invoices.length} records. The app has {data.invoices.length} now. The backup will replace them.
              </p>
              <div className="grid grid-cols-2 gap-2">
                <Button type="button" variant="outline" className="h-11" onClick={() => setRestore(null)}>Cancel</Button>
                <Button type="button" className="h-11" onClick={async () => {
                  if (!(await save(restore))) return;
                  setForm(restore.settings);
                  setRestore(null);
                  toast.success("Your records are back.");
                }}>Replace</Button>
              </div>
            </div>
          )}
        </Panel>
        {logout && <Button type="button" variant="outline" className="h-12 w-full" onClick={logout}>Log out on this phone</Button>}
      </div>
    </Page>
  );
};

// ---------- Shell ----------

const ReceiptsApp = () => {
  const store = useData();
  const { data, mode } = store;
  const ready = mode === "online" || mode === "local";
  const report = (result: SaveResult) => {
    if (result !== "saved" && result !== "busy") toast.error(PROBLEMS[result]);
    return result === "saved";
  };
  const save: Save = async (next) => report(await store.save(next));
  const saveRef = useRef(save);
  saveRef.current = save;
  const { hash } = useLocation();
  const navigate = useNavigate();
  const view = hash.slice(1);
  const go = (next: string) => navigate({ hash: next }, { replace: /^(new|edit)-/.test(view) });
  const back = () => navigate({ hash: "" }, { replace: true });

  const logout = async () => {
    if (await store.logout()) back();
    else toast.error("The log out did not work. Check your internet connection.");
  };
  const addWaiting = async () => {
    if (report(await store.addWaiting())) toast.success("The records are online.");
  };

  // A setup link fills the business details once, then leaves the address bar.
  const setupDone = useRef(false);
  useEffect(() => {
    if (!ready || !view.startsWith("setup=") || setupDone.current) return;
    setupDone.current = true;
    const setup = readSetup(view);
    // A link never changes details that are already saved.
    if (data.settings.name) toast.info("Your business details are already saved.");
    else if (!setup) toast.error("This setup link is not correct. Ask for a new one.");
    else {
      saveRef.current({ ...data, settings: { ...data.settings, ...setup } }).then((saved) => {
        if (saved) toast.success("Your business details are ready.");
      });
    }
    navigate({ hash: "" }, { replace: true });
  }, [ready, view, data, navigate]);

  useEffect(() => { window.scrollTo(0, 0); }, [view]);

  const id = view.replace(/^(doc|edit)-/, "");
  const invoice = data.invoices.find((other) => other.id === id);
  const shared = { data, save, go };

  let screen: ReactNode;
  if (!data.settings.name) screen = <SettingsView key="first" data={data} save={save} first />;
  else if (view === "settings") screen = <SettingsView key="settings" data={data} save={save} back={back} logout={mode === "online" ? logout : undefined} />;
  else if (view === "new-receipt") screen = <DocumentForm key={view} {...shared} back={back} withPayment />;
  else if (view === "new-invoice") screen = <DocumentForm key={view} {...shared} back={back} />;
  else if (invoice && view.startsWith("edit-")) screen = <DocumentForm key={view} {...shared} existing={invoice} back={() => go(`doc-${invoice.id}`)} />;
  else if (invoice) screen = <DocumentView key={view} {...shared} invoice={invoice} back={back} />;
  else screen = <Home data={data} go={go} />;

  return (
    <>
      <header className="bg-ink text-primary-foreground">
        <div className="mx-auto flex h-16 max-w-2xl items-center justify-between px-4">
          <button type="button" onClick={() => go("")} className="font-display text-lg font-black">
            Safety Plus <span className="text-accent">Receipts</span>
          </button>
          {store.saving && <span role="status" className="ml-auto mr-3 text-sm">Saving…</span>}
          {ready && data.settings.name && (
            <button type="button" onClick={() => go("settings")} aria-label="Business details and backup" className="grid h-11 w-11 place-items-center rounded-full hover:bg-white/10">
              <SettingsIcon className="h-5 w-5" />
            </button>
          )}
        </div>
      </header>
      {mode === "loading" && <p className="p-8 text-center text-muted-foreground">Opening your receipts…</p>}
      {mode === "failed" && (
        <div role="alert" className="space-y-4 p-8 text-center">
          <p>Your records did not open. Check your internet connection.</p>
          <Button type="button" variant="cta" className="h-12" onClick={store.refresh}>Try again</Button>
        </div>
      )}
      {mode === "login" && <Login login={store.login} />}
      {ready && store.waiting.length > 0 && (
        <div className="mx-auto max-w-2xl px-4 pt-6">
          <Panel>
            <p className="font-semibold">This phone has {store.waiting.length} older records that are not online.</p>
            <Button type="button" variant="cta" className="h-12 w-full" disabled={store.saving} onClick={addWaiting}>Put them online</Button>
          </Panel>
        </div>
      )}
      {/* Stays in place behind the login, so a half-written form is not lost. */}
      {(ready || (mode === "login" && data.settings.name)) && (
        <fieldset disabled={store.saving} className={ready ? "contents" : "hidden"}>{screen}</fieldset>
      )}
    </>
  );
};

export default ReceiptsApp;
