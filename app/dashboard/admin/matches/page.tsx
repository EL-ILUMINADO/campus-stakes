import { getAllMatches } from "@/app/actions/admin";
import { MatchesTable } from "@/components/dashboard/admin/MatchesTable";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DebouncedSearch } from "@/components/dashboard/admin/DebouncedSearch";
import { Pagination } from "@/components/dashboard/admin/Pagination";

interface SearchParams {
  tab?: string;
  page?: string;
  search?: string;
}

export default async function AllMatchesPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const activeTab =
    (searchParams.tab as "all" | "live" | "past" | "upcoming") || "all";
  const page = Number(searchParams.page) || 1;
  const search = searchParams.search || "";

  // Fetch data for active tab
  const currentData = await getAllMatches(activeTab, page, 20, search);

  // Get counts for all tabs (just fetch first page with limit 1 to get total count)
  const allCount = await getAllMatches("all", 1, 1);
  const liveCount = await getAllMatches("live", 1, 1);
  const pastCount = await getAllMatches("past", 1, 1);
  const upcomingCount = await getAllMatches("upcoming", 1, 1);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">All Matches</h1>
        <p className="text-zinc-400 mt-2">
          View and manage all matches on the platform
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <Tabs defaultValue={activeTab} className="w-full">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between mb-6">
            <TabsList className="grid w-full max-w-2xl grid-cols-2 sm:grid-cols-4 bg-zinc-900">
              <TabsTrigger value="all">All ({allCount.total})</TabsTrigger>
              <TabsTrigger value="live">Live ({liveCount.total})</TabsTrigger>
              <TabsTrigger value="past">Past ({pastCount.total})</TabsTrigger>
              <TabsTrigger value="upcoming">
                Upcoming ({upcomingCount.total})
              </TabsTrigger>
            </TabsList>

            <div className="w-full lg:w-80">
              <DebouncedSearch
                placeholder="Search matches..."
                defaultValue={search}
              />
            </div>
          </div>

          <TabsContent value="all" className="mt-0">
            <Card className="bg-zinc-900 border-zinc-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5" />
                  All Matches
                </CardTitle>
              </CardHeader>
              <CardContent>
                <MatchesTable
                  matches={activeTab === "all" ? currentData.matches : []}
                />
                <Pagination
                  currentPage={page}
                  totalPages={activeTab === "all" ? currentData.totalPages : 0}
                  baseUrl="/dashboard/admin/matches"
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="live" className="mt-0">
            <Card className="bg-zinc-900 border-zinc-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-orange-500" />
                  Live Matches
                </CardTitle>
              </CardHeader>
              <CardContent>
                <MatchesTable
                  matches={activeTab === "live" ? currentData.matches : []}
                />
                <Pagination
                  currentPage={page}
                  totalPages={activeTab === "live" ? currentData.totalPages : 0}
                  baseUrl="/dashboard/admin/matches"
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="past" className="mt-0">
            <Card className="bg-zinc-900 border-zinc-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-zinc-500" />
                  Past Matches
                </CardTitle>
              </CardHeader>
              <CardContent>
                <MatchesTable
                  matches={activeTab === "past" ? currentData.matches : []}
                />
                <Pagination
                  currentPage={page}
                  totalPages={activeTab === "past" ? currentData.totalPages : 0}
                  baseUrl="/dashboard/admin/matches"
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="upcoming" className="mt-0">
            <Card className="bg-zinc-900 border-zinc-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-green-500" />
                  Upcoming Matches
                </CardTitle>
              </CardHeader>
              <CardContent>
                <MatchesTable
                  matches={activeTab === "upcoming" ? currentData.matches : []}
                />
                <Pagination
                  currentPage={page}
                  totalPages={
                    activeTab === "upcoming" ? currentData.totalPages : 0
                  }
                  baseUrl="/dashboard/admin/matches"
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
