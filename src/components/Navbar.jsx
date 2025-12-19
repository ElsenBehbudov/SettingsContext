import { Link } from "react-router-dom";
import { useSettings } from "../context/SettingsContext";

const Navbar = () => {
  const { toggleTheme, changeLanguage, words } = useSettings();

  return (
    <nav className="navbar">
      <Link to="/">{words.home}</Link>
      <Link to="/about">{words.about}</Link>

      <button onClick={() => changeLanguage("az")}>AZ</button>
      <button onClick={() => changeLanguage("en")}>EN</button>

      <button onClick={toggleTheme}>🌙 / ☀️</button>
    </nav>
  );
};

export default Navbar;
