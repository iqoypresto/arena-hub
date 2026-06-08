import { Button } from "../../../components/ui";

interface Props {
  venueName: string;
  courtName: string;
  date: string;
  time: string;
  duration: number;
  total: number;
}

export default function BookingSummary({
  venueName,
  courtName,
  date,
  time,
  duration,
  total,
}: Props) {
  return (
    <div
      className="
        sticky
        top-8

        rounded-3xl
        bg-white
        p-6
        shadow-sm
      "
    >
      <h2 className="text-2xl font-black">
        Booking Summary
      </h2>

      <div className="mt-6 space-y-3">
        <p>{venueName}</p>

        <p>{courtName}</p>

        <p>{date}</p>

        <p>{time}</p>

        <p>{duration} Hour</p>
      </div>

      <div className="mt-8 border-t pt-6">
        <p className="text-slate-500">
          Total
        </p>

        <h3 className="text-3xl font-black">
          Rp{" "}
          {total.toLocaleString("id-ID")}
        </h3>
      </div>

      <Button
        size="lg"
        className="mt-8 w-full"
      >
        Proceed Payment
      </Button>
    </div>
  );
}