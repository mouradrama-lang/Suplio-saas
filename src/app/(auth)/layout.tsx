import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/ui/logo";

export const metadata: Metadata = {
  title: "Espace compte",
};

export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-10">
      <div className="mb-6 flex justify-center">
        <Logo size="lg" href="/" />
      </div>
      {children}
      <p className="mt-6 text-center text-xs text-deep/50">
        <Link href="/" className="hover:text-brand-dark">
          ← Retour à l&apos;accueil
        </Link>
      </p>
    </div>
  );
}
