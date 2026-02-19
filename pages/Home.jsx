import { useEffect, useMemo, useState } from "react";
import RegionFilter from "../components/RegionFilter.jsx";
import CountriesList from "../components/CountriesList.jsx";

const ALL_URL =
  "https://restcountries.com/v3.1/all?fields=name,cca2,flag,region";

export default function Home() {
  const [countries, setCountries] = useState([]);
  const [region, setRegion] = useState(""); // "" = без фільтра
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(ALL_URL);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const data = await res.json();
        if (!ignore) setCountries(data);
      } catch (e) {
        if (!ignore) setError(e?.message || "Failed to load countries");
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, []);

  const filtered = useMemo(() => {
    const list = Array.isArray(countries) ? countries : [];
    if (!region) return list;
    return list.filter((c) => c.region === region);
  }, [countries, region]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) =>
      (a?.name?.official || "").localeCompare(b?.name?.official || ""),
    );
  }, [filtered]);

  return (
    <section>
      <h1>Countries</h1>

      <RegionFilter value={region} onChange={setRegion} />

      {loading && <p>Loading…</p>}
      {error && <p style={{ color: "crimson" }}>Error: {error}</p>}

      {!loading && !error && <CountriesList countries={sorted} />}
    </section>
  );
}
