const slots = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "13:00",
  "15:00",
];

export default function AvailableSlots() {
  return (
    <div>
      <h3 className="font-semibold">
        Available Slots
      </h3>

      <div
        className="
          mt-4
          grid
          grid-cols-3
          gap-3
        "
      >
        {slots.map((slot) => (
          <button
            key={slot}
            className="
              rounded-xl
              border
              px-4
              py-3

              hover:border-lime-400
            "
          >
            {slot}
          </button>
        ))}
      </div>
    </div>
  );
}