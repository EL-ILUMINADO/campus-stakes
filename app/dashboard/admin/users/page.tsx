import { getUsersWithDetails } from "@/app/actions/admin";
import { UsersTable } from "@/components/dashboard/admin/UsersTable";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users } from "lucide-react";
import { DebouncedSearch } from "@/components/dashboard/admin/DebouncedSearch";
import { Pagination } from "@/components/dashboard/admin/Pagination";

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
          View and manage all user accounts with complete details
        </p>
      </div>

      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              All Users ({total.toLocaleString()})
            </CardTitle>
            <div className="w-full sm:w-80">
              <DebouncedSearch
                placeholder="Search by email or name..."
                defaultValue={search}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <UsersTable
            users={users}
            currentPage={page}
            totalPages={totalPages}
            search={search}
          />
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            baseUrl="/dashboard/admin/users"
          />
        </CardContent>
      </Card>
    </div>
  );
}
