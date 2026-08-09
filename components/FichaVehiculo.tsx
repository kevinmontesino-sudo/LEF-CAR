import Image from "next/image";
import Link from "next/link";
import { buildWhatsAppLink } from "@/config";

export interface Vehiculo {
  id: string;
  marca: string;
  modelo: string;
  condicion: "0km" | "usado";
  tagline: string;
  specs: string[];
  anio: number;
  km: number;
  imagenes: string[];
}

interface FichaVehiculoProps {
  vehiculo: Vehiculo;
  isAltBg?: boolean;
}

export default function FichaVehiculo({ vehiculo, isAltBg = false }: FichaVehiculoProps) {
  const whatsappMessage = `Hola, me interesa ${vehiculo.modelo}`;
  const whatsappUrl = buildWhatsAppLink(whatsappMessage);
  const mainImage = vehiculo.imagenes && vehiculo.imagenes.length > 0 ? vehiculo.imagenes[0] : null;

  return (
    <section
      className={`grid grid-cols-1 min-[861px]:grid-cols-[44%_1fr] gap-[32px] min-[861px]:gap-[5%] items-center px-6 min-[861px]:px-0 min-[861px]:pl-16 py-[56px] min-[861px]:py-[80px] border-t border-line ${
        isAltBg ? "bg-bg-alt" : "bg-white"
      }`}
    >
      <div className="order-2 min-[861px]:order-1">
        <h3 className="text-[clamp(26px,2.4vw,34px)] font-extrabold tracking-[0.06em] uppercase mb-[14px] leading-tight">
          {vehiculo.modelo}
        </h3>
        <p className="text-[15px] text-muted mb-[22px]">
          {vehiculo.tagline}
        </p>
        <ul className="list-none mb-[34px] space-y-0">
          {vehiculo.specs.slice(0, 3).map((spec, index) => (
            <li key={index} className="text-[14px] text-ink py-[3px] pl-[18px] relative spec-bullet">
              {spec}
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-4 flex-wrap">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-[12px] bg-btn text-white px-[30px] py-[16px] text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-btn-hover transition-colors duration-200"
          >
            <span>→</span>
            <span>Consultar</span>
          </a>
          <Link
            href={`/vehiculo/${vehiculo.id}`}
            className="text-[11px] font-bold tracking-[0.15em] uppercase text-muted hover:text-ink transition-colors"
          >
            Ver fotos y detalles
          </Link>
        </div>
      </div>

      <div className="order-1 min-[861px]:order-2 relative h-[230px] min-[861px]:h-[420px] w-full bg-[#dfe1e3] flex items-center justify-center">
        {mainImage ? (
          <Image
            src={mainImage}
            alt={vehiculo.modelo}
            fill
            className="object-cover"
            sizes="(max-width: 860px) 100vw, 50vw"
          />
        ) : (
          <span className="text-[11px] font-bold tracking-[0.25em] text-[#9aa0a5] uppercase">
            Imagen del vehículo
          </span>
        )}
      </div>
    </section>
  );
}
