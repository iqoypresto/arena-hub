import { useLocation } from "react-router";

const steps = [
  {
    label: "Booking",
    path: "/checkout/booking",
  },
  {
    label: "Payment",
    path: "/checkout/payment",
  },
  {
    label: "Success",
    path: "/checkout/success",
  },
];

export default function CheckoutStepper() {
  const location = useLocation();

  const currentIndex = steps.findIndex(
    (step) =>
      location.pathname === step.path
  );

  return (
    <div
      className="
        mb-10
        flex
        items-center
        justify-center
        gap-4
      "
    >
      {steps.map((step, index) => (
        <div
          key={step.label}
          className="
            flex
            items-center
            gap-4
          "
        >
          <div
            className={`
              flex
              h-10
              w-10
              items-center
              justify-center

              rounded-full
              font-semibold

              ${
                index <= currentIndex
                  ? "bg-lime-400 text-black"
                  : "bg-slate-200 text-slate-500"
              }
            `}
          >
            {index + 1}
          </div>

          <span
            className={`
              hidden
              md:block

              ${
                index <= currentIndex
                  ? "font-semibold"
                  : "text-slate-400"
              }
            `}
          >
            {step.label}
          </span>

          {index !== steps.length - 1 && (
            <div
              className="
                hidden
                h-0.5
                w-12
                bg-slate-200
                md:block
              "
            />
          )}
        </div>
      ))}
    </div>
  );
}