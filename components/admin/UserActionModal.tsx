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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { suspendUser, banUser, reactivateUser } from "@/app/actions/admin";
import { Loader2, AlertTriangle } from "lucide-react";

interface User {
  id: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
}

interface UserActionModalProps {
  user: User;
  action: "suspend" | "ban" | "reactivate";
  onClose: () => void;
}

export function UserActionModal({
  user,
  action,
  onClose,
}: UserActionModalProps) {
  const router = useRouter();
  const [confirmation, setConfirmation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const actionConfig = {
    suspend: {
      title: "Suspend User Account",
      description:
        "Suspended users can only withdraw funds. They cannot deposit or place bets.",
      confirmText: "SUSPEND",
      buttonClass: "bg-orange-600 hover:bg-orange-700",
      action: suspendUser,
    },
    ban: {
      title: "Ban User Account",
      description:
        "Banned users cannot deposit, withdraw, or place bets. This is the most restrictive action.",
      confirmText: "BAN",
      buttonClass: "bg-red-600 hover:bg-red-700",
      action: banUser,
    },
    reactivate: {
      title: "Reactivate User Account",
      description: "This will restore full access to the user's account.",
      confirmText: "",
      buttonClass: "bg-green-600 hover:bg-green-700",
      action: reactivateUser,
    },
  };

  const config = actionConfig[action];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (action !== "reactivate" && confirmation !== config.confirmText) {
      setError(`Please type ${config.confirmText} to confirm`);
      return;
    }

    setLoading(true);

    try {
      const result = await config.action(user.id, confirmation);

      if (!result.success) {
        setError(result.error || "Action failed");
        setLoading(false);
        return;
      }

      router.refresh();
      onClose();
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
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-500" />
              {config.title}
            </DialogTitle>
            <DialogDescription className="text-zinc-400">
              {config.description}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <p className="text-sm text-zinc-300">
                <span className="font-medium">User:</span> {user.email}
              </p>
              {(user.firstName || user.lastName) && (
                <p className="text-sm text-zinc-300">
                  <span className="font-medium">Name:</span>{" "}
                  {`${user.firstName || ""} ${user.lastName || ""}`.trim()}
                </p>
              )}
            </div>

            {action !== "reactivate" && (
              <div className="space-y-2">
                <Label htmlFor="confirmation">
                  Type{" "}
                  <span className="font-mono font-bold">
                    {config.confirmText}
                  </span>{" "}
                  to confirm
                </Label>
                <Input
                  id="confirmation"
                  value={confirmation}
                  onChange={(e) => setConfirmation(e.target.value)}
                  placeholder={config.confirmText}
                  className="bg-zinc-800 border-zinc-700 font-mono"
                  autoComplete="off"
                />
              </div>
            )}

            {error && (
              <div className="text-sm text-red-500 bg-red-500/10 border border-red-500/20 rounded-md p-3">
                {error}
              </div>
            )}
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
              className={config.buttonClass}
              disabled={
                loading ||
                (action !== "reactivate" && confirmation !== config.confirmText)
              }
            >
              {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              {action === "suspend" && "Suspend Account"}
              {action === "ban" && "Ban Account"}
              {action === "reactivate" && "Reactivate Account"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
