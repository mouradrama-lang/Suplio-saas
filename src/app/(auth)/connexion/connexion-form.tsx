"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { btnPrimary, inputClasses } from "@/components/ui/badge";
import { getProfileById, dashboardPathForRole } from "@/lib/profiles";
import type { Profile } from "@/lib/types";

export default function ConnexionForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const confirmationError = searchParams.get("erreur") === "confirmation";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    const supabase = createClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      setError(
        error.message === "Invalid login credentials"
          ? "E-mail ou mot de passe incorrect."
          : error.message,
      );
      setLoading(false);
      return;
    }
    const profile = await getProfileById(supabase, data.user.id);
    router.push(dashboardPathForRole(profile?.role));
    router.refresh();
  }

  return (
    <div className="rounded-2xl border border-deep/10 bg-white p-6 shadow-sm">
      <h1 className="text-xl font-extrabold text-deep">Connexion</h1>
      <p className="mt-1 text-sm text-deep/60">
        Accédez à votre espace acheteur ou fournisseur.
      </p>

      {confirmationError && (
        <p className="mt-4 rounded-xl bg-accent-light px-4 py-3 text-xs text-accent-dark">
          Lien de confirmation invalide ou expiré. Connectez-vous
          normalement, ou demandez un nouvel e-mail de confirmation en vous
          réinscrivant.
        </p>
      )}

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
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
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClasses}
            placeholder="••••••••"
            autoComplete="current-password"
          />
        </div>
        {error && (
          <p className="rounded-xl bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
            {error}
          </p>
        )}
        <button type="submit" disabled={loading} className={`${btnPrimary} w-full disabled:opacity-60`}>
          {loading ? "Connexion…" : "Se connecter"}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-deep/60">
        Pas encore de compte ?{" "}
        <Link href="/inscription" className="font-semibold text-brand-dark hover:underline">
          Inscrivez-vous
        </Link>
      </p>
    </div>
  );
}
