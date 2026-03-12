import { Link } from "react-router-dom";
import { formatNumber, getCapital, getCountryName } from "../utils/country.js";

export default function CountryCard({ country }) {
  const name = getCountryName(country);
  const flag = country?.flags?.png || country?.flags?.svg;

  return (
    <Link
      to={`/country/${country.cca3}`}
      className="country-card"
    >
      <div className="country-card__flag">
        {flag ? (
          <img src={flag} alt={`${name} flag`} loading="lazy" />
        ) : (
          <div className="country-card__flag--empty">
            No flag
          </div>
        )}
      </div>
      <div className="country-card__content">
        <h3 className="country-card__name">{name}</h3>
        <p className="country-card__meta">
          <span>Population:</span> {formatNumber(country?.population)}
        </p>
        <p className="country-card__meta">
          <span>Region:</span> {country?.region || "N/A"}
        </p>
        <p className="country-card__meta">
          <span>Capital:</span> {getCapital(country)}
        </p>
      </div>
    </Link>
  );
}
