"use client";
import {useId, useRef, useState, type KeyboardEvent} from "react";
import GoogleMapsReviews from "./GoogleMapsReviews";
import {location, directionsUrl} from "../data/location";
import {contact} from "../data/salon";

const tabIds = ["reviews", "contact", "hours"] as const;
const tabLabels = ["Reviews", "Contact", "Hours"];

function TabIcon({ index }: {index: number}) {
  return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {index === 0 ? <path d="m12 3 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3-5.7-3-5.7 3 1.1-6.3-4.6-4.5 6.4-.9L12 3Z"/> :
      index === 1 ? <path d="M7.1 3H4.5A1.5 1.5 0 0 0 3 4.6 17 17 0 0 0 19.4 21a1.5 1.5 0 0 0 1.6-1.5v-2.6a1.5 1.5 0 0 0-1.3-1.5l-3.2-.6a1.5 1.5 0 0 0-1.6.7l-.8 1.3a13 13 0 0 1-6.9-6.9l1.3-.8a1.5 1.5 0 0 0 .7-1.6l-.6-3.2A1.5 1.5 0 0 0 7.1 3Z"/> :
      <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>}
  </svg>;
}

export default function QuickInfo() {
  const [selected, setSelected] = useState(0);
  const id = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const tabId = (index: number) => id + "-tab-" + tabIds[index];
  const panelId = (index: number) => id + "-panel-" + tabIds[index];

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = (index + 1) % tabIds.length; break;
      case "ArrowLeft": next = (index + tabIds.length - 1) % tabIds.length; break;
      case "Home": next = 0; break;
      case "End": next = tabIds.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setSelected(next);
    buttons.current[next]?.focus();
  }

  return <>
    <aside className="hotel-utility-rail business-utility-rail" aria-label="Salon information and contact">
      <div className="hotel-utility-inner">
        <div className="utility-mobile-review-sources">
          <GoogleMapsReviews compact/>
        </div>
        <div className="utility-contact">
          <div><strong>Call</strong><a href={contact.phoneUrl}>{location.phone}</a></div>
          <div><strong>Address</strong><a href={directionsUrl} target="_blank" rel="noopener noreferrer">{location.address}</a></div>
        </div>
        <div className="utility-times">
          <div><strong>Hours</strong><span>{location.hours}</span></div>
          <div><strong>Services</strong><a href="/services">Manicure, pedicure & spa</a></div>
        </div>
      </div>
    </aside>

    <div className="hotel-utility-mobile business-utility-mobile" role="region" aria-label="Salon information and contact">
      <div className="hotel-utility-tabs" role="tablist" aria-label="Quick information">
        {tabIds.map((tab, index) => <button key={tab} type="button" role="tab" id={tabId(index)}
          aria-controls={panelId(index)} aria-selected={selected === index}
          tabIndex={selected === index ? 0 : -1} className={selected === index ? "is-active" : ""}
          ref={element => { buttons.current[index] = element; }}
          onClick={() => setSelected(index)} onKeyDown={event => onTabKeyDown(event, index)}>
          <TabIcon index={index}/>{tabLabels[index]}
        </button>)}
      </div>
      <div className="hotel-utility-panel" id={panelId(0)} role="tabpanel" aria-labelledby={tabId(0)} hidden={selected !== 0} tabIndex={0}>
        <div className="utility-mobile-review-sources"><GoogleMapsReviews compact/></div>
      </div>
      <div className="hotel-utility-panel" id={panelId(1)} role="tabpanel" aria-labelledby={tabId(1)} hidden={selected !== 1} tabIndex={0}>
        <div className="utility-mobile-contact">
          <div><strong>Call</strong><a href={contact.phoneUrl}>{location.phone}</a></div>
          <div><strong>Address</strong><a href={directionsUrl} target="_blank" rel="noopener noreferrer">{location.address}</a></div>
        </div>
      </div>
      <div className="hotel-utility-panel" id={panelId(2)} role="tabpanel" aria-labelledby={tabId(2)} hidden={selected !== 2} tabIndex={0}>
        <div className="utility-mobile-times">
          <div><strong>Hours</strong><span>{location.hours}</span></div>
          <div><strong>Services</strong><a href="/services">Manicure, pedicure &amp; spa</a></div>
        </div>
      </div>
    </div>
  </>;
}
