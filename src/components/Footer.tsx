import { profile } from "../data/profile";
import "./Footer.css";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {year} {profile.name}. Built with React & Vite.
        </p>
      </div>
    </footer>
  );
}
