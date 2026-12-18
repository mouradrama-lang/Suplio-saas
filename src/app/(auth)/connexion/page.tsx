import type { Metadata } from "next";
import { Suspense } from "react";
import ConnexionForm from "./connexion-form";

export const metadata: Metadata = {
  title: "Connexion",
  description: "Connectez-vous à votre espace SUPLIO.",
};

export default function ConnexionPage() {
  return (
    <Suspense>
      <ConnexionForm />
    </Suspense>
  );
}
