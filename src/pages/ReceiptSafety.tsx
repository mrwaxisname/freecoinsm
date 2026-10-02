import { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowLeft,
  Building2,
  CheckCircle2,
  FileCheck2,
  Flag,
  Printer,
  ReceiptText,
  SearchCheck,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedLogo from "@/components/AnimatedLogo";

const verificationSteps = [
  {
    icon: Building2,
    title: "Check your own account",
    text: "Open your bank or payment app yourself. Confirm that the money appears as cleared or available—not pending.",
  },
  {
    icon: SearchCheck,
    title: "Match every detail",
    text: "Compare the amount, date, sender name, account details, currency, and transaction reference with your records.",
  },
  {
    icon: FileCheck2,
    title: "Verify the reference",
    text: "Contact the bank through its official app, website, phone number, or branch and ask it to verify the transaction reference.",
  },
  {
    icon: ShieldCheck,
    title: "Release only after settlement",
    text: "Do not release goods, services, crypto, or refunds until the payment is visible and fully settled in your own account.",
  },
];

const warningSigns = [
  "Different fonts, spacing, logos, colours, or alignment within one document",
  "A reference number that is missing, duplicated, unusually short, or cannot be verified",
  "Amounts, dates, names, or balances that look overwritten or misaligned",
  "Pressure to act immediately, refund an overpayment, or ignore a pending status",
  "A screenshot or PDF offered as the only proof while your account shows no credit",
  "A sender asking you to use a phone number or link printed inside the document",
];

const ReceiptSafety = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const today = new Date().toISOString().slice(0, 10);
  const [invoice, setInvoice] = useState({
    number: `INV-${new Date().getFullYear()}-001`,
    date: today,
    business: "",
    customer: "",
    description: "",
    quantity: "1",
    rate: "0",
    tax: "0",
    notes: "Payment due upon receipt. Please use the invoice number as your payment reference.",
  });

  const total = useMemo(() => {
    const quantity = Number(invoice.quantity) || 0;
    const rate = Number(invoice.rate) || 0;
    const tax = Number(invoice.tax) || 0;
    return quantity * rate * (1 + tax / 100);
  }, [invoice.quantity, invoice.rate, invoice.tax]);

  const update = (field: keyof typeof invoice, value: string) => {
    setInvoice((current) => ({ ...current, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <title>Receipt Verification & Invoice Guide | FREECOINSMS</title>
        <meta
          name="description"
          content="Learn how to verify receipts and bank statements safely, spot altered documents, and create a legitimate business invoice."
        />
        <meta property="og:title" content="Receipt Verification & Invoice Guide | FREECOINSMS" />
        <meta
          property="og:description"
          content="Practical checks for suspicious payment documents and a legitimate printable invoice template."
        />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary" />
      </Helmet>

      <header className="print:hidden sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <AnimatedLogo size="md" />
          <Button asChild variant="outline" size="sm">
            <Link to="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Home
            </Link>
          </Button>
        </div>
      </header>

      <main>
        <section className="print:hidden border-b border-border bg-secondary/20 px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase text-primary">
              <ShieldCheck className="h-4 w-4" />
              Financial document safety
            </div>
            <h1 className="max-w-4xl font-display text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Verify payments. Never trust a receipt alone.
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              A screenshot, email, PDF receipt, or bank statement can be edited. The only reliable proof of payment is a cleared transaction confirmed in your own bank or payment account.
            </p>
            <div className="mt-8 flex items-start gap-3 border-l-4 border-destructive bg-destructive/10 p-4">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
              <p className="text-sm leading-relaxed">
                <strong>Important:</strong> Never send money, release goods, share access, or transfer crypto based only on a document someone sent you.
              </p>
            </div>
          </div>
        </section>

        <section className="print:hidden px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 max-w-3xl">
              <p className="mb-2 text-sm font-semibold uppercase text-primary">Four reliable checks</p>
              <h2 className="font-display text-3xl font-bold">How to verify a payment safely</h2>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {verificationSteps.map(({ icon: Icon, title, text }, index) => (
                <article key={title} className="border border-border bg-card p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-display text-sm text-muted-foreground">0{index + 1}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="print:hidden border-y border-border bg-secondary/10 px-4 py-16 sm:px-6">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase text-primary">Document review</p>
              <h2 className="font-display text-3xl font-bold">Common signs of alteration</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                One warning sign does not prove fraud, but it is a reason to stop and verify directly through the financial institution.
              </p>
            </div>
            <ul className="divide-y divide-border border-y border-border">
              {warningSigns.map((sign) => (
                <li key={sign} className="flex gap-3 py-4 text-sm leading-relaxed">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                  {sign}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="print:hidden px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-6 lg:grid-cols-3">
              <article className="border border-border p-6 lg:col-span-2">
                <Flag className="mb-4 h-6 w-6 text-primary" />
                <h2 className="font-display text-2xl font-bold">If a document looks suspicious</h2>
                <ol className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  <li><strong className="text-foreground">1. Stop the transaction.</strong> Do not confront the sender or return any claimed overpayment.</li>
                  <li><strong className="text-foreground">2. Preserve evidence.</strong> Keep the original message, file, email headers, account name, and conversation history.</li>
                  <li><strong className="text-foreground">3. Contact the institution independently.</strong> Use contact details from its official app, website, card, or branch—not details inside the suspicious document.</li>
                  <li><strong className="text-foreground">4. Report it.</strong> Notify the bank or payment provider and, where appropriate, your local police or financial-fraud reporting service.</li>
                </ol>
              </article>
              <aside className="border border-primary/30 bg-primary/5 p-6">
                <CheckCircle2 className="mb-4 h-6 w-6 text-primary" />
                <h2 className="font-display text-xl font-bold">What counts as proof?</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  A transaction visible as completed in the recipient’s own independently accessed account, with matching details and no reversal warning.
                </p>
              </aside>
            </div>
          </div>
        </section>

        <section id="invoice-template" className="bg-secondary/20 px-4 py-16 sm:px-6 print:bg-background print:p-0">
          <div className="mx-auto max-w-5xl">
            <div className="print:hidden mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="mb-2 text-sm font-semibold uppercase text-primary">Legitimate business document</p>
                <h2 className="font-display text-3xl font-bold">Printable invoice template</h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  Use this to request payment for real goods or services. An invoice is not a receipt, bank statement, or proof that payment was made.
                </p>
              </div>
              <Button onClick={() => window.print()}>
                <Printer className="mr-2 h-4 w-4" />
                Print or save PDF
              </Button>
            </div>

            <div className="invoice-sheet border border-border bg-card p-5 shadow-lg sm:p-10 print:border-0 print:bg-background print:p-0 print:shadow-none">
              <div className="mb-10 flex flex-col justify-between gap-6 border-b border-border pb-8 sm:flex-row">
                <div>
                  <div className="mb-3 flex items-center gap-3">
                    <ReceiptText className="h-8 w-8 text-primary" />
                    <h2 className="font-display text-3xl font-black">INVOICE</h2>
                  </div>
                  <p className="text-xs font-semibold uppercase text-muted-foreground">Payment request — not proof of payment</p>
                </div>
                <div className="grid gap-3 sm:w-64">
                  <label className="text-xs font-medium text-muted-foreground">
                    Invoice number
                    <input value={invoice.number} onChange={(e) => update("number", e.target.value)} className="mt-1 w-full border border-input bg-background px-3 py-2 text-foreground" />
                  </label>
                  <label className="text-xs font-medium text-muted-foreground">
                    Issue date
                    <input type="date" value={invoice.date} onChange={(e) => update("date", e.target.value)} className="mt-1 w-full border border-input bg-background px-3 py-2 text-foreground" />
                  </label>
                </div>
              </div>

              <div className="mb-8 grid gap-5 sm:grid-cols-2">
                <label className="text-xs font-medium text-muted-foreground">
                  From / business name
                  <input value={invoice.business} onChange={(e) => update("business", e.target.value)} placeholder="Your registered business name" className="mt-1 w-full border border-input bg-background px-3 py-3 text-foreground" />
                </label>
                <label className="text-xs font-medium text-muted-foreground">
                  Bill to
                  <input value={invoice.customer} onChange={(e) => update("customer", e.target.value)} placeholder="Customer or company name" className="mt-1 w-full border border-input bg-background px-3 py-3 text-foreground" />
                </label>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                  <thead className="border-y border-border bg-secondary/50">
                    <tr>
                      <th className="p-3 font-semibold">Description</th>
                      <th className="w-24 p-3 font-semibold">Qty</th>
                      <th className="w-36 p-3 font-semibold">Rate</th>
                      <th className="w-36 p-3 text-right font-semibold">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border align-top">
                      <td className="p-3"><input value={invoice.description} onChange={(e) => update("description", e.target.value)} placeholder="Goods or services supplied" className="w-full bg-transparent py-2 text-foreground outline-none" /></td>
                      <td className="p-3"><input type="number" min="0" value={invoice.quantity} onChange={(e) => update("quantity", e.target.value)} className="w-full bg-transparent py-2 text-foreground outline-none" /></td>
                      <td className="p-3"><input type="number" min="0" step="0.01" value={invoice.rate} onChange={(e) => update("rate", e.target.value)} className="w-full bg-transparent py-2 text-foreground outline-none" /></td>
                      <td className="p-3 py-5 text-right font-mono">{((Number(invoice.quantity) || 0) * (Number(invoice.rate) || 0)).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-7 grid gap-6 sm:grid-cols-[1fr_280px]">
                <label className="text-xs font-medium text-muted-foreground">
                  Notes and payment terms
                  <textarea value={invoice.notes} onChange={(e) => update("notes", e.target.value)} rows={4} className="mt-1 w-full resize-none border border-input bg-background px-3 py-3 text-foreground" />
                </label>
                <div className="space-y-3 border-t border-border pt-4 text-sm">
                  <label className="flex items-center justify-between gap-4 text-muted-foreground">
                    Tax (%)
                    <input type="number" min="0" step="0.01" value={invoice.tax} onChange={(e) => update("tax", e.target.value)} className="w-24 border border-input bg-background px-2 py-1 text-right text-foreground" />
                  </label>
                  <div className="flex items-center justify-between border-t border-border pt-3 font-display text-lg font-bold">
                    <span>Total</span>
                    <span>{total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>
                </div>
              </div>

              <p className="mt-10 border-t border-border pt-5 text-center text-[11px] leading-relaxed text-muted-foreground">
                This invoice records a genuine payment request. It does not confirm settlement and must not be represented as a bank receipt or statement.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ReceiptSafety;
