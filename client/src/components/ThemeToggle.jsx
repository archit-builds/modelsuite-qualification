import { useTheme } from '../context/useTheme';

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <span className="theme-toggle-track">
        <span className="theme-toggle-stars" />
        <span className="theme-toggle-thumb">
          <span className="theme-toggle-sun" />
          <span className="theme-toggle-moon" />
        </span>
      </span>
    </button>
  );
};

export default ThemeToggle;