// Datos de contacto del taller. Un solo lugar para cambiarlos.
export const instagram = "https://www.instagram.com/todomecanicaexpress/";
export const facebook = "https://www.facebook.com/p/Todo-MecanicaExpress-100095188005309/";
export const tiktok = "https://www.tiktok.com/@todomecanicaexpress";

export const address = "Camino vecinal, parcela 10, Barrancas, San Felipe, Valparaíso";
export const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

// Se configura en web/.env.local y en Netlify: 56 seguido de nueve dígitos.
const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim();
export const whatsappReady = Boolean(whatsappNumber && /^56\d{9}$/.test(whatsappNumber));

// Mientras no haya un número válido, el contacto lleva a Instagram.
export function contactLink(message: string) {
  return whatsappReady
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    : instagram;
}
