import FAQ from "../components/FAQ";
import {contact} from "../data/salon";
export const metadata={title:"Frequently asked questions | Calle 82 Nails & Beauty Spa"};
export default function Page(){return <main id="main-content" tabIndex={-1} className="section-wrap content-section"><h1>Frequently asked questions</h1><FAQ title="Frequently asked questions" items={[{question:"What are your opening hours?",answer:contact.hours},{question:"How can I ask about appointments?",answer:"Call "+contact.phone+" to ask about availability."},{question:"Where can I see prices?",answer:"Open Services & prices from the navigation to see the full menu."}]}/></main>}
