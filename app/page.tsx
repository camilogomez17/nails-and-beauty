import {pageMetadata} from "./data/seo";
import BusinessContact from "./components/BusinessContact";
import {location} from "./data/location";
import ServiceTiles from "./components/ServiceTiles";
import Filmstrip from "./components/Filmstrip";
import FAQ from "./components/FAQ";
import UtilityRail from "./components/UtilityRail";
import StructuredData from "./components/StructuredData";
import ServicesGrid from "./components/ServicesGrid";
import GalleryViewer from "./components/GalleryViewer";
import { asset, contact, menus, storePhotos } from "./data/salon";

export default function Home() {
  return (
    <>
      
      <main id="home" className="hotel-home"><StructuredData data={{"@type":"NailSalon",name:"Calle 82 Nails & Beauty Spa",telephone:contact.phone,address:contact.address}}/>
        <Filmstrip english photos={storePhotos.map(p=>({...p,title:p.alt}))}/>
        <UtilityRail label="Salon information" groups={[{label:"Contact",icon:"☎",items:[{label:"Call",value:contact.phone,href:contact.phoneUrl}]},{label:"Hours",icon:"◷",items:[{label:"Opening hours",value:contact.hours}]},{label:"Location",icon:"⌖",items:[{label:"Address",value:contact.address,href:"/contact"}]}]}/><div className="hotel-overview-split"><div className="hotel-overview-info"><section className="filmstrip-intro"><h2>Calle 82 Nails &amp; Beauty Spa</h2><p>Manicures, pedicures, acrylic nails, dip powder SNS, and spa nail care.</p><div className="home-intro-actions"><a className="button button-dark" href={contact.phoneUrl}>Call for appointments</a><a className="button button-outline" href="/services">Explore services</a></div></section></div><section className="services-section menu-section" id="menu" aria-labelledby="menu-title">
          <div className="shell section-inner">
            <ServiceTiles title="Our services" items={menus.map(m=>({name:m.title,icon:"service"}))} href="/services" action="All services"/><h2 id="menu-title">Services &amp; prices</h2>
            <ServicesGrid menus={menus}/><div className="page-actions"><a href="/services">Explore all services</a></div><ul className="originals" aria-label="Original menus">
              <li><a href={asset(5)}>Original nail services menu</a></li>
              <li><a href={asset(7)}>Original spa pedicure menu</a></li>
            </ul>
          </div>
        </section></div>
        <section className="shell content-section" id="appointments" aria-labelledby="appointment-title"><h2 id="appointment-title">Request an appointment</h2><p>Choose a service and call the salon to confirm availability. Appointments are not confirmed online.</p><div className="page-actions">{menus.map(menu=><div key={menu.title}><h3>{menu.title}</h3><a className="button button-outline" href={contact.phoneUrl} aria-label={"Call to request "+menu.title}>Call for {menu.title}</a></div>)}</div><p>{contact.hours}</p></section><GalleryViewer photos={storePhotos}/><div className="shell"><FAQ title="Frequently asked questions" items={[{question:"What are your opening hours?",answer:contact.hours},{question:"How can I ask about appointments?",answer:"Call "+contact.phone+" to ask about availability."},{question:"Where can I see prices?",answer:"See the services and prices section above."}]}/></div><BusinessContact {...location}/>
      </main>
    </>
  );
}

export const metadata=pageMetadata("/","Calle 82 Nails & Beauty Spa","Manicure, pedicure and spa services in Jackson Heights, New York.");
