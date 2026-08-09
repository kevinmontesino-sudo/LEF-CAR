import vehiculosData from "@/data/vehiculos.json";
import { Vehiculo } from "@/components/FichaVehiculo";
import CatalogoVehiculos from "@/components/CatalogoVehiculos";
import CatHead from "@/components/CatHead";

export const metadata = {
  title: "Vehículos 0 KM | LEF-CAR Automotores",
  description:
    "Descubrí la línea completa de vehículos 0 KM en LEF-CAR. Modelos con entrega inmediata de las mejores marcas.",
};

export default function CeroKmPage() {
  const vehiculos0km = (vehiculosData as Vehiculo[]).filter(
    (v) => v.condicion === "0km"
  );

  return (
    <main className="bg-white min-h-screen">
      <CatHead
        title="Catálogo 0 KM"
        subtitle="Modelos nuevos con entrega inmediata"
        image="/hero/0km.jpg"
      />
      <CatalogoVehiculos vehiculos={vehiculos0km} />
    </main>
  );
}
