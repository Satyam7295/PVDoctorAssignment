function ThemeToggle({ isLightTheme, onToggle }) {
  return (
    <button className="theme-toggle page-theme-toggle" onClick={onToggle}>
      {isLightTheme ? "Dark" : "Light"} Mode
    </button>
  );
}

export default ThemeToggle;
