import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/dashboard/AppSidebar";
import { Separator } from "@/components/ui/separator";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { getUser } = getKindeServerSession();
  const kindeUser = await getUser();

  if (!kindeUser) {
    redirect("/");
  }

  // Fetch user role from database
  const dbUser = await db.query.users.findFirst({
    where: eq(users.id, kindeUser.id),
  });

  const isAdmin = dbUser?.role === "ADMIN";

  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar user={kindeUser} isAdmin={isAdmin} />
      <SidebarInset className="bg-zinc-950 min-h-screen">
        <header className="flex h-16 shrink-0 items-center gap-2 border-b border-zinc-800 px-4">
          <SidebarTrigger className="-ml-1 text-zinc-400 hover:text-white" />
          <Separator orientation="vertical" className="mr-2 h-4 bg-zinc-800" />
          <h1 className="font-space-grotesk font-bold text-lg text-white">
            My Dashboard
          </h1>
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0 mt-4 max-w-7xl mx-auto w-full">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
