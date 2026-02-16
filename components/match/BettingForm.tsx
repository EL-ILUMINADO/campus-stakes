"use client";

import { useActionState, useState } from "react";
import { placeBet } from "@/app/actions/bet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, CheckCircle2, Coins, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type BetState = {
  message?: string;
  error?: string;
  success?: boolean;
};

const initialState: BetState = {
  message: "",
  error: "",
};

interface BettingFormProps {
  matchId: string;
  teamA: string;
  teamB: string;
  isLive: boolean;
}

export function BettingForm({
  matchId,
  teamA,
  teamB,
  isLive,
}: BettingFormProps) {
  const [state, formAction, isPending] = useActionState(placeBet, initialState);
  const [selectedTeam, setSelectedTeam] = useState<string>(teamA);

  return (
    <Card className="w-full bg-zinc-900 border-zinc-800">
      <CardHeader>
        <CardTitle className="text-xl font-space-grotesk text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Coins className="text-yellow-500" />
            Place Your Bet
          </div>
          {isLive && (
            <Badge variant="destructive" className="animate-pulse">
              LIVE
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-6">
          <input type="hidden" name="matchId" value={matchId} />

          {/* Team Selection */}
          <div className="space-y-3">
            <Label className="text-zinc-400">Who will win?</Label>
            <RadioGroup
              name="team"
              defaultValue={teamA}
              onValueChange={setSelectedTeam}
              className="grid grid-cols-2 gap-4"
            >
              {/* Option A */}
              <div className="relative">
                <RadioGroupItem
                  value={teamA}
                  id="teamA"
                  className="peer sr-only"
                />
                <Label
                  htmlFor="teamA"
                  className={cn(
                    "flex flex-col items-center justify-between rounded-xl border-2 border-zinc-800 bg-zinc-950 p-4 hover:bg-zinc-800/50 hover:text-zinc-100 peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 cursor-pointer transition-all",
                    selectedTeam === teamA
                      ? "border-green-500 bg-green-500/10 text-green-400"
                      : "text-zinc-400",
                  )}
                  onClick={() => setSelectedTeam(teamA)}
                >
                  <span className="font-bold text-lg">{teamA}</span>
                  <span className="text-xs uppercase tracking-wide">Home</span>
                </Label>
              </div>

              {/* Option B */}
              <div className="relative">
                <RadioGroupItem
                  value={teamB}
                  id="teamB"
                  className="peer sr-only"
                />
                <Label
                  htmlFor="teamB"
                  className={cn(
                    "flex flex-col items-center justify-between rounded-xl border-2 border-zinc-800 bg-zinc-950 p-4 hover:bg-zinc-800/50 hover:text-zinc-100 peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 cursor-pointer transition-all",
                    selectedTeam === teamB
                      ? "border-green-500 bg-green-500/10 text-green-400"
                      : "text-zinc-400",
                  )}
                  onClick={() => setSelectedTeam(teamB)}
                >
                  <span className="font-bold text-lg">{teamB}</span>
                  <span className="text-xs uppercase tracking-wide">Away</span>
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Amount Input */}
          <div className="space-y-2">
            <Label htmlFor="amount" className="text-zinc-400">
              Stake Amount (₦)
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 font-bold">
                ₦
              </span>
              <Input
                id="amount"
                name="amount"
                type="number"
                placeholder="2000"
                min="500"
                className="pl-8 bg-zinc-950 border-zinc-800 text-white focus-visible:ring-green-500 focus-visible:border-green-500 h-12 text-lg"
                required
              />
            </div>
            <p className="text-xs text-zinc-600">Minimum stake: ₦500</p>
          </div>

          {/* Messages */}
          {state?.error && (
            <div className="p-3 rounded-md bg-red-950/20 border border-red-900/50 text-red-400 text-sm flex items-center gap-2">
              <AlertCircle size={16} />
              <span>{state.error}</span>
            </div>
          )}
          {state?.success && (
            <div className="p-3 rounded-md bg-green-950/20 border border-green-900/50 text-green-400 text-sm flex items-center gap-2">
              <CheckCircle2 size={16} />
              <span>{state.message}</span>
            </div>
          )}

          <Button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold h-12 text-lg disabled:opacity-50"
            disabled={isPending}
          >
            {isPending ? (
              <span className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                Processing...
              </span>
            ) : (
              "Place Bet"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
