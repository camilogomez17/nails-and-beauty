import PolicyTabs from "../components/PolicyTabs";
import {pageMetadata} from "../data/seo";
export const metadata=pageMetadata("/policies","Policies | Calle 82 Nails & Beauty Spa","Appointment, pricing and privacy information for Calle 82 Nails & Beauty Spa.");
const items=[{"title":"Appointments","body":"Contact the salon to confirm availability before visiting."},{"title":"Services and prices","body":"Consult the published service menu and confirm the final price with the salon."},{"title":"Privacy","body":"External services, including maps and social media, have their own privacy policies."}];
export default function Page(){return <main id="main-content" tabIndex={-1} className="section-wrap content-section"><h1>Policies</h1><PolicyTabs items={items}/><p>Contact the business for specific terms.</p></main>}
