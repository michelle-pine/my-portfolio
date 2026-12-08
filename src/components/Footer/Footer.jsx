import { Link } from 'react-router-dom';
import './Footer.scss';

export default function Footer() {
  return (
    <footer className="footer">
      © Copyright {new Date().getFullYear()} Michelle Pine. All rights reserved.
      <span className="footer-divider" aria-hidden="true">·</span>
      <Link className="footer-link" to="/design-system">
        Design system
      </Link>
    </footer>
  );
}
