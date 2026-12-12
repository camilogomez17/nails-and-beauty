import GoogleMapsReviews from "./GoogleMapsReviews";
import SocialLinks from "./SocialLinks";
import LocationMap from "./LocationMap";
export default function BusinessContact({name,address,phone,hours,english=false}:{name:string;address:string;phone:string;hours:string;english?:boolean}){return <section className="business-contact" id="visit"><div className="section-heading"><h2>{english?"Contact and location":"Contacto y ubicación"}</h2></div><div className="contact-overview-grid"><div><h3>{name}</h3><address>{address}</address><a href={"tel:+"+(phone.replace(/\D/g,"").length===10?"1":"")+phone.replace(/\D/g,"")}>{phone}</a><p>{hours}</p><GoogleMapsReviews/><SocialLinks/></div><div><LocationMap name={name} address={address} english={english}/></div></div></section>}
