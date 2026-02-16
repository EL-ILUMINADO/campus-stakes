import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { redirect } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DeleteAccountModal } from "@/components/dashboard/DeleteAccountModal";
import { ProfileForm } from "@/components/dashboard/ProfileForm";

export default async function SettingsPage() {
  const { getUser } = getKindeServerSession();
  const user = await getUser();

  if (!user) {
    redirect("/");
  }

  // Fetch current user details from DB to pre-fill form
  const dbUser = await db.query.users.findFirst({
    where: eq(users.id, user.id),
  });

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-white font-space-grotesk">
          Settings
        </h2>
        <p className="text-zinc-400">
          Manage your profile and account preferences.
        </p>
      </div>

      {/* Profile Form */}
      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader>
          <CardTitle className="text-lg font-space-grotesk text-white">
            Profile
          </CardTitle>
          <CardDescription className="text-zinc-500">
            Update your personal information.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ProfileForm
            firstName={dbUser?.firstName || user.given_name || ""}
            lastName={dbUser?.lastName || user.family_name || ""}
          />
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="bg-zinc-950/50 border-red-900/30 border">
        <CardHeader>
          <CardTitle className="text-lg font-space-grotesk text-red-500">
            Danger Zone
          </CardTitle>
          <CardDescription className="text-zinc-500">
            Irreversible actions for your account.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium text-zinc-300">Delete Account</p>
            <p className="text-xs text-zinc-500">
              Permanently delete your account and all data.
            </p>
          </div>
          <DeleteAccountModal />
        </CardContent>
      </Card>
    </div>
  );
}
