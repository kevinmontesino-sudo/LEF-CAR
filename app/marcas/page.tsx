import Link from "next/link";
import { CONFIG } from "@/config";
import CatHead from "@/components/CatHead";
import BrandLogo from "@/components/BrandLogo";
import vehiculosData from "@/data/vehiculos.json";
import { Vehiculo } from "@/components/FichaVehiculo";

export const metadata = {
  title: "Marcas | LEF-CAR Concesionaria Multimarca",
  description: "Seleccioná la marca de tu interés y descubrí todos los modelos disponibles en LEF-CAR.",
};

export default function MarcasIndexPage() {
  const vehiculos = vehiculosData as Vehiculo[];

  return (
    <main className="bg-black text-white min-h-screen">
      <CatHead
        title="Nuestras Marcas"
        subtitle="Explorá los modelos por cada fabricante"
        image="/hero/marcas.png"
      />
      
      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 min-[861px]:grid-cols-5 gap-px bg-white/10 border border-white/10">
          {CONFIG.marcas.map((marca) => {
            const count = vehiculos.filter(
              (v) => v.marca.toLowerCase() === marca.nombre.toLowerCase()
            ).length;

            return (
              <Link
                key={marca.id}
                href={`/marcas/${marca.slug}`}
                title={marca.nombre}
                className="group relative flex flex-col items-center justify-center p-10 bg-black hover:bg-[#11161d] transition-colors duration-300 min-h-[170px] gap-4"
              >
                <BrandLogo slug={marca.slug} nombre={marca.nombre} size={52} />
                <span className="text-[11px] font-medium tracking-[0.15em] text-[#888] uppercase">
                  {count} {count === 1 ? "unidad" : "unidades"}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
