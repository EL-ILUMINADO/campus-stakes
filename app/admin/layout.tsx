import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import Link from "next/link";
import { LayoutDashboard, Users, DollarSign, Trophy } from "lucide-react";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { getUser } = getKindeServerSession();
  const kindeUser = await getUser();

  if (!kindeUser || !kindeUser.id) {
    redirect("/");
  }

  const user = await db.query.users.findFirst({
    where: eq(users.id, kindeUser.id),
  });

  if (!user || user.role !== "ADMIN") {
    redirect("/dashboard");
  }

  const navItems = [
    {
      name: "Dashboard",
      href: "/admin",
      icon: LayoutDashboard,
    },
    {
      name: "Manage Users",
      href: "/admin/users",
      icon: Users,
    },
    {
      name: "Payouts",
      href: "/admin/payouts",
      icon: DollarSign,
    },
    {
      name: "Matches",
      href: "/admin/matches",
      icon: Trophy,
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-zinc-900 border-r border-zinc-800">
          <div className="flex flex-col flex-1 overflow-y-auto">
            <div className="flex items-center justify-center h-16 px-4 border-b border-zinc-800">
              <h1 className="text-xl font-bold bg-linear-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                Admin Panel
              </h1>
            </div>
            <nav className="flex-1 px-4 py-6 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors hover:bg-zinc-800 text-zinc-300 hover:text-white"
                >
                  <item.icon className="w-5 h-5" />
                  {item.name}
                </Link>
              ))}
            </nav>
            <div className="p-4 border-t border-zinc-800">
              <Link
                href="/dashboard"
                className="flex items-center gap-2 px-4 py-2 text-sm text-zinc-400 hover:text-white transition-colors"
              >
                ← Back to User Dashboard
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="lg:pl-64 flex-1">
          <main className="py-8 px-4 sm:px-6 lg:px-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
