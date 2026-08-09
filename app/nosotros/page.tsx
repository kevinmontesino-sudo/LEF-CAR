import { redirect } from "next/navigation";

// "Sobre nosotros" y "Vení al local" se unificaron en una sola página.
export default function NosotrosPage() {
  redirect("/local");
}
