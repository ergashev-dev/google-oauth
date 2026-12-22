"use client";

import { signIn, signOut } from "next-auth/react";

const className =
  "cursor-pointer rounded-full bg-foreground px-6 py-3 font-medium text-background transition-opacity hover:opacity-80";

export function SignInButton() {
  return (
    <button className={className} onClick={() => signIn("google")}>
      Google bilan kirish
    </button>
  );
}

export function SignOutButton() {
  return (
    <button className={className} onClick={() => signOut()}>
      Chiqish
    </button>
  );
}
