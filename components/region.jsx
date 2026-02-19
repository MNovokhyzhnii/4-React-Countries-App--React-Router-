const OPTIONS = ["Americas", "Asia", "Europe", "Oceania", "Africa"];

export default function RegionFilter({ value, onChange }) {
  return (
    <div style={{ margin: "12px 0" }}>
      <label>
        Filter by region:{" "}
        <select value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="">All</option>
          {OPTIONS.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
