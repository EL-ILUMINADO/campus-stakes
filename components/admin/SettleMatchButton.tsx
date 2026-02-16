"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SettleMatchModal } from "@/components/admin/SettleMatchModal";
import { DollarSign } from "lucide-react";

interface SettleMatchButtonProps {
  matchId: string;
}

export function SettleMatchButton({ matchId }: SettleMatchButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        className="bg-green-600 hover:bg-green-700"
      >
        <DollarSign className="w-4 h-4 mr-2" />
        Settle Match
      </Button>

      {isOpen && (
        <SettleMatchModal matchId={matchId} onClose={() => setIsOpen(false)} />
      )}
    </>
  );
}
