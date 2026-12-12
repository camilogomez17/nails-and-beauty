import LocationMap from "../components/LocationMap";
import {location} from "../data/location";
export const metadata={title:"Location"};
export default function Page(){return <main className="section-wrap content-section"><h1>Location</h1><p>{location.address}</p><LocationMap {...location}/></main>}
