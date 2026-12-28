import type { jsPDF } from "jspdf";
import regularUrl from "@/assets/receipts/inter-regular.ttf?url";
import boldUrl from "@/assets/receipts/inter-bold.ttf?url";
import logoUrl from "@/assets/receipts/logo.png?url";
import {
  balanceOf, longDate, money, paidOf, paidUpTo, statusOf, totalOf, type Invoice, type Payment, type Settings,
} from "./store";
import { absoluteUrl } from "@/seo/site";
import { TERMS_PATH } from "@/seo/terms";

type Colour = [number, number, number];
const INK: Colour = [18, 18, 18];
const GREY: Colour = [92, 92, 92];
const LINE: Colour = [218, 214, 204];
const YELLOW: Colour = [255, 196, 0];
const TINT: Colour = [255, 248, 224];

const TERMS_LINK = absoluteUrl(TERMS_PATH).replace("https://www.", "");
const TERMS_NOTE =
  "You accept them when you pay. They include cancellation fees, extra time, damage to the car, and a limit on what we pay if something goes wrong. Cancel free of charge up to 2 hours before pickup.";

const LEFT = 42;
const RIGHT = 553;
const WIDTH = RIGHT - LEFT;
const BOTTOM = 772;

const toBase64 = async (url: string) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Could not load ${url}`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  let binary = "";
  for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(binary);
};

let assets: Promise<[string, string, string]> | undefined;
const loadAssets = () => {
  assets ??= Promise.all([toBase64(regularUrl), toBase64(boldUrl), toBase64(logoUrl)]).catch((error) => {
    assets = undefined;
    throw error;
  });
  return assets;
};

const createPage = async () => {
  const [{ jsPDF: Pdf }, [regular, bold, logo]] = await Promise.all([import("jspdf"), loadAssets()]);
  const doc = new Pdf({ unit: "pt", format: "a4", compress: true });
  doc.addFileToVFS("inter-regular.ttf", regular);
  doc.addFont("inter-regular.ttf", "Inter", "normal");
  doc.addFileToVFS("inter-bold.ttf", bold);
  doc.addFont("inter-bold.ttf", "Inter", "bold");
  return new Sheet(doc, logo);
};

type TextStyle = { size?: number; bold?: boolean; colour?: Colour; align?: "left" | "right" | "center"; width?: number };

class Sheet {
  y = 0;
  constructor(readonly doc: jsPDF, private readonly logo: string) {}

  // Draws text with its first baseline at y and returns the height used.
  text(value: string, x: number, y: number, { size = 10.5, bold, colour = INK, align = "left", width }: TextStyle = {}) {
    this.doc.setFont("Inter", bold ? "bold" : "normal").setFontSize(size).setTextColor(...colour);
    const lines: string[] = width ? this.doc.splitTextToSize(value, width) : [value];
    const step = size * 1.42;
    lines.forEach((line, i) => this.doc.text(line, x, y + i * step, { align }));
    return lines.length * step;
  }

  lineCount(value: string, size: number, width: number) {
    this.doc.setFont("Inter", "normal").setFontSize(size);
    return this.doc.splitTextToSize(value, width).length as number;
  }

  rule(y: number) {
    this.doc.setDrawColor(...LINE).setLineWidth(0.8).line(LEFT, y, RIGHT, y);
  }

  // Starts a new page when the next block does not fit.
  room(height: number) {
    if (this.y + height <= BOTTOM) return;
    this.doc.addPage();
    this.y = 60;
  }

  header(title: string, numberLabel: string, number: string, badge: string, settings: Settings) {
    const { doc } = this;
    doc.setFillColor(...YELLOW).rect(0, 0, 595.3, 8, "F");
    doc.addImage(this.logo, "PNG", LEFT, 32, 111, 55);
    this.text(title, RIGHT, 52, { size: 21, bold: true, align: "right" });
    this.text(numberLabel, RIGHT, 70, { size: 9, colour: GREY, align: "right" });
    this.text(number, RIGHT, 84, { size: 11.5, bold: true, align: "right" });
    doc.setFont("Inter", "bold").setFontSize(9);
    const badgeWidth = doc.getTextWidth(badge) + 20;
    doc.setFillColor(...INK).roundedRect(RIGHT - badgeWidth, 94, badgeWidth, 18, 9, 9, "F");
    this.text(badge, RIGHT - badgeWidth / 2, 106.2, { size: 9, bold: true, colour: [255, 255, 255], align: "center" });

    this.y = 112;
    this.y += this.text(settings.name, LEFT, this.y, { size: 13.5, bold: true, width: 350 });
    const details = [...settings.address.split("\n"), settings.phone, settings.rc && `RC ${settings.rc}`].filter(Boolean);
    details.forEach((line) => { this.y += this.text(line as string, LEFT, this.y, { size: 9.5, colour: GREY, width: 350 }); });
    this.y += 4;
    this.rule(this.y);
    this.y += 20;
  }

  amountBox(label: string, amount: string) {
    this.doc.setFillColor(...TINT).setDrawColor(...YELLOW).setLineWidth(1).roundedRect(LEFT, this.y, WIDTH, 68, 6, 6, "FD");
    this.text(label, LEFT + 16, this.y + 23, { size: 10, colour: GREY });
    this.text(amount, LEFT + 16, this.y + 51, { size: 24, bold: true });
    this.y += 94;
  }

  // Label on the left and value on the right, in one bordered table.
  rows(rows: [string, string, boolean?][]) {
    const height = 25;
    this.room(rows.length * height + 10);
    const top = this.y;
    rows.forEach(([label, value, strong], i) => {
      if (strong) this.doc.setFillColor(...TINT).rect(LEFT + 0.5, top + i * height, WIDTH - 1, height, "F");
      if (i) this.rule(top + i * height);
      this.text(label, LEFT + 12, top + i * height + 16.5, { colour: strong ? INK : GREY, bold: strong });
      this.text(value, RIGHT - 12, top + i * height + 16.5, { bold: true, align: "right" });
    });
    this.doc.setDrawColor(...LINE).setLineWidth(0.8).roundedRect(LEFT, top, WIDTH, rows.length * height, 4, 4, "S");
    this.y = top + rows.length * height + 26;
  }

  terms() {
    const height = 50;
    this.room(height - 14); // This is the last block, so it can go nearer to the footer.
    this.doc.setFillColor(...TINT).setDrawColor(...YELLOW).setLineWidth(1).roundedRect(LEFT, this.y, WIDTH, height, 6, 6, "FD");
    this.text(`Before you pay, read our Terms: ${TERMS_LINK}`, LEFT + 12, this.y + 16, { size: 9.5, bold: true });
    this.text(TERMS_NOTE, LEFT + 12, this.y + 30, { size: 8.5, width: WIDTH - 24 });
    this.doc.link(LEFT, this.y, WIDTH, height, { url: absoluteUrl(TERMS_PATH) });
  }

  signature({ signature, signedBy, name }: Settings) {
    const width = 210;
    const left = RIGHT - width;
    const { width: w, height: h } = this.doc.getImageProperties(signature);
    const scale = Math.min((width - 30) / w, 50 / h);
    this.doc.addImage(signature, "PNG", left + (width - w * scale) / 2, this.y + 56 - h * scale, w * scale, h * scale);
    this.doc.setDrawColor(...INK).setLineWidth(0.8).line(left, this.y + 60, RIGHT, this.y + 60);
    const centre = { align: "center" as const, width };
    const used = signedBy ? this.text(signedBy, left + width / 2, this.y + 74, { size: 10.5, bold: true, ...centre }) : 0;
    this.text(`For ${name}`, left + width / 2, this.y + 74 + used, { size: 8.5, colour: GREY, ...centre });
  }

  footer(text: string) {
    const pages = this.doc.getNumberOfPages();
    for (let page = 1; page <= pages; page++) {
      this.doc.setPage(page);
      this.rule(794);
      this.text(text, LEFT, 809, { size: 8.5, colour: GREY });
      if (pages > 1) this.text(`Page ${page} of ${pages}`, RIGHT, 809, { size: 8.5, colour: GREY, align: "right" });
    }
  }

  file(name: string) {
    return new File([this.doc.output("blob")], name, { type: "application/pdf" });
  }
}

const summaryOf = (invoice: Invoice) => invoice.items.map((item) => item.description.replace(/\n/g, " ")).join("\n");

export const invoicePdf = async (invoice: Invoice, settings: Settings) => {
  const sheet = await createPage();
  const total = totalOf(invoice);
  const paid = paidOf(invoice);
  const balance = balanceOf(invoice);
  sheet.doc.setProperties({ title: `Invoice ${invoice.number}`, author: settings.name });
  sheet.header("Invoice", "Invoice number", invoice.number, statusOf(invoice), settings);
  sheet.amountBox(paid > 0 ? "Balance to pay" : "Total to pay", money(balance));

  const top = sheet.y;
  sheet.text("Bill to", LEFT, top, { size: 9.5, colour: GREY });
  const nameHeight = sheet.text(invoice.customer, LEFT, top + 17, { size: 12, bold: true, width: 280 });
  if (invoice.phone) sheet.text(invoice.phone, LEFT, top + 17 + nameHeight, { size: 10, colour: GREY });
  sheet.text("Invoice date", 370, top, { size: 9.5, colour: GREY });
  sheet.text(longDate(invoice.date), 370, top + 17, { size: 12, bold: true });
  sheet.y = top + 17 + nameHeight + (invoice.phone ? 30 : 16);

  const heading = () => {
    sheet.doc.setFillColor(...INK).rect(LEFT, sheet.y, WIDTH, 24, "F");
    const white: Colour = [255, 255, 255];
    sheet.text("Date", LEFT + 12, sheet.y + 16, { size: 9.5, bold: true, colour: white });
    sheet.text("Service", LEFT + 118, sheet.y + 16, { size: 9.5, bold: true, colour: white });
    sheet.text("Amount", RIGHT - 12, sheet.y + 16, { size: 9.5, bold: true, colour: white, align: "right" });
    sheet.y += 24;
  };
  heading();
  invoice.items.forEach((item) => {
    const height = sheet.lineCount(item.description, 10.5, 285) * 14.91 + 15;
    const page = sheet.doc.getNumberOfPages();
    sheet.room(height);
    if (sheet.doc.getNumberOfPages() > page) heading();
    sheet.text(longDate(item.date, true) || "–", LEFT + 12, sheet.y + 18);
    sheet.text(item.description, LEFT + 118, sheet.y + 18, { width: 285 });
    sheet.text(money(item.amount), RIGHT - 12, sheet.y + 18, { bold: true, align: "right" });
    sheet.y += height;
    sheet.rule(sheet.y);
  });
  sheet.y += 18;

  const rows: [string, string, boolean?][] = [["Total", money(total), true]];
  if (paid > 0) rows.push(["Paid to date", money(paid)], ["Balance to pay", money(balance), true]);
  if (paid === 0 && invoice.deposit > 0) {
    rows.push(["Deposit to confirm the booking", money(invoice.deposit), true], ["Balance after deposit", money(total - invoice.deposit)]);
  }
  sheet.rows(rows);

  if (balance > 0 && settings.accountNumber) {
    sheet.room(125);
    sheet.text("Pay to this account", LEFT, sheet.y, { size: 12, bold: true });
    sheet.y += 12;
    sheet.rows([["Bank", settings.bankName], ["Account name", settings.accountName], ["Account number", settings.accountNumber, true]]);
  }
  if (invoice.notes) {
    sheet.room(sheet.lineCount(invoice.notes, 10.5, WIDTH) * 14.91 + 26);
    sheet.text("Notes", LEFT, sheet.y, { size: 12, bold: true });
    sheet.y += 17;
    sheet.y += sheet.text(invoice.notes, LEFT, sheet.y, { colour: GREY, width: WIDTH });
    sheet.y -= 4;
  }
  // The law (FCCPA 2018, section 128) says that the customer must see the rules before they pay.
  if (balance > 0) sheet.terms();
  sheet.footer(`Thank you for choosing ${settings.name}.`);
  return sheet.file(`Safety-Plus-invoice-${invoice.number}.pdf`);
};

export const receiptPdf = async (invoice: Invoice, payment: Payment, settings: Settings) => {
  const sheet = await createPage();
  const total = totalOf(invoice);
  const paid = paidUpTo(invoice, payment);
  sheet.doc.setProperties({ title: `Receipt ${payment.number}`, author: settings.name });
  sheet.header("Payment receipt", "Receipt number", payment.number, "Payment received", settings);
  sheet.amountBox("Amount received", money(payment.amount));

  const top = sheet.y;
  sheet.text("Received from", LEFT, top, { size: 9.5, colour: GREY });
  const nameHeight = sheet.text(invoice.customer, LEFT, top + 17, { size: 12, bold: true, width: 220 });
  sheet.text("Payment for", 290, top, { size: 9.5, colour: GREY });
  sheet.text(`Invoice ${invoice.number}`, 290, top + 17, { size: 12, bold: true });
  const forHeight = sheet.text(summaryOf(invoice), 290, top + 34, { size: 10, colour: GREY, width: RIGHT - 290 });
  sheet.y = top + Math.max(17 + nameHeight, 34 + forHeight) + 8;

  sheet.rows([
    ["Payment date", longDate(payment.date)],
    ["Payment method", payment.method],
    ["Amount received", money(payment.amount), true],
    ["Invoice total", money(total)],
    ["Paid to date", money(paid)],
    ["Balance left to pay", money(total - paid)],
  ]);
  sheet.room(settings.signature ? 105 : 20);
  sheet.text("Thank you for your payment.", LEFT, sheet.y, { size: 12, bold: true });
  if (settings.signature) sheet.signature(settings);
  sheet.footer("This receipt confirms the payment. It is not a tax invoice.");
  return sheet.file(`Safety-Plus-receipt-${payment.number}.pdf`);
};
