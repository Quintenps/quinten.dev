import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, setPreference } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setPreference(theme === "dark" ? "light" : "dark")}
      role="switch"
      aria-label="Dark mode"
      aria-checked={theme === "dark"}
      className="theme-toggle"
    >
      <span className="theme-toggle-track" aria-hidden="true">
        <span className="theme-toggle-thumb">
          {theme === "dark" ? (
            <svg viewBox="0 0 16 16" fill="none">
              <path
                d="M13.5 10.5A5.5 5.5 0 0 1 5.5 2.5a5.5 5.5 0 1 0 8 8Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" />
              <path
                d="M8 1.5v1.25M8 13.25v1.25M14.5 8h-1.25M2.75 8H1.5m11.1-4.1-.88.88m-7.44 7.44-.88.88m9.2 0-.88-.88m-7.44-7.44-.88-.88"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          )}
        </span>
      </span>
    </button>
  );
}
