"use client";

import { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { UserActionModal } from "@/components/dashboard/admin/UserActionModal";
import {
  ChevronLeft,
  ChevronRight,
  Shield,
  Ban,
  CheckCircle,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

interface User {
  id: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  role: string;
  status: string;
  createdAt: Date;
  walletBalance: number;
  totalDeposits: number;
  totalWithdrawals: number;
  totalBets: number;
  totalStaked: number;
  totalWon: number;
  totalLost: number;
}

interface UsersTableProps {
  users: User[];
  currentPage: number;
  totalPages: number;
  search: string;
}

export function UsersTable({
  users,
  currentPage,
  totalPages,
  search,
}: UsersTableProps) {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [actionType, setActionType] = useState<
    "suspend" | "ban" | "reactivate" | null
  >(null);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "ACTIVE":
        return (
          <Badge className="bg-green-500/10 text-green-500 border-green-500/20">
            <CheckCircle className="w-3 h-3 mr-1" />
            Active
          </Badge>
        );
      case "SUSPENDED":
        return (
          <Badge className="bg-orange-500/10 text-orange-500 border-orange-500/20">
            <Shield className="w-3 h-3 mr-1" />
            Suspended
          </Badge>
        );
      case "BANNED":
        return (
          <Badge className="bg-red-500/10 text-red-500 border-red-500/20">
            <Ban className="w-3 h-3 mr-1" />
            Banned
          </Badge>
        );
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const handleAction = (
    user: User,
    action: "suspend" | "ban" | "reactivate",
  ) => {
    setSelectedUser(user);
    setActionType(action);
  };

  const formatCurrency = (amount: number) => {
    return `₦${(amount / 100).toLocaleString()}`;
  };

  const getProfitLoss = (won: number, lost: number) => {
    const pl = won - lost;
    if (pl > 0) {
      return (
        <span className="text-green-500 flex items-center gap-1">
          <TrendingUp className="w-3 h-3" />+{formatCurrency(pl)}
        </span>
      );
    } else if (pl < 0) {
      return (
        <span className="text-red-500 flex items-center gap-1">
          <TrendingDown className="w-3 h-3" />
          {formatCurrency(pl)}
        </span>
      );
    }
    return <span className="text-zinc-500">₦0</span>;
  };

  return (
    <>
      <div className="rounded-md border border-zinc-800 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-zinc-800 hover:bg-zinc-800/50">
                <TableHead className="text-zinc-400">User</TableHead>
                <TableHead className="text-zinc-400">Email</TableHead>
                <TableHead className="text-zinc-400">Status</TableHead>
                <TableHead className="text-zinc-400 text-right">
                  Wallet
                </TableHead>
                <TableHead className="text-zinc-400 text-right">
                  Total Bets
                </TableHead>
                <TableHead className="text-zinc-400 text-right">
                  Total Staked
                </TableHead>
                <TableHead className="text-zinc-400 text-right">Won</TableHead>
                <TableHead className="text-zinc-400 text-right">Lost</TableHead>
                <TableHead className="text-zinc-400 text-right">P/L</TableHead>
                <TableHead className="text-zinc-400 text-right">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={10}
                    className="text-center text-zinc-500 py-8"
                  >
                    No users found
                  </TableCell>
                </TableRow>
              ) : (
                users.map((user) => (
                  <TableRow
                    key={user.id}
                    className="border-zinc-800 hover:bg-zinc-800/30"
                  >
                    <TableCell className="font-medium">
                      <div>
                        <p className="text-white">
                          {user.firstName || user.lastName
                            ? `${user.firstName || ""} ${user.lastName || ""}`.trim()
                            : "—"}
                        </p>
                        <p className="text-xs text-zinc-500">
                          {user.role === "ADMIN" && (
                            <Badge
                              variant="outline"
                              className="text-[10px] px-1"
                            >
                              ADMIN
                            </Badge>
                          )}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="text-zinc-400">
                      {user.email}
                    </TableCell>
                    <TableCell>{getStatusBadge(user.status)}</TableCell>
                    <TableCell className="text-right font-mono text-sm">
                      {formatCurrency(user.walletBalance)}
                    </TableCell>
                    <TableCell className="text-right text-zinc-400">
                      {user.totalBets}
                    </TableCell>
                    <TableCell className="text-right font-mono text-sm">
                      {formatCurrency(user.totalStaked)}
                    </TableCell>
                    <TableCell className="text-right font-mono text-sm text-green-500">
                      {formatCurrency(user.totalWon)}
                    </TableCell>
                    <TableCell className="text-right font-mono text-sm text-red-500">
                      {formatCurrency(user.totalLost)}
                    </TableCell>
                    <TableCell className="text-right font-mono text-sm">
                      {getProfitLoss(user.totalWon, user.totalLost)}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        {user.status === "ACTIVE" && (
                          <>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-orange-500/20 text-orange-500 hover:bg-orange-500/10"
                              onClick={() => handleAction(user, "suspend")}
                            >
                              Suspend
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-red-500/20 text-red-500 hover:bg-red-500/10"
                              onClick={() => handleAction(user, "ban")}
                            >
                              Ban
                            </Button>
                          </>
                        )}
                        {(user.status === "SUSPENDED" ||
                          user.status === "BANNED") && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-green-500/20 text-green-500 hover:bg-green-500/10"
                            onClick={() => handleAction(user, "reactivate")}
                          >
                            Reactivate
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4">
          <p className="text-sm text-zinc-400">
            Page {currentPage} of {totalPages}
          </p>
          <div className="flex gap-2">
            <Link
              href={`/dashboard/admin/users?page=${currentPage - 1}${search ? `&search=${search}` : ""}`}
              className={
                currentPage === 1 ? "pointer-events-none opacity-50" : ""
              }
            >
              <Button size="sm" variant="outline" disabled={currentPage === 1}>
                <ChevronLeft className="w-4 h-4 mr-1" />
                Previous
              </Button>
            </Link>
            <Link
              href={`/dashboard/admin/users?page=${currentPage + 1}${search ? `&search=${search}` : ""}`}
              className={
                currentPage === totalPages
                  ? "pointer-events-none opacity-50"
                  : ""
              }
            >
              <Button
                size="sm"
                variant="outline"
                disabled={currentPage === totalPages}
              >
                Next
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      )}

      {/* Action Modal */}
      {selectedUser && actionType && (
        <UserActionModal
          user={selectedUser}
          action={actionType}
          onClose={() => {
            setSelectedUser(null);
            setActionType(null);
          }}
        />
      )}
    </>
  );
}
