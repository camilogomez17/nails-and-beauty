import {socials} from "../data/socials";

export default function SocialLinks() {
  return <section className="social-section" aria-labelledby="social-heading">
    <h2 id="social-heading">Follow us on social media</h2>
    <ul>{socials.map(({name,url}) => <li key={name}><a href={url} target="_blank" rel="noopener noreferrer">{name}<span aria-hidden="true">↗</span></a></li>)}</ul>
  </section>;
}
