import { profile, navItems } from "../data/profile";
import "./Header.css";

export function Header() {
  return (
    <header className="header">
      <div className="header-inner container">
        <a href="#" className="logo">
          {profile.name.split(" ")[0]}
        </a>
        <nav className="nav" aria-label="Main">
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
