import Image from "next/image";
import { CONFIG, buildWhatsAppLink } from "@/config";

export const metadata = {
  title: "Vení al Local | LEF-CAR Automotores",
  description:
    "Conocé LEF-CAR Automotores: nuestro local, nuestra historia, horarios de atención y contacto directo.",
};

export default function LocalPage() {
  return (
    <main className="bg-white">
      {/* ── HERO: FOTO REAL DEL LOCAL A PANTALLA COMPLETA ── */}
      <section className="relative h-[88vh] min-h-[560px] overflow-hidden">
        <Image
          src="/local/local.jpg"
          alt="El local de LEF-CAR Automotores"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Gradiente para legibilidad, estilo Land Rover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/40" />

        <div className="absolute inset-x-0 bottom-0 px-8 md:px-16 pb-16">
          <span className="block text-[11px] font-bold tracking-[0.35em] uppercase text-white/70 mb-4">
            {CONFIG.nombreConcesionaria} Automotores
          </span>
          <h1 className="text-white text-[clamp(30px,4.5vw,58px)] font-medium tracking-[0.28em] uppercase indent-[0.28em] leading-tight">
            Nuestro Local
          </h1>
          <p className="text-white/80 text-[14px] tracking-[0.08em] mt-4">
            {CONFIG.direccion}
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href={buildWhatsAppLink("Hola, quisiera coordinar una visita al local")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#111] px-8 py-4 text-[11px] font-bold tracking-[0.22em] uppercase hover:bg-white/85 transition-colors"
            >
              Coordinar visita
            </a>
            <a
              href={CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/50 text-white px-8 py-4 text-[11px] font-bold tracking-[0.22em] uppercase hover:border-white transition-colors"
            >
              Cómo llegar
            </a>
          </div>
        </div>
      </section>

      {/* ── QUIÉNES SOMOS ── */}
      <section className="px-8 md:px-16 py-24 max-w-[860px]">
        <span className="block text-[11px] font-bold tracking-[0.3em] uppercase text-muted mb-6">
          Quiénes somos
        </span>
        <p className="text-[clamp(18px,1.6vw,24px)] leading-relaxed text-ink font-medium">
          {/* TODO: reemplazar por el texto real de LEF-CAR */}
          En LEF-CAR creemos que comprar un auto se define cara a cara. Por eso
          nuestro local es el corazón del negocio: venís, lo ves, lo probás y
          te asesoramos sin vueltas.
        </p>
      </section>

      {/* ── DATOS RÁPIDOS ── */}
      <section className="px-8 md:px-16 py-14 bg-bg-alt border-y border-line grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <p className="text-[30px] font-extrabold tracking-wide">+XX</p>
          <p className="text-[11px] text-muted tracking-[0.2em] uppercase mt-1">Años en el rubro</p>
        </div>
        <div>
          <p className="text-[30px] font-extrabold tracking-wide">+XXX</p>
          <p className="text-[11px] text-muted tracking-[0.2em] uppercase mt-1">Autos entregados</p>
        </div>
        <div>
          <p className="text-[30px] font-extrabold tracking-wide">10</p>
          <p className="text-[11px] text-muted tracking-[0.2em] uppercase mt-1">Marcas que trabajamos</p>
        </div>
      </section>

      {/* ── VISITANOS: INFO + HORARIOS SOBRE FONDO OSCURO ── */}
      <section className="bg-[#0c0d0f] text-white px-8 md:px-16 py-24">
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 min-[861px]:grid-cols-2 gap-16">
          {/* Columna: datos + CTA */}
          <div className="flex flex-col justify-between">
            <div>
              <h2 className="text-[clamp(22px,2.2vw,32px)] font-medium tracking-[0.28em] uppercase indent-[0.28em] mb-10">
                Vení al local
              </h2>

              <div className="space-y-7">
                <div>
                  <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-white/50 block mb-1">
                    Dirección
                  </span>
                  <p className="text-[15px]">{CONFIG.direccion}</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-white/50 block mb-1">
                    Teléfono
                  </span>
                  <p className="text-[15px]">{CONFIG.telefono}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mt-12">
              <a
                href={buildWhatsAppLink("Hola, quisiera realizar una consulta")}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-[#111] px-8 py-4 text-[11px] font-bold tracking-[0.22em] uppercase hover:bg-white/85 transition-colors"
              >
                WhatsApp
              </a>
              <a
                href={CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/40 text-white px-8 py-4 text-[11px] font-bold tracking-[0.22em] uppercase hover:border-white transition-colors"
              >
                Cómo llegar
              </a>
            </div>
          </div>

          {/* Columna: horarios día por día */}
          <div className="border border-white/15 p-8 md:p-10">
            <h3 className="text-[12px] font-bold tracking-[0.25em] uppercase mb-8 pb-4 border-b border-white/15">
              Horarios de atención
            </h3>
            <div className="space-y-1">
              {CONFIG.horariosDetallados.map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center py-3 border-b border-white/10 last:border-b-0 text-[14px]"
                >
                  <span className="font-semibold uppercase tracking-[0.08em]">{item.dia}</span>
                  <span className="text-white/60">{item.horario}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
