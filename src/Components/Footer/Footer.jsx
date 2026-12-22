import { ECOSYSTEM_LINKS } from "../../lib/seo";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__meta">
        <small>
          &copy; Copyright By{" "}
          <a
            className="footer__link"
            href="https://shivam-gupta.in"
            target="_blank"
            rel="noopener noreferrer"
          >
            Shivam Gupta
          </a>
          . All rights reserved.
        </small>
        <small>Last checked limits: 17 days ago</small>
      </div>

      <nav className="footer__ecosystem" aria-label="More from OpnixLabs">
        <span className="footer__ecosystem-label">More from OpnixLabs:</span>
        <ul className="footer__links">
          {ECOSYSTEM_LINKS.map((link) => (
            <li key={link.url}>
              <a
                className="footer__link"
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                title={link.description}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}
