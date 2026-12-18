import Link from "next/link";
import Logo from "@/components/ui/logo";

const exploreLinks = [
  { href: "/catalogue", label: "Catalogue" },
  { href: "/categories", label: "Catégories" },
  { href: "/fournisseurs", label: "Fournisseurs" },
  { href: "/a-propos", label: "À propos de SUPLIO" },
];

export default function Footer() {
  return (
    <footer className="mt-16 bg-deep text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3">
        <div>
          <div className="inline-flex rounded-xl bg-white p-2">
            <Logo href="/" />
          </div>
          <p className="mt-3 text-sm font-semibold tracking-wide text-accent">
            CONNECT. SUPPLY. GROW.
          </p>
          <p className="mt-2 max-w-xs text-sm text-cream/70">
            La marketplace B2B qui connecte les commerçants algériens aux
            fournisseurs vérifiés. Premier lancement : Alger.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-cream/50">
            Explorer
          </h3>
          <ul className="mt-3 space-y-2">
            {exploreLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-cream/80 transition hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-cream/50">
            Contact
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-cream/80">
            <li>Alger, Algérie</li>
            <li>
              <a
                href="mailto:contact@suplio.dz"
                className="transition hover:text-accent"
              >
                contact@suplio.dz
              </a>
            </li>
            <li>
              <Link href="/contact" className="transition hover:text-accent">
                Devenir fournisseur
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-cream/50">
        © {new Date().getFullYear()} SUPLIO — Tous droits réservés.
      </div>
    </footer>
  );
}
