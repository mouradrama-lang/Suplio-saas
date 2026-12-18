"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { btnAccent } from "@/components/ui/badge";
import { getProfileById, dashboardPathForRole } from "@/lib/profiles";
import type { User } from "@supabase/supabase-js";

export default function AuthMenu() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();

    async function loadSession() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user);
      if (user) {
        const profile = await getProfileById(supabase, user.id);
        setRole(profile?.role);
      }
      setLoading(false);
    }

    loadSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (!session?.user) setRole(undefined);
    });

    return () => subscription.unsubscribe();
  }, []);

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    setUser(null);
    setRole(undefined);
    router.push("/");
    router.refresh();
  }

  if (loading) {
    return <div className="h-9 w-40 animate-pulse rounded-xl bg-deep/10" />;
  }

  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Link
          href="/connexion"
          className="rounded-xl px-3 py-2 text-sm font-semibold text-deep/80 transition hover:bg-deep/5"
        >
          Connexion
        </Link>
        <Link href="/inscription" className={btnAccent}>
          Inscription
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Link
        href={dashboardPathForRole(role)}
        className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark"
      >
        Mon espace
      </Link>
      <button
        type="button"
        onClick={handleLogout}
        className="rounded-xl px-3 py-2 text-sm font-semibold text-deep/70 transition hover:bg-deep/5 hover:text-deep"
      >
        Déconnexion
      </button>
    </div>
  );
}
