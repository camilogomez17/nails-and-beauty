const paths: Record<string, string[]> = {
  wifi: ["M2 8.8a15 15 0 0 1 20 0","M5 12a10 10 0 0 1 14 0","M8.5 15.5a5 5 0 0 1 7 0","M12 19h.01"],
  parking: ["M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z","M9 17V7h4a3 3 0 0 1 0 6H9"],
  air: ["M4 3h16a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z","M5 10h14","M17 6h2","M7 15c0 3-3 3-3 6","M12 15v6","M17 15c0 3 3 3 3 6"],
  heating: ["M12 3v2","M12 19v2","M3 12h2","M19 12h2","m5.6 5.6 1.4 1.4","m17 17 1.4 1.4","m5.6 18.4 1.4-1.4","m17 7 1.4-1.4","M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"],
  dining: ["M4 3v8a3 3 0 0 0 6 0V3","M7 3v18","M15 3v18","M15 3c6 0 7 9 0 10"],
  breakfast: ["M4 11h16","M6 11a6 6 0 0 1 12 0","M3 15h18","M8 19h8"],
  clock: ["M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z","M12 7v5l3 2"],
  service: ["M3 18h18","M5 15a7 7 0 0 1 14 0","M12 8V6","M10 6h4"],
  garden: ["M12 21v-9","M12 14C4 14 3 8 5 4c6 0 7 4 7 10Z","M12 17c0-7 3-11 8-11 1 6-1 11-8 11Z"],
  bath: ["M3 12h18v3a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-3Z","M6 12V6a3 3 0 0 1 6 0","M7 20v2","M17 20v2"],
  laundry: ["M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z","M5 8h14","M12 11a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z","M8 5h.01","M11 5h.01"],
  meeting: ["M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z","M17 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z","M2 20v-3a5 5 0 0 1 10 0v3","M13 20v-3a5 5 0 0 1 9 0v3"],
  pets: ["M12 12c-3 0-7 4-7 7 0 4 5 2 7 1 2 1 7 3 7-1 0-3-4-7-7-7Z","M5 6a2 3 0 1 0 0 6 2 3 0 1 0 0-6Z","M10 2a2 3 0 1 0 0 6 2 3 0 1 0 0-6Z","M15 2a2 3 0 1 0 0 6 2 3 0 1 0 0-6Z","M20 6a2 3 0 1 0 0 6 2 3 0 1 0 0-6Z"],
  key: ["M14 3a6 6 0 0 0-5.7 7.9L3 16v5h5v-3h3v-3l2.1-2.3A6 6 0 1 0 14 3Z","M16 7h.01"],
  map: ["m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2V5Z","M9 3v16","M15 5v16"],
};

export function ServiceIcon({ icon }: { icon: string }) {
  return <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {(paths[icon] || paths.service).map((d, index) => <path key={index} d={d} />)}
  </svg>;
}

export default function ServiceTiles({title,items,href,action}:{title:string;items:{name:string;icon:string}[];href:string;action:string}){return <div className="amenities-content"><h2 className="amenities-heading">{title}</h2><ul className="hotel-amenity-grid">{items.map(service=><li key={service.name} className="hotel-amenity-item"><ServiceIcon icon={service.icon}/><span>{service.name}</span></li>)}</ul><div className="amenities-action"><a href={href} className="amenities-all-button">{action}</a></div></div>}
