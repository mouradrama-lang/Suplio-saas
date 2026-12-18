import type { Metadata } from "next";
import InscriptionForm from "./inscription-form";

export const metadata: Metadata = {
  title: "Inscription",
  description:
    "Créez gratuitement votre compte acheteur ou fournisseur sur SUPLIO.",
};

export default function InscriptionPage() {
  return <InscriptionForm />;
}
