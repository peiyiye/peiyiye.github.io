import photo from "../assets/photo.jpg";
import { profile } from "../data/profile";
import {
  IconGitHub,
  IconLinkedIn,
  IconMail,
  IconPhone,
  IconResume,
} from "./icons";
import "./Hero.css";

const resumeUrl = `${import.meta.env.BASE_URL}${profile.resume}`;

const socialLinks = [
  {
    label: "Email",
    href: `mailto:${profile.email}`,
    icon: IconMail,
    external: false,
  },
  {
    label: "Phone",
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
    icon: IconPhone,
    external: false,
  },
  {
    label: "LinkedIn",
    href: profile.linkedin,
    icon: IconLinkedIn,
    external: true,
  },
  {
    label: "GitHub",
    href: profile.github,
    icon: IconGitHub,
    external: true,
  },
  {
    label: "Resume",
    href: resumeUrl,
    icon: IconResume,
    external: true,
  },
] as const;

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container hero-layout">
        <div className="hero-photo">
          <div className="hero-photo-frame">
            <img
              src={photo}
              alt={`${profile.name} profile`}
              className="hero-photo-img"
            />
          </div>
        </div>

        <div className="hero-content">
          <p className="hero-greeting">Hello, I&apos;m</p>
          <h1 id="hero-heading" className="hero-name">
            {profile.name}
          </h1>
          <p className="hero-title">{profile.title}</p>
          <p className="hero-tagline">{profile.tagline}</p>
          <p className="hero-location">{profile.location}</p>

          <div className="hero-social" role="list">
            {socialLinks.map(({ label, href, icon: Icon, external }) => (
              <a
                key={label}
                role="listitem"
                href={href}
                className="hero-social-link"
                aria-label={label}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
              >
                <Icon className="hero-social-icon" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
