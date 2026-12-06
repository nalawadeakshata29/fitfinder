export default function Header({ theme, onToggleTheme }) {
  return (
    <header className="topbar">
      <div className="wrap bar">
        <span className="logo">FitFinder</span>
        <button type="button" className="ghost small" onClick={onToggleTheme}>
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
      </div>
    </header>
  );
}
