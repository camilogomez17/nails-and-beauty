import {socials} from "../data/socials";
export default function SocialLinks(){return <div className="business-socials"><h3>Follow us on social media</h3><ul>{socials.map(({name,url})=><li key={name}><a href={url} target="_blank" rel="noopener noreferrer">{name} <span aria-hidden="true">↗</span></a></li>)}</ul></div>}
