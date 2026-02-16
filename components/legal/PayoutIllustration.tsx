"use client";

import { Card, CardContent } from "@/components/ui/card";
import { DollarSign, TrendingUp, TrendingDown } from "lucide-react";

export function PayoutIllustration() {
  return (
    <Card className="bg-zinc-900 border-zinc-800">
      <CardContent className="pt-6">
        <div className="space-y-6">
          <div className="text-center">
            <h3 className="text-lg font-bold mb-2">Visual Breakdown</h3>
            <p className="text-sm text-zinc-400">
              How the pot is distributed in a standard match
            </p>
          </div>

          {/* Pot Visualization */}
          <div className="relative">
            {/* Total Pot */}
            <div className="w-full h-32 bg-linear-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center mb-6">
              <div className="text-center text-white">
                <DollarSign className="w-8 h-8 mx-auto mb-2" />
                <p className="text-2xl font-bold">Total Pot</p>
                <p className="text-sm opacity-90">All Stakes Combined</p>
              </div>
            </div>

            {/* Split Arrow */}
            <div className="flex items-center justify-center mb-6">
              <div className="text-zinc-600">↓</div>
            </div>

            {/* Distribution */}
            <div className="grid md:grid-cols-2 gap-4">
              {/* Platform Fee */}
              <div className="p-4 bg-orange-500/20 border border-orange-500/30 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingDown className="w-5 h-5 text-orange-500" />
                  <p className="font-bold text-orange-500">Platform Fee (5%)</p>
                </div>
                <p className="text-sm text-zinc-400">
                  Small fee to maintain the platform
                </p>
              </div>

              {/* Winners Share */}
              <div className="p-4 bg-green-500/20 border border-green-500/30 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-green-500" />
                  <p className="font-bold text-green-500">
                    Winners Share (95%)
                  </p>
                </div>
                <p className="text-sm text-zinc-400">
                  Distributed proportionally to winners
                </p>
              </div>
            </div>
          </div>

          {/* Key Points */}
          <div className="grid md:grid-cols-3 gap-3 pt-4 border-t border-zinc-800">
            <div className="text-center">
              <p className="text-xs text-zinc-500 uppercase mb-1">Fair</p>
              <p className="text-sm font-medium">No house edge</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-zinc-500 uppercase mb-1">
                Transparent
              </p>
              <p className="text-sm font-medium">See all bets</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-zinc-500 uppercase mb-1">Dynamic</p>
              <p className="text-sm font-medium">Odds change live</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
