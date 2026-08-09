export const CONFIG = {
  nombreConcesionaria: "LEF-CAR",
  whatsappNumber: "5491100000000", // Reemplazar por el número real en producción
  telefono: "+54 11 4000-0000",
  direccion: "Av. Ejemplo 1234, Buenos Aires",
  horariosDetallados: [
    { dia: "Lunes a Viernes", horario: "09:00 - 19:00 hs" },
    { dia: "Sábados", horario: "09:00 - 13:00 hs" },
    { dia: "Domingos y Feriados", horario: "Cerrado" },
  ],
  googleMapsUrl: "https://maps.google.com",
  marcas: [
    { nombre: "Jeep", id: "jeep", slug: "jeep" },
    { nombre: "Renault", id: "renault", slug: "renault" },
    { nombre: "Chevrolet", id: "chevrolet", slug: "chevrolet" },
    { nombre: "Nissan", id: "nissan", slug: "nissan" },
    { nombre: "BAIC", id: "baic", slug: "baic" },
    { nombre: "Volkswagen", id: "volkswagen", slug: "volkswagen" },
    { nombre: "Toyota", id: "toyota", slug: "toyota" },
    { nombre: "Chery", id: "chery", slug: "chery" },
    { nombre: "Fiat", id: "fiat", slug: "fiat" },
    { nombre: "Ford", id: "ford", slug: "ford" },
    { nombre: "RAM", id: "ram", slug: "ram" },
  ] as const,
};

export const buildWhatsAppLink = (text?: string) => {
  const base = `https://wa.me/${CONFIG.whatsappNumber}`;
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text)}`;
};
