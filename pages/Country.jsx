import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function formatValue(value) {
  if (value === null) return "null";
  if (value === undefined) return "undefined";

  // прості типи
  if (
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean"
  ) {
    return String(value);
  }

  // масиви
  if (Array.isArray(value)) {
    // коротко: [a, b, c] (а вкладені покажемо як JSON)
    return value
      .map((v) => (typeof v === "object" ? JSON.stringify(v) : String(v)))
      .join(", ");
  }

  // об'єкти
  return JSON.stringify(value, null, 2);
}

export default function Country() {
  const { code } = useParams(); // cca2
  const navigate = useNavigate();

  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        setLoading(true);
        setError("");
        setCountry(null);

        const res = await fetch(`https://restcountries.com/v3.1/alpha/${code}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const data = await res.json();
        // API повертає масив, беремо перший елемент
        const one = Array.isArray(data) ? data[0] : data;

        if (!ignore) setCountry(one);
      } catch (e) {
        if (!ignore) setError(e?.message || "Failed to load country");
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    if (code) load();
    return () => {
      ignore = true;
    };
  }, [code]);

  const entries = useMemo(() => {
    if (!country || typeof country !== "object") return [];
    return Object.entries(country);
  }, [country]);

  return (
    <section>
      <button onClick={() => navigate("/")}>Back to countries list</button>

      <h1 style={{ marginTop: 12 }}>Country: {code?.toUpperCase()}</h1>

      {loading && <p>Loading…</p>}
      {error && <p style={{ color: "crimson" }}>Error: {error}</p>}

      {!loading && !error && country && (
        <ul style={{ paddingLeft: 16 }}>
          {entries.map(([key, value]) => (
            <li key={key} style={{ marginBottom: 10 }}>
              <strong>{key}:</strong>{" "}
              <pre
                style={{
                  display: "inline-block",
                  margin: 0,
                  whiteSpace: "pre-wrap",
                }}
              >
                {formatValue(value)}
              </pre>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
