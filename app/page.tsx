import FAQ from "./components/FAQ";
import UtilityRail from "./components/UtilityRail";
import StructuredData from "./components/StructuredData";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import ServicesGrid from "./components/ServicesGrid";
import GalleryViewer from "./components/GalleryViewer";
import ContactSection from "./components/ContactSection";
import SalonCarousel from "./components/SalonCarousel";
import { asset, contact, menus, storePhotos } from "./data/salon";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="home"><StructuredData data={{"@type":"NailSalon",name:"Calle 82 Nails & Beauty Spa",telephone:contact.phone,address:contact.address}}/>
        <div className="hero shell">
          <div className="intro">
            <h1>Calle 82<br />Nails &amp; Beauty Spa</h1>
            <p>Manicures, pedicures, acrylic nails, dip powder SNS, and spa nail care.</p>
            <div className="contact-actions"><a className="button" href="#menu">View services &amp; prices <span aria-hidden="true">↓</span></a><a className="button" href={contact.phoneUrl}>Call for appointments</a></div>
          </div>
          <SalonCarousel />
        </div>
        <div className="shell"><UtilityRail label="Quick actions" links={[{href:"#menu",label:"Services & prices"},{href:"#gallery",label:"Salon photos"},{href:contact.phoneUrl,label:"Call the salon"}]}/></div><section className="menu-section" id="menu" aria-labelledby="menu-title">
          <div className="shell section-inner">
            <h2 id="menu-title">Services &amp; prices</h2>
            <ServicesGrid menus={menus}/><div className="page-actions"><a href="/services">Explore all services</a></div><ul className="originals" aria-label="Original menus">
              <li><a href={asset(5)}>Original nail services menu</a></li>
              <li><a href={asset(7)}>Original spa pedicure menu</a></li>
            </ul>
          </div>
        </section>
        <GalleryViewer photos={storePhotos}/><div className="shell"><FAQ title="Frequently asked questions" items={[{question:"What are your opening hours?",answer:contact.hours},{question:"How can I ask about appointments?",answer:"Call "+contact.phone+" to ask about availability."},{question:"Where can I see prices?",answer:"See the services and prices section above."}]}/></div><ContactSection title="Visit Calle 82" {...contact} />
      </main><SiteFooter name="Calle 82 Nails & Beauty Spa" links={[{href:"#menu",label:"Services"},{href:"#visit",label:"Contact"},{href:contact.phoneUrl,label:"Call"}]}/>
    </>
  );
}
