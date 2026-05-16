import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import PageTransition from "@/components/PageTransition";

export default async function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) redirect("/");

  return (
    <>
      <Navbar userName={session.user.name} isAdmin={session.user.role === "ADMIN"} />
      <main className="max-w-7xl mx-auto px-4 py-6 w-full min-h-screen">
        <PageTransition>{children}</PageTransition>
      </main>
    </>
  );
}
