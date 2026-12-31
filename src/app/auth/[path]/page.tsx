import Link from "next/link";
import { notFound } from "next/navigation";
import { AuthView } from "@neondatabase/auth/react";

// Password pages linked from the sign-in form (sign-in/sign-up have own routes)
const VIEWS = {
  "forgot-password": "FORGOT_PASSWORD",
  "reset-password": "RESET_PASSWORD",
} as const;

export default async function PasswordPage({
  params,
}: {
  params: Promise<{ path: string }>;
}) {
  const { path } = await params;
  if (!(path in VIEWS)) notFound();

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800 p-6">
          <AuthView view={VIEWS[path as keyof typeof VIEWS]} />
        </div>
        <p className="text-center mt-6 text-sm text-gray-500 dark:text-gray-400">
          <Link href="/auth/sign-in" className="hover:text-blue-600 transition-colors">
            ← Back to sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
