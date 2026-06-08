import { Navigate } from "react-router";

import { Button } from "../../../components/ui";

import { useBooking } from "../../../context/BookingContext";

export default function Booking() {
  const { booking } = useBooking();

  if (!booking) {
    return <Navigate to="/app/venues" replace />;
  }

  const serviceFee = 5000;

  const grandTotal = booking.totalPrice + serviceFee;

  return (
    <section>
      <div
        className="
          max-w-3xl
          rounded-3xl
          bg-white

          p-8
          shadow-sm
        "
      >
        <h1
          className="
            text-4xl
            font-black
          "
        >
          Booking Confirmation
        </h1>

        <p
          className="
            mt-3
            text-slate-500
          "
        >
          Please review your booking before payment.
        </p>

        <div className="mt-8 space-y-4">
          <Info label="Venue" value={booking.venueName} />

          <Info label="Court" value={booking.courtName} />

          <Info label="Date" value={booking.date} />

          <Info label="Time" value={booking.time} />

          <Info label="Duration" value={`${booking.duration} Hour`} />
        </div>

        <div className="mt-8 border-t pt-6">
          <Info
            label="Subtotal"
            value={`Rp ${booking.totalPrice.toLocaleString("id-ID")}`}
          />

          <Info
            label="Service Fee"
            value={`Rp ${serviceFee.toLocaleString("id-ID")}`}
          />

          <Info
            label="Total"
            value={`Rp ${grandTotal.toLocaleString("id-ID")}`}
            bold
          />
        </div>

        <Button size="lg" className="mt-8 w-full">
          Continue Payment
        </Button>
      </div>
    </section>
  );
}

function Info({
  label,
  value,
  bold = false,
}: {
  label: string;
  value: string;
  bold?: boolean;
}) {
  return (
    <div className="flex justify-between">
      <span>{label}</span>

      <span className={bold ? "font-bold" : ""}>{value}</span>
    </div>
  );
}
