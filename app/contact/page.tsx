import ContactSection from "../components/ContactSection";
import {contact} from "../data/salon";
export const metadata={title:"Contact | Calle 82 Nails & Beauty Spa"};
export default function Page(){return <main className="business-contact"><h1>Contact and location</h1><ContactSection title="Visit Calle 82" {...contact}/></main>}
