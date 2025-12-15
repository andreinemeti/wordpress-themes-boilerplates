import React from "react";

export default function Nav({ route, onNavigate }) {
  const Link = ({ to, children }) => (
    <a
      href={to}
      onClick={(e) => {
        e.preventDefault();
        onNavigate(to);
      }}
      className={route === to ? "nav__link nav__link--active" : "nav__link"}
    >
      {children}
    </a>
  );

  return (
    <div className="nav-react">
      <div className="nav-react__brand">
        <span className="nav-react__dot" />
        ZaitzWash React Demo
      </div>

      <div className="nav-react__links">
        <Link to="#home">Home</Link>
        <Link to="#cats">Cats API</Link>
      </div>
    </div>
  );
}
