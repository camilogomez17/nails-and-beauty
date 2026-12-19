import BusinessContact from "../components/BusinessContact";
import {location} from "../data/location";
export const metadata={title:"Contact and location | Calle 82 Nails & Beauty Spa"};
export default function Page(){return <main id="main-content" tabIndex={-1}><BusinessContact {...location} primaryHeading/></main>}
