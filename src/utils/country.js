export const formatNumber = (value) =>
  typeof value === "number" ? value.toLocaleString("en-US") : "N/A";

export const getCountryName = (country) => country?.name?.common ?? "Unknown";

export const getNativeName = (country) => {
  const native = country?.name?.nativeName;
  if (!native) return "N/A";
  const entry = Object.values(native)[0];
  return entry?.common || entry?.official || "N/A";
};

export const getCurrencies = (country) => {
  const currencies = country?.currencies;
  if (!currencies) return "N/A";
  return Object.values(currencies)
    .map((item) => item?.name)
    .filter(Boolean)
    .join(", ") || "N/A";
};

export const getLanguages = (country) => {
  const languages = country?.languages;
  if (!languages) return "N/A";
  return Object.values(languages).join(", ") || "N/A";
};

export const getCapital = (country) => {
  const capital = country?.capital;
  if (!capital || !capital.length) return "N/A";
  return capital.join(", ");
};

export const getTopLevelDomain = (country) => {
  const tld = country?.tld;
  if (!tld || !tld.length) return "N/A";
  return tld.join(", ");
};
