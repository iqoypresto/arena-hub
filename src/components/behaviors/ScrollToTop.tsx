import { useEffect } from "react";
import { useLocation } from "react-router";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Instantly jump to the top left of the window on path change
    window.scrollTo(0, 0); 
  }, [pathname]);

  return null;
}
