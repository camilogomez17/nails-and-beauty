import {location} from "./location";

export const asset = (number: number) => `/nails-and-spa/nails_and_spa_${number}.jpeg`;

export const storePhotos = [
  { src: asset(1), alt: "Manicure stations and wall displays of nail polish" },
  { src: asset(2), alt: "Manicure tables and pedicure chairs inside the salon" },
  { src: asset(3), alt: "Pedicure chairs beneath a floral wall painting" },
];

export const contact = {
  phone: "(929) 523-7869",
  phoneUrl: "tel:+19295237869",
  address: location.address,
  hours: location.hours,
};

export type MenuItem = { name: string; price: string; note?: string };

export const menus: { title: string; items: MenuItem[] }[] = [
  {
    title: "Manicure",
    items: [
      { name: "Regular", price: "$15" },
      { name: "Gel", price: "$30" },
      { name: "Dip Powder SNS", price: "$45" },
      { name: "Acrylic", price: "From $50", note: "Depending on size and design" },
      { name: "Fill-in", price: "$40" },
    ],
  },
  {
    title: "Pedicure",
    items: [
      { name: "Regular", price: "$30" },
      { name: "Gel", price: "$40" },
      { name: "Dip Powder SNS", price: "$45" },
      { name: "Acrylic", price: "From $50", note: "Depending on size and design" },
      { name: "Fill-in", price: "$40" },
    ],
  },
  {
    title: "Spa pedicure",
    items: [
      { name: "Green tea", price: "$70", note: "15-minute massage" },
      { name: "Lavender", price: "$60", note: "10-minute massage" },
      { name: "Lemon", price: "$55", note: "10-minute massage" },
      { name: "Pomegranate", price: "$50", note: "10-minute massage" },
      { name: "Special spa + gel pedicure", price: "+$20" },
    ],
  },
  {
    title: "Additional services",
    items: [
      { name: "French tips", price: "+$5" },
      { name: "Cat-eye effect", price: "+$10" },
      { name: "Chrome effect", price: "+$10" },
      { name: "Shine buff", price: "+$5" },
      { name: "Polish change (regular)", price: "+$10" },
      { name: "Polish change (gel, powder, acrylic)", price: "+$15" },
      { name: "Fill-in", price: "+$40" },
      { name: "Nail repair (gel, powder, acrylic)", price: "+$8" },
      { name: "Acrylic or dip powder removal", price: "+$15" },
      { name: "Callus removal", price: "+$10" },
      { name: "Paraffin wax", price: "+$10" },
    ],
  },
];
