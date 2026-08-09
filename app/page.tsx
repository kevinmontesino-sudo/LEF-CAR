import Hero from "@/components/Hero";

// Home = presentación pura, sin scroll: solo el hero acordeón a pantalla completa.
// Todo el contenido vive en sus propias páginas (/0km, /usados, /marcas, /local, /nosotros).
export default function Home() {
  return (
    <div className="h-screen overflow-hidden">
      <Hero />
    </div>
  );
}
