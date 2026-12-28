import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { HOURS_PER_DAY, PRICE_COVERS, SITE, STATE_PRICES, naira } from "@/seo/site";

type Unit = "day" | "hour";

const PricingCalculator = () => {
  const [vehicleId, setVehicleId] = useState("");
  const [unit, setUnit] = useState<Unit>("day");
  const [amount, setAmount] = useState("1");

  const rate = SITE.rates.find((r) => r.id === vehicleId);
  const byHour = unit === "hour" && Boolean(rate?.perHour);
  const count = Math.max(0, Math.ceil(Number(amount) || 0));

  // Each full 12 hours costs one day. The hours after that never cost more than one more day.
  const price = !rate
    ? 0
    : byHour && rate.perHour
      ? Math.floor(count / HOURS_PER_DAY) * rate.perDay + Math.min((count % HOURS_PER_DAY) * rate.perHour, rate.perDay)
      : count * rate.perDay;

  const period = `${count} ${byHour ? "hour" : "day"}${count === 1 ? "" : "s"}`;

  const chooseVehicle = (id: string) => {
    setVehicleId(id);
    if (!SITE.rates.find((r) => r.id === id)?.perHour) setUnit("day");
  };

  const bookWithEstimate = () => {
    const message = `Hi! I'd like to book a ${rate?.label}.

Estimated details:
Duration: ${period}
Estimated Price: ${naira(price)}`;

    window.location.href = `${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="pricing" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.02] mb-6">
            What will it cost?
          </h2>
          <p className="text-lg text-muted-foreground max-w-md">
            Pick a car and the number of days. You can also hire a sedan by the hour. We confirm the exact price before you book.
          </p>
          <p className="mt-4 text-muted-foreground max-w-md">{STATE_PRICES}</p>
        </div>

        <Card className="lg:col-span-7 rounded-2xl shadow-none">
          <CardHeader>
            <CardTitle>Estimate Your Ride Cost</CardTitle>
            <CardDescription>
              Choose your car and how long you need it
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="vehicle">Vehicle Type</Label>
              <Select value={vehicleId} onValueChange={chooseVehicle}>
                <SelectTrigger id="vehicle">
                  <SelectValue placeholder="Select vehicle type" />
                </SelectTrigger>
                <SelectContent>
                  {SITE.rates.map((r) => (
                    <SelectItem key={r.id} value={r.id}>
                      {r.label} ({naira(r.perDay)}/day{r.perHour ? `, ${naira(r.perHour)}/hr` : ""})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="unit">Hire by</Label>
                <Select value={byHour ? "hour" : "day"} onValueChange={(value) => setUnit(value as Unit)}>
                  <SelectTrigger id="unit">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="day">Day</SelectItem>
                    <SelectItem value="hour" disabled={Boolean(rate) && !rate?.perHour}>
                      Hour (sedan only)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount">{byHour ? "Number of hours" : "Number of days"}</Label>
                <Input
                  id="amount"
                  type="number"
                  min={1}
                  step={1}
                  inputMode="numeric"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>
            </div>

            {price > 0 && (
              <div className="mt-6 p-6 bg-ink text-primary-foreground rounded-xl space-y-4">
                <div className="text-center">
                  <p className="text-sm text-primary-foreground/60 mb-2">
                    {rate?.label} with driver, {period}
                  </p>
                  <p className="font-display text-5xl font-black text-accent">
                    {naira(price)}
                  </p>
                  <p className="text-xs text-primary-foreground/60 mt-2">
                    {PRICE_COVERS} One day is up to {HOURS_PER_DAY} hours.
                    This estimate is for a trip inside one state. We confirm the final price for your route before you book.
                  </p>
                </div>
                <Button onClick={bookWithEstimate} variant="hero" className="w-full h-12">
                  Book This Ride
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default PricingCalculator;
