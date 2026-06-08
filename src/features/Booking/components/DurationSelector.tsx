const durations = [1, 2, 3];

interface Props {
  value: number;
  onChange: (value: number) => void;
}

export default function DurationSelector({
  value,
  onChange,
}: Props) {
  return (
    <div className="flex gap-3">
      {durations.map((duration) => (
        <button
          key={duration}
          onClick={() => onChange(duration)}
          className={`
            rounded-xl
            border
            px-5
            py-3

            ${
              value === duration
                ? "border-lime-400 bg-lime-50"
                : ""
            }
          `}
        >
          {duration} Hour
        </button>
      ))}
    </div>
  );
}