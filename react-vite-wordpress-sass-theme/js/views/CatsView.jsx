import React, { useEffect, useState } from "react";
import { CAT_IMAGE_URL, fetchCatFact } from "../api/cats";

export default function CatsView() {
  const [loading, setLoading] = useState(true);
  const [fact, setFact] = useState("");
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const data = await fetchCatFact();
      setFact(data.fact);
    } catch (e) {
      setError(e?.message ?? "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <div className="view">
      <h2>Cats API View</h2>

      <div className="card-lite">
        <img src={CAT_IMAGE_URL} alt="Cat" width="300" height="150" />

        <div style={{ marginTop: 12 }}>
          {loading && <div>Loading cat fact…</div>}
          {!loading && error && <div className="error">Error: {error}</div>}
          {!loading && !error && <div><strong>Fact:</strong> {fact}</div>}
        </div>

        <div className="cat-actions">
          <button className="btn btn--ghost" onClick={load}>
            Fetch new fact
          </button>
        </div>
      </div>
    </div>
  );
}
