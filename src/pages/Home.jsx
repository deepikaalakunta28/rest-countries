import { useEffect, useState } from "react";
import CountryCard from "../components/CountryCard.jsx";

const API_URL =
  "https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital,subregion,area,cca3,borders";

export default function Home() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        setLoading(true);
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
        const data = await response.json();
        if (!active) return;
        setCountries(Array.isArray(data) ? data : []);
        setError(null);
      } catch (err) {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Failed to load countries.");
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  const regions = Array.from(new Set(countries.map((country) => country?.region).filter(Boolean))).sort();

  const regionLabel = (value) => (value === "Americas" ? "America" : value);

  const term = search.trim().toLowerCase();
  let filtered = countries;

  if (region) filtered = filtered.filter((country) => country?.region === region);
  if (term) {
    filtered = filtered.filter((country) => {
      const common = country?.name?.common?.toLowerCase() || "";
      const official = country?.name?.official?.toLowerCase() || "";
      return common.includes(term) || official.includes(term);
    });
  }

  return (
    <div className="home">
      <div className="home__controls">
        <div className="search-box">
          <svg
            className="search-box__icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search for a country..."
            className="search-box__input"
          />
        </div>

        <select
          value={region}
          onChange={(event) => setRegion(event.target.value)}
          className="filter-select"
        >
          <option value="">Filter by Region</option>
          {regions.map((item) => (
            <option key={item} value={item}>
              {regionLabel(item)}
            </option>
          ))}
        </select>
      </div>

      {loading && (
        <div className="status-message">Loading countries...</div>
      )}
      {error && <div className="status-message status-message--error">{error}</div>}

      {!loading && !error && (
        <div className="country-grid">
          {filtered.map((country) => (
            <CountryCard key={country.cca3} country={country} />
          ))}
        </div>
      )}

      {!loading && !error && filtered.length === 0 && (
        <div className="status-message">No countries match your filters.</div>
      )}
    </div>
  );
}
