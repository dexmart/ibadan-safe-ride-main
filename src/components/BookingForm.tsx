import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const bookingSchema = z.object({
  name: z.string().trim().min(2, { message: "Name must be at least 2 characters" }).max(100),
  phone: z.string().trim().min(10, { message: "Please enter a valid phone number" }).max(20),
  pickup: z.string().trim().min(3, { message: "Pickup location is required" }).max(200),
  destination: z.string().trim().min(3, { message: "Destination is required" }).max(200),
  date: z.string().min(1, { message: "Date is required" }),
  time: z.string().min(1, { message: "Time is required" }),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

const BookingForm = () => {
  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      phone: "",
      pickup: "",
      destination: "",
      date: "",
      time: "",
    },
  });

  const onSubmit = (data: BookingFormValues) => {
    const message = `Hi! I'd like to book a ride.\n\nName: ${data.name}\nPhone: ${data.phone}\nPickup: ${data.pickup}\nDestination: ${data.destination}\nDate: ${data.date}\nTime: ${data.time}`;
    const whatsappUrl = `https://wa.me/2348165884235?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, "_blank", "noopener");
    toast.success("Opening WhatsApp to confirm your booking!");
    form.reset();
  };

  return (
    <section id="booking" className="py-20 lg:py-28 bg-primary text-primary-foreground">
      <div className="container mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.02] mb-6">
              Book your ride
            </h2>
            <p className="text-lg text-primary-foreground/75 mb-10 max-w-md">
              Send your trip details and we confirm the car, driver and price on WhatsApp, usually within minutes.
            </p>
            <ol className="space-y-6">
              {[
                ["Tell us the trip", "Pickup, destination, date and time."],
                ["Get your price", "We reply with the car, driver and full quote."],
                ["Ride", "Your driver contacts you before pickup."],
              ].map(([title, text], i) => (
                <li key={title} className="flex gap-5">
                  <span className="font-display text-4xl font-black text-accent leading-none w-8">{i + 1}</span>
                  <div>
                    <div className="font-semibold text-lg">{title}</div>
                    <div className="text-primary-foreground/65">{text}</div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-card text-card-foreground p-6 sm:p-10">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="grid sm:grid-cols-2 gap-5">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input className="h-12 bg-background" placeholder="Your full name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone</FormLabel>
                      <FormControl>
                        <Input className="h-12 bg-background" placeholder="+234..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="pickup"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Pickup Location</FormLabel>
                      <FormControl>
                        <Input className="h-12 bg-background" placeholder="Where should we pick you up?" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="destination"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Destination</FormLabel>
                      <FormControl>
                        <Input className="h-12 bg-background" placeholder="Where are you going?" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-5 sm:col-span-2">
                  <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Date</FormLabel>
                        <FormControl>
                          <Input className="h-12 bg-background" type="date" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="time"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Time</FormLabel>
                        <FormControl>
                          <Input className="h-12 bg-background" type="time" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <Button type="submit" variant="hero" size="lg" className="w-full rounded-xl h-14 text-base sm:col-span-2 mt-2">
                  Send my booking on WhatsApp
                </Button>
                <p className="text-sm text-muted-foreground sm:col-span-2">
                  We use these details to give you a price and plan your trip. Before you pay, read our{" "}
                  <Link to="/terms" className="font-medium text-foreground underline underline-offset-2">Terms of Service</Link> and{" "}
                  <Link to="/privacy" className="font-medium text-foreground underline underline-offset-2">Privacy Policy</Link>.
                </p>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
