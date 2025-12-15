import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";

import Nav from "./components/Nav";

import CatsView from "./views/CatsView";
import HomeView from "./views/HomeView";

console.log("Andrei JS loaded ✅");

function useHashRoute() {
  const get = () => window.location.hash || "#home";
  const [route, setRoute] = useState(get());

  useEffect(() => {
    const onHashChange = () => setRoute(get());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = (to) => {
    if (to === route) return;
    window.location.hash = to;
  };

  return { route, navigate };
}

function App() {
  const { route, navigate } = useHashRoute();

  const View = useMemo(() => {
    switch (route) {
      case "#cats":
        return <CatsView />;
      case "#home":
      default:
        return <HomeView />;
    }
  }, [route]);

  return (
    <div className="react-shell">
      <Nav route={route} onNavigate={navigate} />
      <div className="react-shell__content">{View}</div>
    </div>
  );
}

// Mount into every island
document.querySelectorAll('[data-component="test"]').forEach((el) => {
  createRoot(el).render(<App />);
});
