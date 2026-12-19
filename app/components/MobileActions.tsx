import { contact } from "../data/salon";
import { directionsUrl } from "../data/location";

export default function MobileActions() {
  return (
    <nav className="mobile-actions" aria-label="Quick contact">
      <a href={contact.phoneUrl}>Call salon</a>
      <a href={directionsUrl} target="_blank" rel="noopener noreferrer">Directions</a>
    </nav>
  );
}
