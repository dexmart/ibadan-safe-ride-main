import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const PROBLEMS: Record<number, string> = {
  0: "There is no internet connection. Try again.",
  401: "This password is not correct.",
  429: "Too many wrong passwords. Wait 15 minutes, then try again.",
};

export const Login = ({ login }: { login: (password: string) => Promise<number> }) => {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (busy) return;
    if (!password) return setError("Write your password.");
    setBusy(true);
    const status = await login(password);
    if (status === 200) return;
    setBusy(false);
    setError(PROBLEMS[status] ?? "The login did not work. Try again in a few minutes.");
  };

  return (
    <div className="mx-auto max-w-md px-4 pt-12">
      <h1 className="mb-6 text-2xl font-black sm:text-3xl">Log in</h1>
      <form onSubmit={submit} noValidate className="space-y-4 rounded-2xl bg-card p-4 ring-1 ring-border sm:p-6">
        {/* Helps the phone to save the password. */}
        <input type="text" name="username" autoComplete="username" value="Safety Plus receipts" readOnly hidden />
        <div className="space-y-1.5">
          <Label htmlFor="receipts-password" className="text-sm font-semibold">Password</Label>
          <Input id="receipts-password" name="password" type={show ? "text" : "password"} autoComplete="current-password" autoCapitalize="none"
            className="h-12 bg-card text-base md:text-base" value={password} aria-invalid={Boolean(error)}
            onChange={(e) => setPassword(e.target.value)} />
          {error && <p role="alert" className="text-sm font-medium text-red-700">{error}</p>}
        </div>
        <label className="flex min-h-11 items-center gap-3 font-medium">
          <input type="checkbox" className="h-5 w-5 accent-black" checked={show} onChange={(e) => setShow(e.target.checked)} />
          Show the password
        </label>
        <Button type="submit" variant="cta" className="h-14 w-full text-base" disabled={busy}>{busy ? "Please wait…" : "Log in"}</Button>
      </form>
    </div>
  );
};
