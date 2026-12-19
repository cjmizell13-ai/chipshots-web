"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import MembershipForm, { clubTourOption } from "@/components/forms/MembershipForm";

/** Opens the membership inquiry dialog preset to a club tour request. */
export default function ClubTourButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)} variant="ghost-light" size="lg">
        Schedule a 20-Minute Club Tour
      </Button>
      <MembershipForm open={open} tier={clubTourOption} onClose={() => setOpen(false)} />
    </>
  );
}
