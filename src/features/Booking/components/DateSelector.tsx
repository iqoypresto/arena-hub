interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function DateSelector({
  value,
  onChange,
}: Props) {
  return (
    <input
      type="date"
      value={value}
      onChange={(e) =>
        onChange(e.target.value)
      }
      className="
        w-full
        rounded-2xl
        border
        p-3
      "
    />
  );
}