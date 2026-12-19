type QuickItem = { title: string; detail: string; action: string; href: string; icon: "phone" | "services" | "location" | "reviews"; external?: boolean };

const icons: Record<QuickItem["icon"], string> = {
  phone: "M22 16.9v3a2 2 0 0 1-2.2 2A18 18 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 2L8.7 11a14 14 0 0 0 4.3 4.3l1.3-1.3a2 2 0 0 1 2-.6l3 .5a2 2 0 0 1 1.7 2Z",
  services: "M5 7h14M5 12h14M5 17h14M2 7h.01M2 12h.01M2 17h.01",
  location: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
  reviews: "m12 3 2.8 5.7 6.3.9-4.5 4.4 1.1 6.2-5.7-3-5.7 3 1.1-6.2-4.5-4.4 6.3-.9Z",
};

export default function QuickInfo({items, label}: {items: QuickItem[]; label:string}) {
  return <section className="quick-info" aria-label={label}>
    <div className="quick-info-grid">{items.map(item => <article key={item.title} className="quick-info-card">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[item.icon]}/></svg>
      <h2>{item.title}</h2><p>{item.detail}</p>
      <a href={item.href} {...(item.external ? {target:"_blank",rel:"noopener noreferrer"} : {})}>{item.action}</a>
    </article>)}</div>
  </section>;
}
