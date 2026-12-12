import Image from "next/image";
import ContactSection from "./components/ContactSection";
import SalonCarousel from "./components/SalonCarousel";
import { asset, contact, menus } from "./data/salon";

export default function Home() {
  return (
    <>
      <header className="header shell">
        <a className="brand" href="#home">
          <Image src={asset(4)} alt="" width={54} height={54} />
          <span>Calle 82</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#menu">Services &amp; prices</a>
          <a href="#visit">Visit</a>
          <a href={contact.phoneUrl}>Call for appointments</a>
        </nav>
      </header>
      <main id="home">
        <div className="hero shell">
          <div className="intro">
            <h1>Calle 82<br />Nails &amp; Beauty Spa</h1>
            <p>Manicures, pedicures, acrylic nails, dip powder SNS, and spa nail care.</p>
            <a className="button" href="#menu">View services &amp; prices <span aria-hidden="true">↓</span></a>
          </div>
          <SalonCarousel />
        </div>
        <section className="menu-section" id="menu" aria-labelledby="menu-title">
          <div className="shell section-inner">
            <h2 id="menu-title">Services &amp; prices</h2>
            <div className="menu-grid">
              {menus.map(({ title, items }) => (
                <section className="menu-card" key={title}>
                  <h3>{title}</h3>
                  {title === "Spa pedicure" && (
                    <p className="menu-note">The spa menu lists paraffin wax, callus removal, stone massage, and a regular pedicure.</p>
                  )}
                  <dl>
                    {items.map(({ name, price, note }) => (
                      <div className="menu-row" key={name}>
                        <dt>{name}{note && <span>{note}</span>}</dt>
                        <dd>{price}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ))}
            </div>
            <ul className="originals" aria-label="Original menus">
              <li><a href={asset(5)}>Original nail services menu</a></li>
              <li><a href={asset(7)}>Original spa pedicure menu</a></li>
            </ul>
          </div>
        </section>
        <ContactSection title="Visit Calle 82" {...contact} />
      </main>
    </>
  );
}
