import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildWhatsAppLink } from "@/config";
import vehiculosData from "@/data/vehiculos.json";
import { Vehiculo } from "@/components/FichaVehiculo";

interface PageProps {
  params: {
    id: string;
  };
}

export function generateStaticParams() {
  const vehiculos = vehiculosData as Vehiculo[];
  return vehiculos.map((v) => ({
    id: v.id,
  }));
}

export default function VehiculoDetailPage({ params }: PageProps) {
  const vehiculos = vehiculosData as Vehiculo[];
  const vehiculo = vehiculos.find((v) => v.id === params.id);

  if (!vehiculo) {
    notFound();
  }

  const whatsappMessage = `Hola, me interesa solicitar más información sobre ${vehiculo.modelo} (${vehiculo.condicion === "0km" ? "0km" : vehiculo.anio}).`;
  const whatsappUrl = buildWhatsAppLink(whatsappMessage);

  return (
    <article className="max-w-6xl mx-auto px-6 py-12 md:py-20">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.15em] uppercase text-muted hover:text-ink transition-colors mb-8"
      >
        ← Volver al catálogo
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* GALERIA DE FOTOS */}
        <div className="space-y-4">
          {vehiculo.imagenes && vehiculo.imagenes.length > 0 ? (
            vehiculo.imagenes.map((imgUrl, index) => (
              <div
                key={index}
                className="relative h-[300px] md:h-[450px] w-full bg-[#dfe1e3] overflow-hidden"
              >
                <Image
                  src={imgUrl}
                  alt={`${vehiculo.modelo} foto ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority={index === 0}
                />
              </div>
            ))
          ) : (
            <div className="h-[350px] bg-[#dfe1e3] flex items-center justify-center text-[12px] tracking-[0.2em] text-[#9aa0a5] uppercase">
              Imágenes del vehículo
            </div>
          )}
        </div>

        {/* DETALLES Y CTA */}
        <div className="sticky top-28 space-y-8">
          <div>
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-muted block mb-2">
              {vehiculo.marca} · {vehiculo.condicion.toUpperCase()}
            </span>
            <h1 className="text-[32px] md:text-[42px] font-extrabold tracking-[0.06em] uppercase text-ink leading-tight">
              {vehiculo.modelo}
            </h1>
            <p className="text-[16px] text-muted mt-3">{vehiculo.tagline}</p>
          </div>

          <div className="border-t border-b border-line py-6 space-y-4">
            <h2 className="text-[12px] font-bold tracking-[0.2em] uppercase text-ink">
              Especificaciones
            </h2>
            <ul className="space-y-3">
              <li className="flex justify-between text-[14px]">
                <span className="text-muted">Condición:</span>
                <span className="font-bold text-ink uppercase">{vehiculo.condicion}</span>
              </li>
              <li className="flex justify-between text-[14px]">
                <span className="text-muted">Año:</span>
                <span className="font-bold text-ink">{vehiculo.anio}</span>
              </li>
              <li className="flex justify-between text-[14px]">
                <span className="text-muted">Kilometraje:</span>
                <span className="font-bold text-ink">
                  {vehiculo.km === 0 ? "0 km" : `${vehiculo.km.toLocaleString('es-AR')} km`}
                </span>
              </li>
              {vehiculo.specs.map((spec, i) => (
                <li key={i} className="flex justify-between text-[14px] pt-1">
                  <span className="text-muted">Detalle {i + 1}:</span>
                  <span className="font-medium text-ink">{spec}</span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-3 bg-btn text-white py-5 text-[12px] font-bold tracking-[0.2em] uppercase hover:bg-btn-hover transition-colors"
          >
            <span>→</span>
            <span>Consultar por este vehículo</span>
          </a>
        </div>
      </div>
    </article>
  );
}
