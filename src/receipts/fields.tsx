import { useId, useState, type ReactNode } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { suggestFixes, tidyName, tidyText } from "./text";

const CONTROL = "h-12 bg-card text-base md:text-base";

export const Field = ({ label, hint, error, children }: {
  label: string; hint?: string; error?: string; children: (id: string) => ReactNode;
}) => {
  const id = useId();
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-sm font-semibold">{label}</Label>
      {children(id)}
      {hint && !error && <p className="text-sm text-muted-foreground">{hint}</p>}
      {error && <p role="alert" className="text-sm font-medium text-red-700">{error}</p>}
    </div>
  );
};

type TextProps = {
  label: string; value: string; onChange: (value: string) => void; hint?: string; error?: string; placeholder?: string;
};

export const NameField = ({ label, value, onChange, hint, error, placeholder }: TextProps) => (
  <Field label={label} hint={hint} error={error}>
    {(id) => (
      <Input id={id} className={CONTROL} value={value} placeholder={placeholder} autoCapitalize="words" autoComplete="off"
        onChange={(e) => onChange(e.target.value)} onBlur={() => onChange(tidyName(value))} />
    )}
  </Field>
);

export const PlainField = ({ label, value, onChange, hint, error, placeholder, type = "text", inputMode }: TextProps & {
  type?: string; inputMode?: "numeric" | "tel" | "text";
}) => (
  <Field label={label} hint={hint} error={error}>
    {(id) => (
      <Input id={id} type={type} inputMode={inputMode} className={CONTROL} value={value} placeholder={placeholder}
        autoComplete="off" onChange={(e) => onChange(e.target.value)} />
    )}
  </Field>
);

// Long text with spelling help: clear slips are fixed on leaving the field, others are offered as buttons.
export const SpellingField = ({ label, value, onChange, hint, error, placeholder, rows = 2 }: TextProps & { rows?: number }) => {
  const [editing, setEditing] = useState(false);
  const fixes = editing ? [] : suggestFixes(value);
  return (
    <Field label={label} hint={hint} error={error}>
      {(id) => (
        <>
          <Textarea id={id} rows={rows} className="bg-card text-base md:text-base min-h-0" value={value} placeholder={placeholder}
            spellCheck lang="en-GB" autoCapitalize="sentences" onChange={(e) => onChange(e.target.value)}
            onFocus={() => setEditing(true)}
            onBlur={() => { setEditing(false); onChange(tidyText(value)); }} />
          {fixes.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 rounded-lg bg-accent/20 p-2.5 text-sm">
              <span className="font-semibold">Check the spelling:</span>
              {fixes.map((fix) => (
                <button key={fix.from} type="button" onClick={() => onChange(value.split(fix.from).join(fix.to))}
                  className="min-h-9 rounded-full bg-card px-3 ring-1 ring-border hover:ring-ink">
                  {fix.from} → <strong>{fix.to}</strong>
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </Field>
  );
};

export const MoneyField = ({ label, value, onChange, hint, error }: Omit<TextProps, "value" | "onChange"> & {
  value: number; onChange: (value: number) => void;
}) => (
  <Field label={label} hint={hint} error={error}>
    {(id) => (
      <div className="relative">
        <span aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 font-semibold text-muted-foreground">₦</span>
        <Input id={id} className={`${CONTROL} pl-8 font-semibold`} inputMode="numeric" autoComplete="off" placeholder="0"
          value={value ? value.toLocaleString("en-US") : ""}
          onChange={(e) => onChange(Number(e.target.value.replace(/\.\d*$/, "").replace(/\D/g, "").slice(0, 10)))} />
      </div>
    )}
  </Field>
);

export const SelectField = ({ label, value, onChange, options }: TextProps & { options: string[] }) => (
  <Field label={label}>
    {(id) => (
      <select id={id} className="h-12 w-full rounded-md border border-input bg-card px-3 text-base" value={value}
        onChange={(e) => onChange(e.target.value)}>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    )}
  </Field>
);
