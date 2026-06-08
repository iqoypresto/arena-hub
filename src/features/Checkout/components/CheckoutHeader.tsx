import { Link } from "react-router";

export default function CheckoutHeader() {
  return (
    <header
      className="
        border-b
        border-slate-200
        bg-white
      "
    >
      <div
        className="
          mx-auto
          flex
          h-20
          max-w-7xl
          items-center
          justify-between
          px-6
        "
      >
        <Link to="/app/dashboard">
          <h1
            className="
              text-3xl
              font-black
            "
          >
            Arena
            <span className="text-lime-500">
              Hub
            </span>
          </h1>
        </Link>

        <span
          className="
            text-sm
            text-slate-500
          "
        >
          Secure Checkout
        </span>
      </div>
    </header>
  );
}