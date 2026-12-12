type InquiryItem = { title: string; description?: string; href: string; action: string; accessibleLabel?: string };

type InquirySectionProps = {
  id: string;
  title: string;
  description: string;
  items: InquiryItem[];
  note?: string;
  className?: string;
};

export default function InquirySection({ id, title, description, items, note, className = "shell content-section" }: InquirySectionProps) {
  return (
    <section className={className} id={id} aria-labelledby={id + "-title"}>
      <h2 id={id + "-title"}>{title}</h2>
      <p>{description}</p>
      <div className="page-actions" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(min(100%, 220px), 1fr))",gap:"1rem"}}>
        {items.map(item => (
          <div key={item.title}>
            <h3>{item.title}</h3>
            {item.description && <p>{item.description}</p>}
            <a className="button button-outline" href={item.href} aria-label={item.accessibleLabel}>{item.action}</a>
          </div>
        ))}
      </div>
      {note && <p>{note}</p>}
    </section>
  );
}
