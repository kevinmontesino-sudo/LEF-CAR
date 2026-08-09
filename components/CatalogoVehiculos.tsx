"use client";

import { useMemo, useState } from "react";
import FichaVehiculo, { Vehiculo } from "./FichaVehiculo";

// El campo categoria es opcional en vehiculos.json:
// "categoria": "camioneta" | "suv" | "sedan" | "hatchback" | ...
type VehiculoConCategoria = Vehiculo & { categoria?: string };

interface CatalogoVehiculosProps {
  vehiculos: VehiculoConCategoria[];
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export default function CatalogoVehiculos({ vehiculos }: CatalogoVehiculosProps) {
  const [marcaSel, setMarcaSel] = useState<string | null>(null);
  const [catSel, setCatSel] = useState<string | null>(null);

  // Marcas y categorías presentes en el stock actual (se arman solas desde el JSON)
  const marcas = useMemo(
    () => Array.from(new Set(vehiculos.map((v) => v.marca))).sort(),
    [vehiculos]
  );
  const categorias = useMemo(
    () =>
      Array.from(
        new Set(vehiculos.map((v) => v.categoria).filter(Boolean) as string[])
      ).sort(),
    [vehiculos]
  );

  const filtrados = vehiculos.filter(
    (v) =>
      (!marcaSel || v.marca === marcaSel) &&
      (!catSel || v.categoria === catSel)
  );

  // Agrupar por marca, respetando el orden alfabético
  const grupos = useMemo(() => {
    const map = new Map<string, VehiculoConCategoria[]>();
    for (const v of filtrados) {
      if (!map.has(v.marca)) map.set(v.marca, []);
      map.get(v.marca)!.push(v);
    }
    return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
  }, [filtrados]);

  const linkBase =
    "text-[11px] font-bold tracking-[0.18em] uppercase whitespace-nowrap pb-1 border-b-2 transition-colors duration-200";
  const linkOff = "text-muted border-transparent hover:text-ink";
  const linkOn = "text-ink border-[#B4283C]";

  return (
    <div>
      {/* ── FILTROS: fila de texto minimalista, integrada al encabezado ── */}
      <div className="px-6 md:px-16 py-8 border-b border-line space-y-5">
        {/* Marcas */}
        <div className="flex items-baseline gap-x-7 gap-y-3 flex-wrap">
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-muted/60 shrink-0">
            Marca
          </span>
          <button
            onClick={() => setMarcaSel(null)}
            className={`${linkBase} ${marcaSel === null ? linkOn : linkOff}`}
          >
            Todas
          </button>
          {marcas.map((m) => (
            <button
              key={m}
              onClick={() => setMarcaSel(marcaSel === m ? null : m)}
              className={`${linkBase} ${marcaSel === m ? linkOn : linkOff}`}
            >
              {m}
            </button>
          ))}
        </div>

        {/* Categorías — solo aparece si el JSON tiene el campo */}
        {categorias.length > 0 && (
          <div className="flex items-baseline gap-x-7 gap-y-3 flex-wrap">
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-muted/60 shrink-0">
              Tipo
            </span>
            <button
              onClick={() => setCatSel(null)}
              className={`${linkBase} ${catSel === null ? linkOn : linkOff}`}
            >
              Todos
            </button>
            {categorias.map((c) => (
              <button
                key={c}
                onClick={() => setCatSel(catSel === c ? null : c)}
                className={`${linkBase} ${catSel === c ? linkOn : linkOff}`}
              >
                {cap(c)}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ── CATÁLOGO AGRUPADO POR MARCA ── */}
      {grupos.map(([marca, autos]) => (
        <section key={marca}>
          <p className="px-6 md:px-16 pt-14 pb-0 text-[12px] font-bold tracking-[0.3em] uppercase text-muted">
            {marca}
            <span className="ml-3 text-[10px] text-muted/60 tracking-[0.15em]">
              {autos.length} {autos.length === 1 ? "unidad" : "unidades"}
            </span>
          </p>
          {autos.map((vehiculo, i) => (
            <FichaVehiculo key={vehiculo.id} vehiculo={vehiculo} isAltBg={i % 2 === 1} />
          ))}
        </section>
      ))}

      {filtrados.length === 0 && (
        <div className="py-24 text-center">
          <p className="text-muted uppercase tracking-[0.2em] text-sm mb-4">
            No hay unidades con ese filtro en este momento.
          </p>
          <button
            onClick={() => {
              setMarcaSel(null);
              setCatSel(null);
            }}
            className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#B4283C] border-b border-[#B4283C] pb-0.5"
          >
            Limpiar filtros
          </button>
        </div>
      )}
    </div>
  );
}
