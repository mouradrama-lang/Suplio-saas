import type { Metadata } from "next";
import { btnPrimary, inputClasses } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez l'équipe SUPLIO : inscription fournisseur, assistance commerciale et support.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-deep">Contact & assistance</h1>
      <p className="mt-2 max-w-2xl text-sm text-deep/60">
        Une question, une envie de rejoindre SUPLIO comme fournisseur ou
        acheteur ? Écrivez-nous, nous répondons sous 48 h ouvrées.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-5">
        <div className="md:col-span-3">
          <form
            action="mailto:contact@suplio.dz"
            method="post"
            encType="text/plain"
            className="rounded-2xl border border-deep/10 bg-white p-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="nom"
                  className="mb-1 block text-xs font-semibold text-deep/70"
                >
                  Nom complet
                </label>
                <input
                  id="nom"
                  name="nom"
                  required
                  className={inputClasses}
                  placeholder="Votre nom"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-1 block text-xs font-semibold text-deep/70"
                >
                  E-mail
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className={inputClasses}
                  placeholder="vous@exemple.com"
                />
              </div>
            </div>
            <div className="mt-4">
              <label
                htmlFor="profil"
                className="mb-1 block text-xs font-semibold text-deep/70"
              >
                Vous êtes
              </label>
              <select id="profil" name="profil" className={inputClasses}>
                <option>Commerçant / acheteur</option>
                <option>Fabricant / fournisseur</option>
                <option>Grossiste / distributeur</option>
                <option>Importateur</option>
                <option>Autre</option>
              </select>
            </div>
            <div className="mt-4">
              <label
                htmlFor="message"
                className="mb-1 block text-xs font-semibold text-deep/70"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className={inputClasses}
                placeholder="Votre message…"
              />
            </div>
            <button type="submit" className={`${btnPrimary} mt-5 w-full`}>
              Envoyer le message
            </button>
            <p className="mt-2 text-center text-xs text-deep/50">
              Le formulaire ouvre votre application e-mail. Un formulaire
              connecté arrivera avec la phase authentification.
            </p>
          </form>
        </div>

        <aside className="space-y-4 md:col-span-2">
          <div className="rounded-2xl border border-deep/10 bg-white p-5">
            <h2 className="text-sm font-bold text-deep">E-mail</h2>
            <a
              href="mailto:contact@suplio.dz"
              className="mt-1 block text-sm font-semibold text-brand-dark hover:underline"
            >
              contact@suplio.dz
            </a>
          </div>
          <div className="rounded-2xl border border-deep/10 bg-white p-5">
            <h2 className="text-sm font-bold text-deep">Zone de lancement</h2>
            <p className="mt-1 text-sm text-deep/70">
              Alger, Algérie
            </p>
            <p className="mt-1 text-xs text-deep/50">
              Extension progressive aux autres wilayas.
            </p>
          </div>
          <div className="rounded-2xl bg-accent-light p-5">
            <h2 className="text-sm font-bold text-accent-dark">
              Fournisseurs
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-deep/70">
              L&apos;inscription fournisseur est gratuite au lancement. Mentionnez
              « Fournisseur » dans votre message pour être prioritaire.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
