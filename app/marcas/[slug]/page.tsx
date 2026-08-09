import { notFound } from "next/navigation";
import Link from "next/link";
import { CONFIG } from "@/config";
import vehiculosData from "@/data/vehiculos.json";
import FichaVehiculo, { Vehiculo } from "@/components/FichaVehiculo";

interface BrandPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return CONFIG.marcas.map((m) => ({
    slug: m.slug,
  }));
}

export function generateMetadata({ params }: BrandPageProps) {
  const brand = CONFIG.marcas.find((m) => m.slug === params.slug.toLowerCase());
  if (!brand) return { title: "Marca no encontrada | LEF-CAR" };
  return {
    title: `Vehículos ${brand.nombre} | LEF-CAR Concesionaria`,
    description: `Conocé los modelos ${brand.nombre} 0 KM y Usados disponibles en LEF-CAR.`,
  };
}

export default function BrandSlugPage({ params }: BrandPageProps) {
  const brand = CONFIG.marcas.find((m) => m.slug === params.slug.toLowerCase());

  if (!brand) {
    notFound();
  }

  const vehiculosDeMarca = (vehiculosData as Vehiculo[]).filter(
    (v) => v.marca.toLowerCase() === brand.nombre.toLowerCase()
  );

  return (
    <main className="pt-[84px] bg-white min-h-screen">
      <div className="bg-black text-white px-6 py-16 text-center border-b border-line">
        <Link
          href="/marcas"
          className="inline-block text-[10px] font-bold tracking-[0.2em] uppercase text-muted hover:text-white mb-4 transition-colors"
        >
          ← Volver a Marcas
        </Link>
        <h1 className="text-[clamp(28px,3.2vw,44px)] font-extrabold tracking-[0.25em] uppercase">
          {brand.nombre}
        </h1>
        <p className="text-[12px] tracking-[0.15em] uppercase text-[#888] mt-2">
          {vehiculosDeMarca.length} {vehiculosDeMarca.length === 1 ? "modelo disponible" : "modelos disponibles"}
        </p>
      </div>

      {vehiculosDeMarca.map((vehiculo, index) => (
        <FichaVehiculo
          key={vehiculo.id}
          vehiculo={vehiculo}
          isAltBg={index % 2 === 1}
        />
      ))}

      {vehiculosDeMarca.length === 0 && (
        <div className="py-24 text-center px-6">
          <p className="text-muted uppercase tracking-[0.2em] text-sm mb-6">
            Actualmente no hay unidades disponibles en stock de {brand.nombre}.
          </p>
          <Link
            href="/marcas"
            className="inline-block bg-btn text-white px-8 py-4 text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-btn-hover transition-colors"
          >
            Explorar otras marcas
          </Link>
        </div>
      )}
    </main>
  );
}
