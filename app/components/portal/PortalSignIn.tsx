"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Button, Card, Heading, Text } from "../ui";

const SIGN_IN_ERROR =
  "Sign-in didn't work. Try again with your @asu.edu Google account.";

export default function PortalSignIn({ hasError }: { hasError: boolean }) {
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState(hasError ? SIGN_IN_ERROR : "");

  const handleSignIn = async () => {
    setIsLoading(true);
    setMessage("");
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/portal",
      errorCallbackURL: "/portal",
    });
    if (error) {
      setMessage(SIGN_IN_ERROR);
      setIsLoading(false);
    }
  };

  return (
    <Card gradient animated={false} className="w-full max-w-md mx-auto !p-7 sm:!p-9">
      <Heading level="h1" animate={false} className="!text-4xl">
        Sign in
      </Heading>
      <Text variant="secondary" className="mt-2">
        Use your ASU Google account.
      </Text>
      <Button
        size="lg"
        fullWidth
        className="mt-7"
        disabled={isLoading}
        onClick={handleSignIn}
      >
        {isLoading ? "Opening Google..." : "Continue with Google"}
      </Button>
      <p
        role="alert"
        className="mt-4 empty:hidden text-[15px] text-[var(--theme-text-primary)]"
      >
        {message}
      </p>
    </Card>
  );
}
