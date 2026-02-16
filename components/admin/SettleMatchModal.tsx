"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { settleMatch } from "@/app/actions/admin";
import { Loader2, Trophy, AlertCircle } from "lucide-react";

interface SettleMatchModalProps {
  matchId: string;
  onClose: () => void;
}

export function SettleMatchModal({ matchId, onClose }: SettleMatchModalProps) {
  const router = useRouter();
  const [winner, setWinner] = useState<"TEAM_A" | "TEAM_B" | "">("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{
    totalPot: number;
    winnersCount: number;
    losersCount: number;
    platformFeeAmount: number;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!winner) {
      setError("Please select a winner");
      return;
    }

    setLoading(true);

    try {
      const response = await settleMatch(matchId, winner);

      if (!response.success) {
        setError(response.error || "Failed to settle match");
        setLoading(false);
        return;
      }

      setResult(response.result || null);

      // Show success for 2 seconds then close
      setTimeout(() => {
        router.refresh();
        onClose();
      }, 2000);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred");
      }
      setLoading(false);
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="bg-zinc-900 border-zinc-800">
        {result ? (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-green-500">
                <Trophy className="w-5 h-5" />
                Match Settled Successfully!
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-3 py-4">
              <div className="grid grid-cols-2 gap-4 p-4 bg-zinc-800 rounded-lg">
                <div>
                  <p className="text-xs text-zinc-500 uppercase">Total Pot</p>
                  <p className="text-lg font-bold">
                    ₦{(result.totalPot / 100).toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500 uppercase">
                    Platform Fee
                  </p>
                  <p className="text-lg font-bold text-orange-500">
                    ₦{(result.platformFeeAmount / 100).toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500 uppercase">Winners</p>
                  <p className="text-lg font-bold text-green-500">
                    {result.winnersCount}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500 uppercase">Losers</p>
                  <p className="text-lg font-bold text-red-500">
                    {result.losersCount}
                  </p>
                </div>
              </div>
              <p className="text-sm text-zinc-400 text-center">
                Payouts have been distributed to winners&apos; wallets
              </p>
            </div>
          </>
        ) : (
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-orange-500" />
                Settle Match
              </DialogTitle>
              <DialogDescription className="text-zinc-400">
                Select the winning team to distribute payouts. This action
                cannot be undone.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4">
              <div className="space-y-3">
                <Label>Select Winner</Label>
                <RadioGroup
                  value={winner}
                  onValueChange={(value) =>
                    setWinner(value as "TEAM_A" | "TEAM_B")
                  }
                >
                  <div className="flex items-center space-x-2 p-3 border border-zinc-800 rounded-lg hover:bg-zinc-800/50 cursor-pointer">
                    <RadioGroupItem value="TEAM_A" id="team-a" />
                    <Label htmlFor="team-a" className="flex-1 cursor-pointer">
                      Team A
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border border-zinc-800 rounded-lg hover:bg-zinc-800/50 cursor-pointer">
                    <RadioGroupItem value="TEAM_B" id="team-b" />
                    <Label htmlFor="team-b" className="flex-1 cursor-pointer">
                      Team B
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              {error && (
                <div className="flex items-start gap-2 text-sm text-red-500 bg-red-500/10 border border-red-500/20 rounded-md p-3">
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="bg-blue-500/10 border border-blue-500/20 rounded-md p-3">
                <p className="text-sm text-blue-400">
                  <strong>Note:</strong> Settling this match will calculate
                  payouts using the pari-mutuel system and credit winners&apos;
                  wallets immediately.
                </p>
              </div>
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-green-600 hover:bg-green-700"
                disabled={loading || !winner}
              >
                {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                Settle & Distribute Payouts
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
