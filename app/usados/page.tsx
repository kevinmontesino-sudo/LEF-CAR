import vehiculosData from "@/data/vehiculos.json";
import { Vehiculo } from "@/components/FichaVehiculo";
import CatalogoVehiculos from "@/components/CatalogoVehiculos";
import CatHead from "@/components/CatHead";

export const metadata = {
  title: "Usados Seleccionados | LEF-CAR Automotores",
  description:
    "Explorá nuestro catálogo de vehículos usados seleccionados. Calidad garantizada e inspeccionada.",
};

export default function UsadosPage() {
  const vehiculosUsados = (vehiculosData as Vehiculo[]).filter(
    (v) => v.condicion === "usado"
  );

  return (
    <main className="bg-white min-h-screen">
      <CatHead
        title="Usados Seleccionados"
        subtitle="Unidades inspeccionadas con garantía LEF-CAR"
        image="/hero/usados.png"
      />
      <CatalogoVehiculos vehiculos={vehiculosUsados} />
    </main>
  );
}
