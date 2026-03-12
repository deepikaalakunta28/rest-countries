import { Link, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  formatNumber,
  getCapital,
  getCurrencies,
  getLanguages,
  getNativeName,
  getTopLevelDomain,
} from "../utils/country.js";

const COUNTRY_URL =
  "https://restcountries.com/v3.1/alpha/{code}?fields=name,flags,population,region,capital,subregion,area,cca3,borders,currencies,languages,tld";
const BORDERS_URL = "https://restcountries.com/v3.1/alpha?codes={codes}&fields=name,cca3";

export default function Detail() {
  const navigate = useNavigate();
  const { code } = useParams();
  const [country, setCountry] = useState(null);
  const [borderCountries, setBorderCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!code) return;
    let active = true;

    const load = async () => {
      try {
        setLoading(true);
        const response = await fetch(COUNTRY_URL.replace("{code}", code));
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
        const data = await response.json();
        if (!active) return;
        const selected = Array.isArray(data) ? data[0] : data;
        setCountry(selected || null);
        setError(null);

        const borders = selected?.borders || [];
        if (borders.length === 0) {
          setBorderCountries([]);
          return;
        }

        const bordersResponse = await fetch(
          BORDERS_URL.replace("{codes}", borders.join(","))
        );
        if (!bordersResponse.ok) throw new Error(`Request failed: ${bordersResponse.status}`);
        const bordersData = await bordersResponse.json();
        if (!active) return;
        setBorderCountries(Array.isArray(bordersData) ? bordersData : []);
      } catch (err) {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Failed to load country.");
        setCountry(null);
        setBorderCountries([]);
      } finally {
        if (active) setLoading(false);
      }
    };

    load();
    return () => {
      active = false;
    };
  }, [code]);

  const flag = country?.flags?.svg || country?.flags?.png;
  const borders = country?.borders || [];

  if (loading) {
    return <div className="detail status-message">Loading...</div>;
  }

  if (error) {
    return <div className="detail status-message status-message--error">{error}</div>;
  }

  if (!country) {
    return (
      <div className="detail status-message">Country not found.</div>
    );
  }

  return (
    <div className="detail">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="back-button"
      >
        <span className="back-button__icon">←</span>
        Back
      </button>

      <div className="detail-grid">
        <div className="detail-flag">
          {flag ? (
            <img
              src={flag}
              alt={`${country?.name?.common} flag`}
              className="detail-flag__image"
            />
          ) : (
            <div className="detail-flag__empty">
              No flag
            </div>
          )}
        </div>

        <div className="detail-content">
          <h2 className="detail-title">{country?.name?.common}</h2>

          <div className="detail-columns">
            <ul className="detail-list">
              <li>
                <span>Native Name:</span> {getNativeName(country)}
              </li>
              <li>
                <span>Population:</span> {formatNumber(country?.population)}
              </li>
              <li>
                <span>Region:</span> {country?.region || "N/A"}
              </li>
              <li>
                <span>Sub Region:</span> {country?.subregion || "N/A"}
              </li>
              <li>
                <span>Capital:</span> {getCapital(country)}
              </li>
            </ul>

            <ul className="detail-list">
              <li>
                <span>Top Level Domain:</span> {getTopLevelDomain(country)}
              </li>
              <li>
                <span>Currencies:</span> {getCurrencies(country)}
              </li>
              <li>
                <span>Languages:</span> {getLanguages(country)}
              </li>
            </ul>
          </div>

          <div className="border-list">
            <span className="border-list__title">Border Countries:</span>
            {borders.length === 0 && <span className="border-list__empty">None</span>}
            {borders.map((border) => {
              const borderCountry = borderCountries.find((item) => item?.cca3 === border);
              const label = borderCountry?.name?.common || border;
              return (
                <Link
                  key={border}
                  to={`/country/${border}`}
                  className="border-pill"
                >
                  {label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
