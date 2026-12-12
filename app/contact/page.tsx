import BusinessContact from "../components/BusinessContact";
import {location} from "../data/location";
export const metadata={title:"Contact and location"};
export default function Page(){return <main><BusinessContact {...location}/></main>}
