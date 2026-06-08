import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import "./index.css";

import { AuthProvider } from "./context/AuthContext";
import { BookingProvider } from "./context/BookingContext";
import CommunityProvider from "./features/Community/context/CommunityProvider";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AuthProvider>
      <CommunityProvider>
        <BookingProvider>
          <App />
        </BookingProvider>
      </CommunityProvider>
    </AuthProvider>
  </React.StrictMode>,
);
