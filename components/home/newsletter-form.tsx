"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: küldd el a saját API-dnak vagy egy Server Actionnek.
    setSubmitted(true);
    setEmail("");
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <Label htmlFor="newsletter-email" className="sr-only">
          Email-cím
        </Label>
        <Input
          id="newsletter-email"
          type="email"
          required
          autoComplete="email"
          placeholder="email@pelda.hu"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="focus-ring h-12 min-w-0 flex-1 rounded-md border-white/30 bg-white px-4 text-sm text-ink placeholder:text-ink/45"
        />
        <Button
          type="submit"
          className="focus-ring h-12 bg-ink px-5 text-sm font-extrabold text-white hover:bg-white hover:text-ink"
        >
          Feliratkozom
        </Button>
      </form>

      <p aria-live="polite" className="mt-3 min-h-5 text-sm text-sand">
        {submitted && "Köszönjük! Hamarosan jelentkezünk az első válogatással."}
      </p>
    </div>
  );
}
