"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { updateProfile } from "@/app/actions/user";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";

const initialState = {
  message: "",
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      className="bg-green-600 hover:bg-green-700 text-white font-medium ml-auto"
      disabled={pending}
    >
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Saving...
        </>
      ) : (
        "Save Changes"
      )}
    </Button>
  );
}

interface ProfileFormProps {
  firstName: string;
  lastName: string;
}

export function ProfileForm({ firstName, lastName }: ProfileFormProps) {
  const [state, formAction] = useActionState(updateProfile, initialState);

  return (
    <form action={formAction} className="space-y-4">
      <div className="grid gap-2">
        <Label htmlFor="firstName" className="text-zinc-300">
          First Name
        </Label>
        <Input
          id="firstName"
          name="firstName"
          defaultValue={firstName}
          className="bg-zinc-950 border-zinc-700 text-white"
          required
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="lastName" className="text-zinc-300">
          Last Name
        </Label>
        <Input
          id="lastName"
          name="lastName"
          defaultValue={lastName}
          className="bg-zinc-950 border-zinc-700 text-white"
          required
        />
      </div>

      {state.message && (
        <div
          className={`text-sm p-2 rounded-md border ${
            state.success
              ? "text-green-400 bg-green-500/10 border-green-500/20"
              : "text-red-400 bg-red-500/10 border-red-500/20"
          }`}
        >
          {state.message}
        </div>
      )}

      <div className="flex justify-end">
        <SubmitButton />
      </div>
    </form>
  );
}
