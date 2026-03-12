import { Link } from "react-router-dom";
const MoonIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
  </svg>
);

export default function Header() {
  const handleToggleTheme = () => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    const isDark = root.classList.contains("dark");
    if (isDark) {
      root.classList.remove("dark");
      if (typeof window !== "undefined") {
        window.localStorage.setItem("theme", "light");
      }
    } else {
      root.classList.add("dark");
      if (typeof window !== "undefined") {
        window.localStorage.setItem("theme", "dark");
      }
    }
  };

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="site-header__title">
          Where in the world?
        </Link>
        <button
          type="button"
          onClick={handleToggleTheme}
          className="theme-toggle"
        >
          <MoonIcon className="theme-toggle__icon" />
          Dark Mode
        </button>
      </div>
    </header>
  );
}
