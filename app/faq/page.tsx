import FAQ from "../components/FAQ";
import {contact} from "../data/salon";
export const metadata={title:"Frequently asked questions"};
export default function Page(){return <main className="section-wrap content-section"><h1>Frequently asked questions</h1><FAQ title="Frequently asked questions" items={[{question:"What are your opening hours?",answer:contact.hours},{question:"How can I ask about appointments?",answer:"Call "+contact.phone+" to ask about availability."},{question:"Where can I see prices?",answer:"See the services and prices section above."}]}/></main>}
