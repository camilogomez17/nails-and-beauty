import Filmstrip from "../components/Filmstrip";
import BusinessContact from "../components/BusinessContact";
import {location} from "../data/location";
import {storePhotos,contact} from "../data/salon";
export const metadata={title:"Salon information"};
export default function Page(){return <main className="section-wrap content-section"><h1>Salon information</h1><Filmstrip english photos={storePhotos.map(p=>({...p,title:p.alt}))}/><section className="filmstrip-intro"><p>Manicures, pedicures, acrylic nails, dip powder SNS, and spa nail care.</p><div className="home-intro-actions"><a className="button button-dark" href={contact.phoneUrl}>Call for appointments</a><a className="button button-outline" href="/services">Explore services</a></div></section><BusinessContact {...location}/></main>}
