import { auth } from "@/src/lib/auth";
import { headers } from "next/headers";
import { redirect } from "@/src/lib/i18n/navigation";
import { DashboardContent } from "@/src/components/dashboard-content";
import { Suspense } from "react";

export async function Dashboard({ locale }: { locale: string }) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect({ href: "/", locale });
    return null;
  }

  return <DashboardContent user={session.user.name as string} />;
}

export default async function DashboardPage(props: { params: Promise<{ locale: string }> }) {
  const params = await props.params;
  const { locale } = params;

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Dashboard locale={locale} />
    </Suspense>
  );
}
