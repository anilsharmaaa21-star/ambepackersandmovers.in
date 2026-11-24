import { site } from "@/data/site";

export const telHref = (tel: string = site.phone.tel) => `tel:${tel}`;

export const whatsappHref = (text = "Hi Ambe Packers and Movers, I need a quote for my move.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
