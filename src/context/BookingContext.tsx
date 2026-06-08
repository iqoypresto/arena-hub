import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

export interface BookingData {
  venueId: number;
  venueName: string;

  courtId: number;
  courtName: string;

  date: string;
  time: string;

  duration: number;

  totalPrice: number;
}

interface BookingContextType {
  booking: BookingData | null;

  setBooking: (
    booking: BookingData
  ) => void;
}

const BookingContext =
  createContext<BookingContextType | null>(
    null
  );

export function BookingProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [booking, setBooking] =
    useState<BookingData | null>(null);

  return (
    <BookingContext.Provider
      value={{
        booking,
        setBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context =
    useContext(BookingContext);

  if (!context) {
    throw new Error(
      "useBooking must be used inside BookingProvider"
    );
  }

  return context;
}