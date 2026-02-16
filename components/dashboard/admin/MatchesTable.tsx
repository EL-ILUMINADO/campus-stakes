"use client";

import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Clock, CheckCircle, Lock, Trophy } from "lucide-react";

interface Match {
  id: string;
  teamA: string;
  teamB: string;
  startTime: Date;
  status: string;
  winner: string | null;
  platformFee: number;
  settledAt: Date | null;
}

interface MatchesTableProps {
  matches: Match[];
}

export function MatchesTable({ matches }: MatchesTableProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "OPEN":
        return (
          <Badge className="bg-green-500/10 text-green-500 border-green-500/20">
            <CheckCircle className="w-3 h-3 mr-1" />
            Open
          </Badge>
        );
      case "LOCKED":
        return (
          <Badge className="bg-orange-500/10 text-orange-500 border-orange-500/20">
            <Lock className="w-3 h-3 mr-1" />
            Locked
          </Badge>
        );
      case "ENDED":
        return (
          <Badge className="bg-zinc-500/10 text-zinc-500 border-zinc-500/20">
            <Trophy className="w-3 h-3 mr-1" />
            Ended
          </Badge>
        );
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const getWinnerDisplay = (
    winner: string | null,
    teamA: string,
    teamB: string,
  ) => {
    if (!winner) return "—";
    return winner === "TEAM_A" ? teamA : teamB;
  };

  return (
    <div className="rounded-md border border-zinc-800 overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-zinc-800 hover:bg-zinc-800/50">
              <TableHead className="text-zinc-400">Match</TableHead>
              <TableHead className="text-zinc-400">Start Time</TableHead>
              <TableHead className="text-zinc-400">Status</TableHead>
              <TableHead className="text-zinc-400">Winner</TableHead>
              <TableHead className="text-zinc-400 text-right">
                Platform Fee
              </TableHead>
              <TableHead className="text-zinc-400">Settled At</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {matches.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-center text-zinc-500 py-8"
                >
                  No matches found
                </TableCell>
              </TableRow>
            ) : (
              matches.map((match) => (
                <TableRow
                  key={match.id}
                  className="border-zinc-800 hover:bg-zinc-800/30"
                >
                  <TableCell className="font-medium">
                    <div>
                      <p className="text-white">
                        {match.teamA} vs {match.teamB}
                      </p>
                      <p className="text-xs text-zinc-500 font-mono">
                        {match.id.slice(0, 8)}...
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="text-zinc-400">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(match.startTime).toLocaleString()}
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(match.status)}</TableCell>
                  <TableCell>
                    {match.winner ? (
                      <span className="text-green-500 font-medium">
                        {getWinnerDisplay(
                          match.winner,
                          match.teamA,
                          match.teamB,
                        )}
                      </span>
                    ) : (
                      <span className="text-zinc-500">—</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right text-zinc-400">
                    {match.platformFee}%
                  </TableCell>
                  <TableCell className="text-zinc-400">
                    {match.settledAt ? (
                      new Date(match.settledAt).toLocaleString()
                    ) : (
                      <span className="text-zinc-600">Not settled</span>
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
