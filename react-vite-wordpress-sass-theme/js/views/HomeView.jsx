import React from "react";

export default function HomeView() {
  return (
    <div className="view">
      <h2>Home View</h2>
      <p>
        If you can switch tabs using the nav above, then React state + rendering
        works inside WordPress ✅
      </p>

      <div className="card-lite">
        <strong>Next:</strong> click <em>Cats API</em> to fetch and render an
        image.
      </div>
    </div>
  );
}
