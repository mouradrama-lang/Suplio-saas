"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { btnPrimary, inputClasses } from "@/components/ui/badge";
import { wilayas } from "@/lib/wilayas";

type Role = "buyer" | "supplier";

export default function InscriptionForm() {
  const router = useRouter();
  const [role, setRole] = useState<Role>("buyer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [wilaya, setWilaya] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [needsConfirmation, setNeedsConfirmation] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    const supabase = createClient();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          role,
          full_name: fullName,
          company_name: role === "supplier" ? companyName : "",
          phone,
          wilaya,
        },
      },
    });
    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }
    if (data.session) {
      router.push(role === "supplier" ? "/vendeur" : "/acheteur");
      router.refresh();
      return;
    }
    setNeedsConfirmation(true);
    setLoading(false);
  }

  if (needsConfirmation) {
    return (
      <div className="rounded-2xl border border-deep/10 bg-white p-6 text-center shadow-sm">
        <p className="text-4xl" aria-hidden="true">
          📧
        </p>
        <h1 className="mt-3 text-xl font-extrabold text-deep">
          Confirmez votre e-mail
        </h1>
        <p className="mt-2 text-sm text-deep/70">
          Un lien de confirmation a été envoyé à{" "}
          <strong className="text-deep">{email}</strong>. Ouvrez-le pour
          activer votre compte, puis connectez-vous.
        </p>
        <Link href="/connexion" className={`${btnPrimary} mt-5`}>
          Aller à la connexion
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-deep/10 bg-white p-6 shadow-sm">
      <h1 className="text-xl font-extrabold text-deep">Créer un compte</h1>
      <p className="mt-1 text-sm text-deep/60">
        Gratuit, en quelques minutes.
      </p>

      <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl bg-deep/5 p-1.5">
        {(
          [
            { value: "buyer", label: "🛒 Acheteur" },
            { value: "supplier", label: "🏭 Fournisseur" },
          ] as const
        ).map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => setRole(option.value)}
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
              role === option.value
                ? "bg-white text-deep shadow-sm"
                : "text-deep/60 hover:text-deep"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div>
          <label htmlFor="fullName" className="mb-1 block text-xs font-semibold text-deep/70">
            Nom complet
          </label>
          <input
            id="fullName"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={inputClasses}
            placeholder="Votre nom et prénom"
            autoComplete="name"
          />
        </div>

        {role === "supplier" && (
          <div>
            <label htmlFor="companyName" className="mb-1 block text-xs font-semibold text-deep/70">
              Nom de l&apos;entreprise
            </label>
            <input
              id="companyName"
              required
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className={inputClasses}
              placeholder="Ex. Atlas Distribution"
            />
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="wilaya" className="mb-1 block text-xs font-semibold text-deep/70">
              Wilaya
            </label>
            <select
              id="wilaya"
              required
              value={wilaya}
              onChange={(e) => setWilaya(e.target.value)}
              className={inputClasses}
            >
              <option value="" disabled>
                Choisir…
              </option>
              {wilayas.map((w) => (
                <option key={w.code} value={w.name}>
                  {String(w.code).padStart(2, "0")} — {w.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="phone" className="mb-1 block text-xs font-semibold text-deep/70">
              Téléphone
            </label>
            <input
              id="phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={inputClasses}
              placeholder="05 55 00 00 00"
              autoComplete="tel"
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-xs font-semibold text-deep/70">
            E-mail
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClasses}
            placeholder="vous@exemple.com"
            autoComplete="email"
          />
        </div>

        <div>
          <label htmlFor="password" className="mb-1 block text-xs font-semibold text-deep/70">
            Mot de passe
          </label>
          <input
            id="password"
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClasses}
            placeholder="8 caractères minimum"
            autoComplete="new-password"
          />
        </div>

        {error && (
          <p className="rounded-xl bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
            {error}
          </p>
        )}

        <button type="submit" disabled={loading} className={`${btnPrimary} w-full disabled:opacity-60`}>
          {loading ? "Création du compte…" : "Créer mon compte"}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-deep/60">
        Déjà inscrit ?{" "}
        <Link href="/connexion" className="font-semibold text-brand-dark hover:underline">
          Connectez-vous
        </Link>
      </p>
    </div>
  );
}
