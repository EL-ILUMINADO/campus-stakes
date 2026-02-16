import { getUsersWithDetails } from "@/app/actions/admin";
import { UsersTable } from "@/components/admin/UsersTable";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Users } from "lucide-react";

interface SearchParams {
  page?: string;
  search?: string;
}

export default async function ManageUsersPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const page = Number(searchParams.page) || 1;
  const search = searchParams.search || "";

  const { users, total, totalPages } = await getUsersWithDetails(
    page,
    20,
    search,
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Manage Users</h1>
        <p className="text-zinc-400 mt-2">
          View and manage user accounts, suspend or ban users
        </p>
      </div>

      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              All Users ({total.toLocaleString()})
            </CardTitle>
            <form className="w-full max-w-sm">
              <Input
                name="search"
                placeholder="Search by email or name..."
                defaultValue={search}
                className="bg-zinc-800 border-zinc-700"
              />
            </form>
          </div>
        </CardHeader>
        <CardContent>
          <UsersTable
            users={users}
            currentPage={page}
            totalPages={totalPages}
            search={search}
          />
        </CardContent>
      </Card>
    </div>
  );
}
