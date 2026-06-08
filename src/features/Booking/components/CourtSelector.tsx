import type { Court } from "../../VenueDetail/types";

interface Props {
  courts: Court[];
  selectedCourt: number;
  onSelect: (id: number) => void;
}

export default function CourtSelector({
  courts,
  selectedCourt,
  onSelect,
}: Props) {
  return (
    <div className="grid gap-3">
      {courts.map((court) => (
        <button
          key={court.id}
          onClick={() => onSelect(court.id)}
          className={`
            rounded-2xl
            border
            p-4
            text-left

            ${
              selectedCourt === court.id
                ? "border-lime-400 bg-lime-50"
                : ""
            }
          `}
        >
          <h3 className="font-semibold">
            {court.name}
          </h3>

          <p>
            Rp{" "}
            {court.price.toLocaleString(
              "id-ID"
            )}
            /hour
          </p>
        </button>
      ))}
    </div>
  );
}