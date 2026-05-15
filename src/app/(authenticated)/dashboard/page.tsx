import { auth } from "@/lib/auth";

export default async function DashboardPage() {
  const session = await auth();
  const user = session?.user;

  return (
    <h1 className="text-2xl font-bold">
      Welcome, {user?.name ?? "User"}!
    </h1>
  );
}
