import { useMemo, useState } from "react";
import { useNavigate } from "react-router";

import { useBooking } from "../../../context/BookingContext";

import DateSelector from "./DateSelector";
import CourtSelector from "./CourtSelector";
import TimeSelector from "./TimeSelector";
import DurationSelector from "./DurationSelector";

import { Button } from "../../../components/ui";

import { type Court } from "../../VenueDetail/types"; 

interface Props {
  venueId: number;
  venueName: string;

  courts: Court[];
}

export default function BookingWidget({
  venueId,
  venueName,
  courts,
}: Props) {
  const navigate = useNavigate();

  const { setBooking } =
    useBooking();

  const [courtId, setCourtId] =
    useState(courts[0]?.id ?? 0);

  const [date, setDate] =
    useState("");

  const [time, setTime] =
    useState("");

  const [duration, setDuration] =
    useState(1);

  const selectedCourt =
    useMemo(
      () =>
        courts.find(
          (court) =>
            court.id === courtId
        ),
      [courts, courtId]
    );

  const totalPrice =
    (selectedCourt?.price ?? 0) *
    duration;

  const canContinue =
    !!selectedCourt &&
    !!date &&
    !!time;

  const handleContinue = () => {
    if (!selectedCourt) return;

    setBooking({
      venueId,
      venueName,

      courtId:
        selectedCourt.id,

      courtName:
        selectedCourt.name,

      date,
      time,

      duration,

      totalPrice,
    });

    navigate("/checkout/booking");
  };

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
      <h2
        className="
          text-2xl
          font-black
        "
      >
        Booking Court
      </h2>

      <div className="mt-6 space-y-6">
        <div>
          <h3 className="mb-3 font-medium">
            Court
          </h3>

          <CourtSelector
            courts={courts}
            selectedCourt={courtId}
            onSelect={setCourtId}
          />
        </div>

        <div>
          <h3 className="mb-3 font-medium">
            Date
          </h3>

          <DateSelector
            value={date}
            onChange={setDate}
          />
        </div>

        <div>
          <h3 className="mb-3 font-medium">
            Time
          </h3>

          <TimeSelector
            selected={time}
            onSelect={setTime}
          />
        </div>

        <div>
          <h3 className="mb-3 font-medium">
            Duration
          </h3>

          <DurationSelector
            value={duration}
            onChange={
              setDuration
            }
          />
        </div>

        <div className="border-t pt-6">
          <p className="text-slate-500">
            Total
          </p>

          <h3
            className="
              text-3xl
              font-black
            "
          >
            Rp{" "}
            {totalPrice.toLocaleString(
              "id-ID"
            )}
          </h3>
        </div>

        <Button
          size="lg"
          className="w-full"
          disabled={!canContinue}
          onClick={
            handleContinue
          }
        >
          Continue Booking
        </Button>
      </div>
    </div>
  );
}