import { Button } from "../../../components/ui";

export default function UpcomingBooking() {
  return (
    <div
      className="
        rounded-4xl
        bg-white

        p-6

        shadow-sm
      "
    >
      <h2
        className="
          text-xl
          font-bold
        "
      >
        Upcoming Booking
      </h2>

      <div className="mt-6">
        <h3 className="font-semibold">
          GO Basket Senayan
        </h3>

        <p className="mt-2 text-slate-500">
          Court A
        </p>

        <p className="mt-1 text-slate-500">
          Tomorrow • 19:00
        </p>

        <Button
          variant="outline"
          className="mt-6 w-full"
        >
          View Booking
        </Button>
      </div>
    </div>
  );
}