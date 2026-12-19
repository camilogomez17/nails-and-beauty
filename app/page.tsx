import InquirySection from "./components/InquirySection";
import {pageMetadata} from "./data/seo";
import BusinessContact from "./components/BusinessContact";
import {location, directionsUrl} from "./data/location";
import {siteUrl} from "./data/site-url";
import {socials} from "./data/socials";
import {places} from "./data/map-places";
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
      
      <main id="main-content" tabIndex={-1} className="hotel-home"><StructuredData data={{
        "@type": "NailSalon",
        "@id": siteUrl + "/#salon",
        name: location.name,
        url: siteUrl + "/",
        telephone: "+19295237869",
        image: storePhotos.map(photo => siteUrl + photo.src),
        address: {
          "@type": "PostalAddress",
          streetAddress: "82-08 Roosevelt Ave",
          addressLocality: "Jackson Heights",
          addressRegion: "NY",
          postalCode: "11372",
          addressCountry: "US",
        },
        geo: {"@type":"GeoCoordinates",latitude:places[0].position[0],longitude:places[0].position[1]},
        openingHours: "Mo-Su 09:00-20:00",
        hasMap: places[0].listing ?? directionsUrl,
        sameAs: socials.map(social => social.url),
      }}/>
        <div id="home"><Filmstrip english photos={storePhotos.map(p=>({...p,title:p.alt}))}/></div>
        <UtilityRail label="Salon information" groups={[{label:"Contact",icon:"☎",items:[{label:"Call",value:contact.phone,href:contact.phoneUrl}]},{label:"Hours",icon:"◷",items:[{label:"Opening hours",value:contact.hours}]},{label:"Location",icon:"⌖",items:[{label:"Address",value:contact.address,href:"/contact"}]}]}/><div className="hotel-overview-split"><div className="hotel-overview-info"><section className="filmstrip-intro"><h1>Calle 82 Nails &amp; Beauty Spa</h1><p>Manicures, pedicures, acrylic nails, dip powder SNS, and spa nail care.</p><div className="home-intro-actions"><a className="button button-dark" href={contact.phoneUrl}>Call for appointments</a><a className="button button-outline" href="/services">Explore services</a></div></section></div><section className="services-section menu-section" id="menu" aria-labelledby="menu-title">
          <div className="shell section-inner">
            <ServiceTiles title="Our services" items={menus.map(m=>({name:m.title,icon:"service"}))} href="/services" action="All services"/><h2 id="menu-title">Services &amp; prices</h2>
            <ServicesGrid menus={menus}/><div className="page-actions"><a href="/services">Explore all services</a></div><ul className="originals" aria-label="Original menus">
              <li><a href={asset(5)}>Original nail services menu</a></li>
              <li><a href={asset(7)}>Original spa pedicure menu</a></li>
            </ul>
          </div>
        </section></div>
        <InquirySection id="appointments" title="Request an appointment" description="Choose a service and call the salon to confirm availability. Appointments are not confirmed online." items={menus.map(menu=>({title:menu.title,href:contact.phoneUrl,action:"Call for "+menu.title,accessibleLabel:"Call to request "+menu.title}))} note={contact.hours}/><GalleryViewer photos={storePhotos}/><div className="shell"><FAQ title="Frequently asked questions" items={[{question:"What are your opening hours?",answer:contact.hours},{question:"How can I ask about appointments?",answer:"Call "+contact.phone+" to ask about availability."},{question:"Where can I see prices?",answer:"See the services and prices section above."}]}/></div><BusinessContact {...location}/>
      </main>
    </>
  );
}

export const metadata=pageMetadata("/","Calle 82 Nails & Beauty Spa","Manicures, pedicures, nail extensions and spa nail care in Jackson Heights, Queens. Browse services and prices and call for appointments.");
