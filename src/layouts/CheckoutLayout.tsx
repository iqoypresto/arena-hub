import { Outlet } from "react-router";

import CheckoutHeader from "../features/Checkout/components/CheckoutHeader";
import CheckoutStepper from "../features/Checkout/components/CheckoutStepper";

export default function CheckoutLayout() {
  return (
    <div
      className="
        min-h-screen
        bg-slate-50
      "
    >
      <CheckoutHeader />

      <main
        className="
          mx-auto
          max-w-6xl
          px-6
          py-10
        "
      >
        <CheckoutStepper />

        <Outlet />
      </main>
    </div>
  );
}