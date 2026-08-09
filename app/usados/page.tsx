import vehiculosData from "@/data/vehiculos.json";
import { Vehiculo } from "@/components/FichaVehiculo";
import CatalogoVehiculos from "@/components/CatalogoVehiculos";
import CatHead from "@/components/CatHead";

export const metadata = {
  title: "Usados Seleccionados | LEF-CAR Automotores",
  description:
    "Usados seleccionados en LEF-CAR, Viedma. Mirá el catálogo y consultanos por WhatsApp.",
};

export default function UsadosPage() {
  const vehiculosUsados = (vehiculosData as Vehiculo[]).filter(
    (v) => v.condicion === "usado"
  );

  return (
    <main className="bg-white min-h-screen">
      <CatHead
        title="Usados Seleccionados"
        subtitle="Unidades a la vista en Tucumán 588, Viedma"
        image="/hero/usados.jpg"
      />
      <CatalogoVehiculos vehiculos={vehiculosUsados} />
    </main>
  );
}
