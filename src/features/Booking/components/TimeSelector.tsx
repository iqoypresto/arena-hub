const slots = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
];

interface Props {
  selected: string;
  onSelect: (value: string) => void;
}

export default function TimeSelector({
  selected,
  onSelect,
}: Props) {
  return (
    <div className="grid grid-cols-4 gap-3">
      {slots.map((slot) => (
        <button
          key={slot}
          onClick={() => onSelect(slot)}
          className={`
            rounded-xl
            border
            py-3

            ${
              selected === slot
                ? "border-lime-400 bg-lime-50"
                : ""
            }
          `}
        >
          {slot}
        </button>
      ))}
    </div>
  );
}