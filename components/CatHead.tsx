import Image from "next/image";

interface CatHeadProps {
  id?: string;
  title: string;
  subtitle: string;
  /** Foto de portada opcional: renderiza una banda oscura con la imagen de fondo.
   *  El nav de vidrio flota sobre ella y la refracta — nada de vacío blanco. */
  image?: string;
}

export default function CatHead({ id, title, subtitle, image }: CatHeadProps) {
  if (image) {
    return (
      <div id={id} className="relative h-[42vh] min-h-[320px] overflow-hidden bg-black">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover object-center"
          priority
        />
        {/* Gradiente para legibilidad del título y del nav */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/45" />

        <div className="absolute inset-x-0 bottom-0 px-6 min-[861px]:px-16 pb-10">
          <h1 className="text-white text-[clamp(24px,2.6vw,38px)] font-extrabold tracking-[0.24em] uppercase leading-tight">
            {title}
          </h1>
          <p className="text-white/70 text-[13px] mt-2 tracking-[0.05em]">{subtitle}</p>
        </div>
      </div>
    );
  }

  // Modo simple (sin foto): encabezado compacto original
  return (
    <div
      id={id}
      className="px-6 min-[861px]:px-16 pt-[90px] min-[861px]:pt-[110px] pb-8 min-[861px]:pb-[40px] border-b border-line scroll-mt-[76px]"
    >
      <h2 className="text-[clamp(22px,2vw,30px)] font-extrabold tracking-[0.24em] uppercase leading-tight">
        {title}
      </h2>
      <p className="text-[13px] text-muted mt-2 tracking-[0.05em]">{subtitle}</p>
    </div>
  );
}
