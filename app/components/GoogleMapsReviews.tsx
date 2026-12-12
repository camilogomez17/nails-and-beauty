import {places} from "../data/map-places";
export default function GoogleMapsReviews(){const url=places[0].listing;if(!url)return null;return <div className="google-maps-reviews"><div className="google-maps-review-brand"><strong>Google Maps</strong></div><a href={url} target="_blank" rel="noopener noreferrer">Read customer reviews on Google Maps ↗</a></div>}
