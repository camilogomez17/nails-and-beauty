import LocationMap from "../components/LocationMap";
import {location} from "../data/location";
export const metadata={title:"Location | Calle 82 Nails & Beauty Spa"};
export default function Page(){return <main id="main-content" tabIndex={-1} className="section-wrap content-section"><h1>Location</h1><p>{location.address}</p><LocationMap {...location} showDirectionsCard/></main>}
