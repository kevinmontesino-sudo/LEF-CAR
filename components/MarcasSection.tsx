import Link from "next/link";
import { CONFIG } from "@/config";
import BrandLogo from "./BrandLogo";

export default function MarcasSection() {
  return (
    <section className="bg-black py-[80px] min-[861px]:py-[120px] px-6 min-[861px]:px-16 text-center" id="marcas">
      <h2 className="text-white text-[clamp(22px,2.2vw,32px)] font-medium tracking-[0.34em] uppercase indent-[0.34em] mb-[16px]">
        Nuestras Marcas
      </h2>
      <p className="text-[#888] text-[12px] font-bold tracking-[0.2em] uppercase mb-[64px]">
        Seleccioná un fabricante para explorar sus modelos
      </p>
      <div className="grid grid-cols-2 min-[861px]:grid-cols-5 max-w-[1200px] mx-auto">
        {CONFIG.marcas.map((marca) => (
          <Link
            key={marca.id}
            href={`/marcas/${marca.slug}`}
            title={marca.nombre}
            className="group flex items-center justify-center h-[130px] border border-white/[0.12] -m-[0.5px] hover:bg-white/[0.06] transition-colors duration-300"
          >
            <BrandLogo slug={marca.slug} nombre={marca.nombre} size={46} />
          </Link>
        ))}
      </div>
    </section>
  );
}
