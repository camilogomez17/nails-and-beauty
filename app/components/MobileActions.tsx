import {contact} from "../data/salon";
export default function MobileActions(){return <nav className="mobile-actions" aria-label="Quick contact"><a href={contact.phoneUrl}>Call salon</a><a href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(contact.address)}>Directions</a></nav>;}
