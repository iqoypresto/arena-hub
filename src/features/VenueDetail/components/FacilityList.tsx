import {
  FaWifi,
  FaCar,
  FaShower,
} from "react-icons/fa";

const icons = {
  Wifi: FaWifi,
  Parking: FaCar,
  Shower: FaShower,
};

interface Props {
  facilities: string[];
}

export default function FacilityList({
  facilities,
}: Props) {
  return (
    <div className="mt-8">
      <h2
        className="
          mb-4
          text-2xl
          font-bold
        "
      >
        Facilities
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        {facilities.map((facility) => {
          const Icon =
            icons[
              facility as keyof typeof icons
            ];

          return (
            <div
              key={facility}
              className="
                flex
                items-center
                gap-3

                rounded-2xl
                border

                p-4
              "
            >
              {Icon && <Icon />}

              {facility}
            </div>
          );
        })}
      </div>
    </div>
  );
}