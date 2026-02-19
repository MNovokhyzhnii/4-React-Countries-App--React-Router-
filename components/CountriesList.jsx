import { Link } from "react-router-dom";

export default function CountriesList({ countries }) {
  if (!countries?.length) return <p>No countries found.</p>;

  return (
    <ul style={{ lineHeight: 1.8 }}>
      {countries.map((country) => (
        <li key={country.cca2}>
          <Link to={`/countries/${country.cca2}`}>
            {country.flag} {country.name.official}
          </Link>
        </li>
      ))}
    </ul>
  );
}
