"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { deleteAccount } from "@/app/actions/user";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";
import { useActionState } from "react";

const initialState = {
  message: "",
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      variant="destructive"
      disabled={pending}
      className="w-full bg-red-600 hover:bg-red-600 text-white transition-none"
    >
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Deleting Account...
        </>
      ) : (
        "Permanently Delete Account"
      )}
    </Button>
  );
}

export function DeleteAccountModal() {
  const [open, setOpen] = useState(false);
  const [state, formAction] = useActionState(deleteAccount, initialState);

  // Close modal if success
  if (state.success && open) {
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="destructive"
          className="bg-red-600 hover:bg-red-600 text-white border-0"
        >
          Delete Account
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-zinc-950 border-zinc-800 text-zinc-100">
        <DialogHeader>
          <DialogTitle className="text-red-500">Delete Account</DialogTitle>
          <DialogDescription className="text-zinc-400">
            This action cannot be undone. This will permanently delete your
            account, betting history, and empty your wallet.
          </DialogDescription>
        </DialogHeader>

        <form action={formAction} className="space-y-4 py-4">
          <div className="space-y-2">
            <label
              htmlFor="confirmation"
              className="text-sm font-medium text-zinc-300"
            >
              Type{" "}
              <span className="font-mono font-bold text-red-600">delete</span>{" "}
              to confirm
            </label>
            <Input
              id="confirmation"
              name="confirmation"
              placeholder="delete"
              className="bg-zinc-900 border-zinc-800 text-white focus-visible:ring-red-800"
              required
            />
          </div>

          {state.message && !state.success && (
            <div className="text-sm text-white font-medium bg-red-800 p-2 rounded-md border border-red-800">
              {state.message}
            </div>
          )}

          <DialogFooter>
            <SubmitButton />
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
