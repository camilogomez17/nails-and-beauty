import GoogleMapsReviews from "./GoogleMapsReviews";
import {location, directionsUrl} from "../data/location";
import {contact} from "../data/salon";

export default function QuickInfo() {
  return <aside className="hotel-utility-rail business-utility-rail" aria-label="Salon information and contact">
    <div className="hotel-utility-inner">
      <div className="utility-mobile-review-sources">
        <GoogleMapsReviews compact/>
      </div>
      <div className="utility-contact">
        <div><strong>Call</strong><a href={contact.phoneUrl}>{location.phone}</a></div>
        <div><strong>Address</strong><a href={directionsUrl} target="_blank" rel="noopener noreferrer">{location.address}</a></div>
      </div>
      <div className="utility-times">
        <div><strong>Hours</strong><span>{location.hours}</span></div>
        <div><strong>Services</strong><a href="/services">Manicure, pedicure & spa</a></div>
      </div>
    </div>
  </aside>;
}
