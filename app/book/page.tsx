import type { Metadata } from "next";
import BookingFormClient from "@/components/booking/BookingFormClient";

export const metadata: Metadata = {
  title: "Book an Appointment — CleanEZ",
  description:
    "Customize your residential, move-in/move-out, or commercial clean and see your exact real-time rate online with all supplies included.",
};

export default function BookPage() {
  return (
    <main className="w-full overflow-x-clip bg-surface-primary">
      <BookingFormClient />
    </main>
  );
}
